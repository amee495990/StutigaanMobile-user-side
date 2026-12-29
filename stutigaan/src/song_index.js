import React, {
  useEffect,
  useRef,
  useState,
  useCallback,
  useMemo,
  useContext,
} from 'react';
import {FlatList, View, Text, TouchableOpacity, StyleSheet} from 'react-native';
import Heading from './component/heading';
import LeftArrow from '../assets/left-arrow.svg';
import SearchBar from './component/searchBar';
import PrimaryTheme from './component/primaryTheme';
import {fonts} from './font';
import PlaySong from '../assets/play-song.svg';
import fontSize from './constant/fontSize';
import {languageOptions} from './constant/language';
import Menu_Context from './Menu_Context';

const SongIndex = ({navigation, route}) => {
  const {item: initialData, title, filterData} = route.params;
  const [data, setData] = useState(initialData);
  const [selectedFilter, setSelectedFilter] = useState(0);
  const [value, setValue] = useState();
  const {currentLanguage, mediaPlayerRef} = useContext(Menu_Context);
  const memoizedFilterData = useMemo(() => filterData, [filterData]);
  const handleSongPress = useCallback(
    item => {
      if (title === languageOptions[currentLanguage].playlist) {
        setValue(item.number);
        mediaPlayerRef.current?.present();
      } else {
        navigation.navigate('Song', {
          number: item.number,
          title: item.title || title,
          type: title,
          item: data,
        });
      }
    },
    [navigation, title, data],
  );

  // Render song list item
  const renderItem = useCallback(
    ({item}) => (
      <TouchableOpacity
        onPress={() => handleSongPress(item)}
        style={[
          styles.listItemContainer,
          (title === languageOptions[currentLanguage].commonLibrary ||
            title === languageOptions[currentLanguage].playlist) &&
            styles.listItemContainerExtended,
        ]}>
        {!(
          title === languageOptions[currentLanguage].commonLibrary ||
          title === languageOptions[currentLanguage].playlist
        ) && <Text style={styles.listItemNumber}>{item.number}</Text>}
        <View style={styles.songInfoContainer}>
          <Text
            style={[
              styles.listItemSong,
              title === languageOptions[currentLanguage].commonLibrary &&
                styles.commonLibrarySongText,
              title === languageOptions[currentLanguage].playlist &&
                styles.playlistSongText,
            ]}
            ellipsizeMode="tail"
            numberOfLines={1}>
            {item.song.split('\n')[0]}
          </Text>
          {title === languageOptions[currentLanguage].commonLibrary && (
            <Text
              style={styles.listItemCreatedBy}
              ellipsizeMode="tail"
              numberOfLines={1}>
              {item.createdBy || 'John Doe'}
            </Text>
          )}
        </View>
        {title === languageOptions[currentLanguage].playlist && (
          <View style={styles.playIconContainer}>
            <PlaySong />
          </View>
        )}
      </TouchableOpacity>
    ),
    [handleSongPress, title],
  );

  // Render filter item
  const renderFilterItem = useCallback(
    ({item, index}) => (
      <TouchableOpacity
        style={[
          styles.filterItem,
          index === 0 && styles.initialFilterItem,
          selectedFilter === index && styles.selectedFilterItem,
        ]}
        onPress={() => setSelectedFilter(index)}>
        <Text
          style={[
            styles.filterText,
            selectedFilter === index
              ? styles.filterActiveText
              : styles.filterInactiveText,
          ]}>
          {item}
        </Text>
      </TouchableOpacity>
    ),
    [selectedFilter],
  );

  const keyExtractor = useCallback(item => item.number.toString(), []);

  const keyExtractorFilter = useCallback((item, index) => index.toString(), []);

  return (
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
          <SearchBar data={initialData} setData={setData} searchBy="song" />
        </View>
      </View>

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

      <FlatList
        data={data}
        renderItem={renderItem}
        keyExtractor={keyExtractor}
        initialNumToRender={20}
        maxToRenderPerBatch={20}
        windowSize={21}
        removeClippedSubviews
        style={styles.songList}
      />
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
  commonLibrarySongText: {
    paddingTop: '1%',
    paddingHorizontal: 0,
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
});

export default SongIndex;
