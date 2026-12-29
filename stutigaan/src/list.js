import React, {
  useRef,
  useState,
  useCallback,
  useMemo,
  useContext,
  useEffect,
  useLayoutEffect,
} from 'react';
import {
  FlatList,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Modal,
  TextInput,
  Alert,
} from 'react-native';
import Heading from './component/heading';
import LeftArrow from '../assets/left-arrow.svg';
import SearchBar from './component/searchBar';
import PrimaryTheme from './component/primaryTheme';
import {fonts} from './font';
import PlaySong from '../assets/play-song.svg';
import fontSize from './constant/fontSize';
import {languageOptions} from './constant/language';
import Menu_Context from './Menu_Context';
import AsyncStorage from '@react-native-async-storage/async-storage'; // Import AsyncStorage
import {getApi, postApi} from './utility/ApiHelper';
import Service from './utility/Service';

const List = ({navigation, route}) => {
  const {
    item: initialData,
    title,
    filterData,
    screen,
    setCommonLibraryData,
  } = route.params;
  const [data, setData] = useState(initialData);
  const {currentLanguage, mediaPlayerRef, setSongData} =
    useContext(Menu_Context);
  const [selectedFilter, setSelectedFilter] = useState(
    languageOptions[currentLanguage].all || '',
  );
  const memoizedFilterData = useMemo(() => filterData, [filterData]);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [password, setPassword] = useState('');
  const [selectedSong, setSelectedSong] = useState();
  const flatListRef = useRef(null);
  const [scrollPosition, setScrollPosition] = useState(0);
  useLayoutEffect(() => {
    const loadScrollPosition = async () => {
      const savedPosition = await AsyncStorage.getItem('scrollPosition');
      console.log(savedPosition);
      if (savedPosition) {
        setScrollPosition(Number(savedPosition));
      }
    };

    loadScrollPosition();
  }, []);
  const handleDelete = async () => {
    const apiData = {password: password, songId: selectedSong.songId};
    try {
      const response = await postApi(Service.deleteSong, apiData);
      console.log(response);
      if (response && response.status === 200) {
        const libraryData = await getApi(Service.getSongs);
        console.log(libraryData);
        if (libraryData.status === 200) {
          setCommonLibraryData(libraryData.data.data);
        }
        const updatedData = data.filter(
          songData => songData.songId !== selectedSong.songId,
        );
        setData(updatedData);
        setIsModalVisible(false);
      }
    } catch (error) {
      console.log(error);
      Alert.alert(
        'Incorrect Password',
        'The password you entered is incorrect.',
      );
    }
  };
  const handleScroll = event => {
    const offsetY = event.nativeEvent.contentOffset.y;
    setScrollPosition(offsetY);
    console.log(offsetY);
    AsyncStorage.setItem('scrollPosition', String(offsetY));
  };

  useEffect(() => {
    setTimeout(() => {
      if (flatListRef.current) {
        flatListRef.current.scrollToOffset({
          offset: scrollPosition,
          animated: false,
        });
      }
    }, 1000);
  }, [scrollPosition]);
  const handleSongPress = useCallback(
    async ({item, index}) => {
      if (title === languageOptions[currentLanguage].playlist) {
        mediaPlayerRef.current?.present();
      } else if (title === languageOptions[currentLanguage].notesAndBooks) {
        navigation.navigate('Notes', {
          item: data,
          title: languageOptions[currentLanguage].notesAndBooks,
        });
      } else {
        if (title !== languageOptions[currentLanguage].commonLibrary) {
          setSongData({
            data: initialData,
            value: screen === 'Home' ? JSON.stringify(index + 1) : item.number,
            title: item?.title || languageOptions.en[item?.category] || title,
          });
        }
        navigation.navigate('Song', {
          number:
            screen === 'Home'
              ? JSON.stringify(index + 1)
              : item.number || JSON.stringify(index + 1),
          title: item?.title || languageOptions.en[item?.category] || title,
          type: title,
          item: initialData,
        });
      }
    },
    [navigation, title, data],
  );

  const renderItem = useCallback(
    ({item, index}) => {
      return (
        <TouchableOpacity
          onLongPress={() => {
            if (title === languageOptions[currentLanguage].commonLibrary) {
              console.log(item);
              setSelectedSong(item);
              setIsModalVisible(true);
            }
          }}
          onPress={() => handleSongPress({item, index})}
          style={[
            styles.listItemContainer,
            (title === languageOptions[currentLanguage].commonLibrary ||
              title === languageOptions[currentLanguage].playlist) &&
              styles.listItemContainerExtended,
          ]}>
          {!(
            title === languageOptions[currentLanguage].commonLibrary ||
            title === languageOptions[currentLanguage].playlist
          ) && <Text style={styles.listItemNumber}>{item.number} </Text>}
          <View style={styles.songInfoContainer}>
            <Text
              style={[
                styles.listItemSong,
                title === languageOptions[currentLanguage].commonLibrary ||
                  (title === languageOptions[currentLanguage].playlist &&
                    styles.playlistSongText),
              ]}
              ellipsizeMode="tail"
              numberOfLines={1}>
              {title === languageOptions[currentLanguage].commonLibrary
                ? item.lyrics
                    .replace(/<b>/g, '')
                    .replace(/<\/b>/g, '')
                    .split('\n')[0]
                : item.song
                    .replace(/<b>/g, '')
                    .replace(/<\/b>/g, '')
                    .split('\n')[0]}
            </Text>
            {title === languageOptions[currentLanguage].commonLibrary && (
              <Text
                style={styles.listItemCreatedBy}
                ellipsizeMode="tail"
                numberOfLines={1}>
                {item.authorName || 'John Doe'}
              </Text>
            )}
          </View>
          {title === languageOptions[currentLanguage].playlist && (
            <View style={styles.playIconContainer}>
              <PlaySong />
            </View>
          )}
        </TouchableOpacity>
      );
    },
    [handleSongPress, title, selectedFilter, data],
  );
  const renderFilterItem = useCallback(
    ({item, index}) => (
      <TouchableOpacity
        style={[
          styles.filterItem,
          index === 0 && styles.initialFilterItem,
          selectedFilter === item && styles.selectedFilterItem,
        ]}
        onPress={() => {
          const filteredData =
            item === languageOptions[currentLanguage].all
              ? initialData
              : initialData.filter(song => {
                  const songTag = String(
                    (song?.tags && song?.tags[currentLanguage]) || '',
                  );
                  const songLanguage = String(
                    (song?.language && song?.language) || '',
                  );

                  return (
                    (songTag &&
                      songTag.toLowerCase().includes(item.toLowerCase())) ||
                    (songLanguage &&
                      songLanguage.toLowerCase().includes(item.toLowerCase()))
                  );
                });
          setData(filteredData);
          setSelectedFilter(item);
        }}>
        <Text
          style={[
            styles.filterText,
            selectedFilter === item
              ? styles.filterActiveText
              : styles.filterInactiveText,
          ]}>
          {item}
        </Text>
      </TouchableOpacity>
    ),
    [selectedFilter],
  );

  const keyExtractor = useCallback((item, index) => `data-${index}`, []);

  const keyExtractorFilter = useCallback(
    (item, index) => `filter-${index}`,
    [],
  );

  return screen === 'Home' ? (
    <FlatList
      ref={flatListRef}
      data={data}
      renderItem={renderItem}
      keyExtractor={keyExtractor}
      initialNumToRender={20}
      maxToRenderPerBatch={20}
      windowSize={21}
      removeClippedSubviews
      style={styles.songList}
      onScroll={handleScroll}
    />
  ) : (
    <PrimaryTheme>
      <View style={styles.headerContainer}>
        <Heading
          title={title}
          titleAlign="left"
          titleStyle={styles.headingTitle}
          leftIcon={<LeftArrow />}
          onPressLeftIcon={() => navigation.goBack()}
        />
        <View style={styles.searchBarContainer}>
          <SearchBar
            data={initialData?.chapters || initialData}
            setData={setData}
            searchBy={initialData?.chapters ? 'chapter' : 'song'}
          />
        </View>
      </View>

      {memoizedFilterData && memoizedFilterData.length >= 3 && (
        <View style={styles.filterContainer}>
          <FlatList
            horizontal
            showsHorizontalScrollIndicator={false}
            data={memoizedFilterData}
            renderItem={renderFilterItem}
            keyExtractor={keyExtractorFilter}
            ItemSeparatorComponent={() => <View style={styles.separator} />}
            contentContainerStyle={styles.filterListContent}
          />
        </View>
      )}

      <FlatList
        ref={flatListRef}
        data={data?.chapters || data}
        renderItem={renderItem}
        keyExtractor={keyExtractor}
        initialNumToRender={20}
        maxToRenderPerBatch={20}
        windowSize={21}
        removeClippedSubviews
        style={styles.songList}
        onMomentumScrollEnd={handleScroll} // Save scroll position
      />

      <Modal
        visible={isModalVisible}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setIsModalVisible(false)}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <Text style={styles.modalTitle}>Delete Song</Text>
            <Text style={styles.modalMessage}>
              Enter password to delete this song:
            </Text>
            <TextInput
              style={styles.passwordInput}
              secureTextEntry={true}
              placeholder="Enter Password"
              value={password}
              onChangeText={setPassword}
            />
            <View style={styles.modalButtons}>
              <TouchableOpacity
                style={styles.cancelButton}
                onPress={() => setIsModalVisible(false)}>
                <Text style={styles.buttonText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.deleteButton}
                onPress={handleDelete}>
                <Text style={styles.buttonText}>Delete</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </PrimaryTheme>
  );
};

const styles = StyleSheet.create({
  headerContainer: {
    paddingBottom: '4%',
  },
  headingTitle: {
    fontSize: fontSize.size16,
    color: '#333333',
    ...fonts.t_r,
  },
  searchBarContainer: {
    zIndex: -1,
  },
  filterContainer: {
    borderTopWidth: 0.2,
    borderColor: '#0000004D',
    backgroundColor: '#F0F4F8',
    borderTopWidth: 0.5,
    borderBottomWidth: 0.5,
    borderColor: '#0000004D',
  },
  initialFilterItem: {
    marginLeft: 10,
  },
  filterItem: {
    marginVertical: 10,
    paddingHorizontal: 15,
    paddingVertical: 5,
    borderRadius: 7,
  },
  selectedFilterItem: {
    backgroundColor: '#FFFFFF',
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 2,
    shadowOffset: {width: 0, height: 2},
    elevation: 4,
  },
  filterText: {
    fontSize: 13,
    ...fonts.t_r,
  },
  filterInactiveText: {
    color: '#0D0D0D66',
  },
  filterActiveText: {
    color: '#0D0D0D',
  },
  separator: {
    width: 10, // Adjust spacing between filters
  },
  filterListContent: {
    paddingHorizontal: 10,
  },
  songList: {
    paddingTop: 5,
  },
  listItemContainer: {
    flexDirection: 'row',
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
    alignItems: 'center',
  },
  listItemContainerExtended: {
    width: '95%',
    alignSelf: 'center',
  },
  listItemNumber: {
    color: '#333333',
    width: '10%',
    paddingLeft: 5,
    textAlign: 'center',
    ...fonts.t_m,
  },
  songInfoContainer: {
    flex: 8,
    paddingHorizontal: 5,
  },
  listItemSong: {
    fontSize: fontSize.size16,
    color: '#333333',
    ...fonts.t_r,
  },
  playlistSongText: {
    paddingTop: '1%',
    paddingBottom: '1%',
    paddingHorizontal: 0,
    width: '80%',
  },
  listItemCreatedBy: {
    fontSize: fontSize.size12,
    opacity: 0.4,
    color: '#333333',
    ...fonts.t_m,
    paddingBottom: '1%',
  },
  playIconContainer: {
    flex: 2,
    alignItems: 'flex-end',
    justifyContent: 'center',
  },

  modalOverlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalContainer: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 10,
    width: 300,
    alignItems: 'center',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  modalMessage: {
    fontSize: 14,
    marginBottom: 15,
  },
  passwordInput: {
    width: '100%',
    padding: 10,
    borderWidth: 1,
    borderRadius: 5,
    marginBottom: 15,
  },
  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
  },
  cancelButton: {
    backgroundColor: '#ccc',
    padding: 10,
    borderRadius: 5,
  },
  deleteButton: {
    backgroundColor: 'red',
    padding: 10,
    borderRadius: 5,
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
});

export default List;
