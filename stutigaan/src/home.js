import React, {
  useContext,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from 'react';
import {
  View,
  Text,
  Dimensions,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  ScrollView,
  Image,
  ActivityIndicator,
  BackHandler,
} from 'react-native';
import {fonts} from './font';
import MenuVertical from '../assets/menu.svg';
import SearchBar from './component/searchBar';
import StringsGuitarIcon from '../assets/strings_classical_acoustic_guitar_macro_shot_1.svg';
import AManWritingSongIcon from '../assets/a_man_writing_song.svg';
import Heading from './component/heading';
import PrimaryTheme from './component/primaryTheme';
import SongFolder from '../assets/song-folder.svg';
import MusicAlt from '../assets/music-alt.svg';
import Podcast from '../assets/podcast.svg';
import AddSong from './component/bottomSheet/addSong';
import fontSize from './constant/fontSize';
import AppSettings from './component/bottomSheet/appSettings';
import Menu_Context from './Menu_Context';
import {languageOptions} from './constant/language';
import allsongs from './data';
import {getApi} from './utility/ApiHelper';
import Service from './utility/Service';
import Books from '../assets/books.svg';
import List from './list';
const {width} = Dimensions.get('screen');

const Home = ({navigation}) => {
  const addSongRef = useRef();
  const appSettingsRef = useRef();
  const {currentTheme, currentLanguage} = useContext(Menu_Context);
  const [booksData, setBooksData] = useState([]);
  const [commonLibraryData, setCommonLibraryData] = useState([]);
  const songValues = Object.entries(allsongs).flatMap(([category, songs]) => {
    return songs.map(song => ({
      ...song,
      category,
    }));
  });
  const [songSearchData, setSongSearchData] = useState([]);
  const [podcastsData, setPodcastData] = useState([]);
  const handleNewSongs = async () => {
    try {
      const response = await getApi(Service.getSongs);
      if (response.status === 200) {
        setCommonLibraryData(response.data.data);
      }
    } catch (error) {
      console.log(error);
    }
  };
  const getBooks = async () => {
    try {
      const response = await getApi(Service.getBooks);
      if (response.status === 200) {
        setBooksData(response.data.data);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const getPodcasts = async () => {
    try {
      const response = await getApi(Service.getPodcasts);
      if (response.status === 200) {
        setPodcastData(response.data.data);
      }
    } catch (error) {
      console.log(error.message);
    }
  };

  useLayoutEffect(() => {
    handleNewSongs();
    getBooks();
    getPodcasts();
  }, []);

  const CategoryCard = ({item, onPress}) => (
    <View style={styles.categoryContainer}>
      <TouchableOpacity
        style={[styles.category, !item.coverPage && {alignItems: 'center'}]}
        onPress={onPress}>
        <View
          style={
            item?.img || item?.coverPage
              ? styles.categoryImage
              : styles.smallCategoryImage
          }>
          {item.img || (
              <Image
                style={{
                  width: width * 0.4,
                  height: width * 0.35,
                  borderRadius: 20,
                }}
                source={{
                  uri: item?.coverPage,
                }}
              />
            ) || <Books color={currentTheme.primary} />}
        </View>
        <Text
          style={[
            styles.categoryTitle,
            item.description && styles.noDescriptionContainer,
          ]}>
          {item.title}
        </Text>
        {item.description && (
          <Text style={styles.description}>{item.description}</Text>
        )}
      </TouchableOpacity>
    </View>
  );
  const CommonLibraryCard = ({onPress, isPrimary}) => (
    <TouchableOpacity
      style={[
        styles.commonLibraryCard,
        isPrimary ? styles.primaryCard : styles.secondaryCard,
      ]}
      onPress={onPress}>
      {isPrimary ? (
        <>
          <View style={styles.commonLibraryCardImage}>
            <AManWritingSongIcon />
          </View>
          <View style={styles.commonLibraryContent}>
            <View style={styles.songCountContainer}>
              <Text style={styles.songCountText}>
                {commonLibraryData.length}{' '}
                {languageOptions[currentLanguage].songs}
              </Text>
            </View>
            <Text style={styles.commonLibraryTitle}>
              {languageOptions[currentLanguage].new}{' '}
              {languageOptions[currentLanguage].songs}
            </Text>
            {/* <Text style={styles.commonLibrarySubtitle}>
              7 {languageOptions[currentLanguage].songs}{' '}
              <Text style={{ color: currentTheme.primary }}>
                • {languageOptions[currentLanguage].new}
              </Text>
            </Text> */}
          </View>
        </>
      ) : (
        <View style={styles.secondaryCardContainer}>
          <View style={styles.secondaryIconContainer}>
            <SongFolder color={currentTheme.primary} />
          </View>
          <View style={styles.secondaryTitleContainer}>
            <Text style={styles.commonLibraryTitleSecondary}>
              {languageOptions[currentLanguage].new}{' '}
              {languageOptions[currentLanguage].songs}
            </Text>
          </View>
        </View>
      )}
    </TouchableOpacity>
  );
  const PodcastCard = ({item, onPress}) => (
    <View style={styles.podcastCardContainer}>
      <TouchableOpacity style={styles.podcastCard} onPress={onPress}>
        <View style={styles.podcastIconContainer}>
          <Podcast color={currentTheme.primary} />
        </View>
        <View style={styles.podcastContent}>
          <Text style={styles.podcastTitle}>{item.title}</Text>
          <Text style={styles.podcastSubtitle}>
            {new Date(item.createdOn).toLocaleString('default', {
              month: 'short',
            }) +
              ' ' +
              new Date(item.createdOn).getDate()}{' '}
            • Episodes {item.episodes.length}{' '}
            {/* <Text style={styles.newBadge}>• New</Text> */}
          </Text>
        </View>
      </TouchableOpacity>
    </View>
  );

  const PlaylistCard = ({item, onPress}) => (
    <View style={styles.playlistCardContainer}>
      <TouchableOpacity style={styles.playlistCard} onPress={onPress}>
        <View style={styles.iconContainer}>
          <MusicAlt color={currentTheme.primary} />
        </View>
        <View style={styles.playlistCardContent}>
          <Text style={styles.title}>{item.title}</Text>
        </View>
      </TouchableOpacity>
    </View>
  );

  // Static Data
  const songsData = [
    {
      item: allsongs.hindiSongs,
      title: languageOptions[currentLanguage].hindiSongs,
      img: (
        <Image
          source={require('../assets/HindiGeet.png')}
          style={{width: width * 0.4, height: width * 0.35, borderRadius: 20}}
        />
      ),
    },
    {
      item: allsongs.hindiChoruses,
      title: languageOptions[currentLanguage].hindiChoruses,
      img: (
        <Image
          source={require('../assets/HindiChorus.png')}
          style={{width: width * 0.4, height: width * 0.35, borderRadius: 20}}
        />
      ),
    },
    {
      item: allsongs.punjabiSongs,
      title: languageOptions[currentLanguage].punjabiSongs,
      img: (
        <Image
          source={require('../assets/PunjabiGeet.png')}
          style={{width: width * 0.4, height: width * 0.35, borderRadius: 20}}
        />
      ),
    },
    {
      item: allsongs.englishSongs,
      title: languageOptions[currentLanguage].englishSongs,
      img: (
        <Image
          source={require('../assets/EnglishGeet.png')}
          style={{width: width * 0.4, height: width * 0.35, borderRadius: 20}}
        />
      ),
    },
    {
      item: allsongs.englishChoruses,
      title: languageOptions[currentLanguage].englishChoruses,
      img: (
        <Image
          source={require('../assets/EnglishChorus.png')}
          style={{width: width * 0.4, height: width * 0.35, borderRadius: 20}}
        />
      ),
    },
    {
      item: allsongs.nepaliSongs,
      title: languageOptions[currentLanguage].nepaliSongs,
      img: (
        <Image
          source={require('../assets/NepaliGeet.png')}
          style={{width: width * 0.4, height: width * 0.35, borderRadius: 20}}
        />
      ),
    },
    {
      item: allsongs.nepaliChoruses,
      title: languageOptions[currentLanguage].nepaliChoruses,
      img: (
        <Image
          source={require('../assets/NepaliChorus.png')}
          style={{width: width * 0.4, height: width * 0.35, borderRadius: 20}}
        />
      ),
    },
    {
      item: allsongs.marathiSongs,
      title: languageOptions[currentLanguage].marathiSongs,
      img: (
        <Image
          source={require('../assets/MarathiSong.png')}
          style={{width: width * 0.4, height: width * 0.35, borderRadius: 20}}
        />
      ),
    },
    {
      item: allsongs.bhojpuriSongs,
      title: languageOptions[currentLanguage].bhojpuriSongs,
      img: (
        <Image
          source={require('../assets/BhojpuriGeet.png')}
          style={{width: width * 0.4, height: width * 0.35, borderRadius: 20}}
        />
      ),
    },
    {
      item: allsongs.pahariSongs,
      title: languageOptions[currentLanguage].pahariSongs,
      img: (
        <Image
          source={require('../assets/PahariSong.png')}
          style={{width: width * 0.4, height: width * 0.35, borderRadius: 20}}
        />
      ),
    },
    {
      item: allsongs.baghariSongs,
      title: languageOptions[currentLanguage].baghariSongs,
      img: (
        <Image
          source={require('../assets/BaghriGeet.png')}
          style={{width: width * 0.4, height: width * 0.35, borderRadius: 20}}
        />
      ),
    },
    {
      item: allsongs.teluguSongs,
      title: languageOptions[currentLanguage].teluguSongs,
      img: (
        <Image
          source={require('../assets/Telugu.png')}
          style={{width: width * 0.4, height: width * 0.35, borderRadius: 20}}
        />
      ),
    },
  ];
  const playlistsData = [
    {
      item: allsongs.hindigeet,
      title: languageOptions[currentLanguage].hindiSongs,
    },
    {
      item: allsongs.hindichorus,
      title: languageOptions[currentLanguage].englishSongs,
    },
    {
      item: allsongs.punjabigeet,
      title: languageOptions[currentLanguage].punjabiSongs,
    },
    {
      item: allsongs.nepaligeet,
      title: languageOptions[currentLanguage].nepaliSongs,
    },
    {
      item: allsongs.nepalichorus,
      title: languageOptions[currentLanguage].tamilSongs,
    },
    {
      item: allsongs.othergeet,
      title: languageOptions[currentLanguage].otherSongs,
    },
  ];

  // const podcastsData = [
  //   {
  //     id: '1',
  //     title: 'Lorem ipsum sit congdsec adipiscing elit…',
  //     date: 'Aug 12',
  //     episode: '5',
  //     episodesData: [
  //       {
  //         episode: '01',
  //         createdAt: 'AUG 04, 2024',
  //         title: 'The Carey',
  //         episodeLength: '52 min 29 sec',
  //         createdBy: 'John Doe',
  //       },
  //       {
  //         episode: '02',
  //         createdAt: 'AUG 11, 2024',
  //         title: 'Beyond the Stars',
  //         episodeLength: '45 min 12 sec',
  //         createdBy: 'Jane Smith',
  //       },
  //       {
  //         episode: '03',
  //         createdAt: 'AUG 18, 2024',
  //         title: 'The Hidden Secrets',
  //         episodeLength: '58 min 05 sec',
  //         createdBy: 'Mike Johnson',
  //       },
  //       {
  //         episode: '04',
  //         createdAt: 'AUG 25, 2024',
  //         title: 'Mysterious Adventures',
  //         episodeLength: '39 min 48 sec',
  //         createdBy: 'Anna Lee',
  //       },
  //       {
  //         episode: '05',
  //         createdAt: 'SEP 01, 2024',
  //         title: 'Journey Through Time',
  //         episodeLength: '47 min 22 sec',
  //         createdBy: 'Chris Walker',
  //       },
  //       {
  //         episode: '06',
  //         createdAt: 'SEP 08, 2024',
  //         title: 'Unsolved Stories',
  //         episodeLength: '50 min 30 sec',
  //         createdBy: 'Emily Davis',
  //       },
  //       {
  //         episode: '07',
  //         createdAt: 'SEP 15, 2024',
  //         title: 'The Untold Legends',
  //         episodeLength: '42 min 17 sec',
  //         createdBy: 'David King',
  //       },
  //     ],
  //   },
  //   {
  //     id: '2',
  //     title: 'Lorem ipsum sit congdsec adipiscing elit…',
  //     date: 'Aug 12',
  //     episode: '5',
  //     episodesData: [
  //       {
  //         episode: '01',
  //         createdAt: 'AUG 04, 2024',
  //         title: 'The Carey',
  //         episodeLength: '52 min 29 sec',
  //         createdBy: 'John Doe',
  //       },
  //       {
  //         episode: '02',
  //         createdAt: 'AUG 11, 2024',
  //         title: 'Beyond the Stars',
  //         episodeLength: '45 min 12 sec',
  //         createdBy: 'Jane Smith',
  //       },
  //       {
  //         episode: '03',
  //         createdAt: 'AUG 18, 2024',
  //         title: 'The Hidden Secrets',
  //         episodeLength: '58 min 05 sec',
  //         createdBy: 'Mike Johnson',
  //       },
  //       {
  //         episode: '04',
  //         createdAt: 'AUG 25, 2024',
  //         title: 'Mysterious Adventures',
  //         episodeLength: '39 min 48 sec',
  //         createdBy: 'Anna Lee',
  //       },
  //       {
  //         episode: '05',
  //         createdAt: 'SEP 01, 2024',
  //         title: 'Journey Through Time',
  //         episodeLength: '47 min 22 sec',
  //         createdBy: 'Chris Walker',
  //       },
  //       {
  //         episode: '06',
  //         createdAt: 'SEP 08, 2024',
  //         title: 'Unsolved Stories',
  //         episodeLength: '50 min 30 sec',
  //         createdBy: 'Emily Davis',
  //       },
  //       {
  //         episode: '07',
  //         createdAt: 'SEP 15, 2024',
  //         title: 'The Untold Legends',
  //         episodeLength: '42 min 17 sec',
  //         createdBy: 'David King',
  //       },
  //     ],
  //   },
  //   {
  //     id: '3',
  //     title: 'Lorem ipsum sit congdsec adipiscing elit…',
  //     date: 'Aug 12',
  //     episode: '5',
  //     episodesData: [
  //       {
  //         episode: '01',
  //         createdAt: 'AUG 04, 2024',
  //         title: 'The Carey',
  //         episodeLength: '52 min 29 sec',
  //         createdBy: 'John Doe',
  //       },
  //       {
  //         episode: '02',
  //         createdAt: 'AUG 11, 2024',
  //         title: 'Beyond the Stars',
  //         episodeLength: '45 min 12 sec',
  //         createdBy: 'Jane Smith',
  //       },
  //       {
  //         episode: '03',
  //         createdAt: 'AUG 18, 2024',
  //         title: 'The Hidden Secrets',
  //         episodeLength: '58 min 05 sec',
  //         createdBy: 'Mike Johnson',
  //       },
  //       {
  //         episode: '04',
  //         createdAt: 'AUG 25, 2024',
  //         title: 'Mysterious Adventures',
  //         episodeLength: '39 min 48 sec',
  //         createdBy: 'Anna Lee',
  //       },
  //       {
  //         episode: '05',
  //         createdAt: 'SEP 01, 2024',
  //         title: 'Journey Through Time',
  //         episodeLength: '47 min 22 sec',
  //         createdBy: 'Chris Walker',
  //       },
  //       {
  //         episode: '06',
  //         createdAt: 'SEP 08, 2024',
  //         title: 'Unsolved Stories',
  //         episodeLength: '50 min 30 sec',
  //         createdBy: 'Emily Davis',
  //       },
  //       {
  //         episode: '07',
  //         createdAt: 'SEP 15, 2024',
  //         title: 'The Untold Legends',
  //         episodeLength: '42 min 17 sec',
  //         createdBy: 'David King',
  //       },
  //     ],
  //   },
  //   {
  //     id: '4',
  //     title: 'Lorem ipsum sit congdsec adipiscing elit…',
  //     date: 'Aug 12',
  //     episode: '5',
  //     episodesData: [
  //       {
  //         episode: '01',
  //         createdAt: 'AUG 04, 2024',
  //         title: 'The Carey',
  //         episodeLength: '52 min 29 sec',
  //         createdBy: 'John Doe',
  //       },
  //       {
  //         episode: '02',
  //         createdAt: 'AUG 11, 2024',
  //         title: 'Beyond the Stars',
  //         episodeLength: '45 min 12 sec',
  //         createdBy: 'Jane Smith',
  //       },
  //       {
  //         episode: '03',
  //         createdAt: 'AUG 18, 2024',
  //         title: 'The Hidden Secrets',
  //         episodeLength: '58 min 05 sec',
  //         createdBy: 'Mike Johnson',
  //       },
  //       {
  //         episode: '04',
  //         createdAt: 'AUG 25, 2024',
  //         title: 'Mysterious Adventures',
  //         episodeLength: '39 min 48 sec',
  //         createdBy: 'Anna Lee',
  //       },
  //       {
  //         episode: '05',
  //         createdAt: 'SEP 01, 2024',
  //         title: 'Journey Through Time',
  //         episodeLength: '47 min 22 sec',
  //         createdBy: 'Chris Walker',
  //       },
  //       {
  //         episode: '06',
  //         createdAt: 'SEP 08, 2024',
  //         title: 'Unsolved Stories',
  //         episodeLength: '50 min 30 sec',
  //         createdBy: 'Emily Davis',
  //       },
  //       {
  //         episode: '07',
  //         createdAt: 'SEP 15, 2024',
  //         title: 'The Untold Legends',
  //         episodeLength: '42 min 17 sec',
  //         createdBy: 'David King',
  //       },
  //     ],
  //   },
  // ];
  const filterData = [
    'All',
    'Hindi Songs',
    'English Songs',
    'Punjabi Songs',
    'Nepali Songs',
    'Tamil Songs',
    'Other Songs',
  ];

  return (
    <>
      <ScrollView
        showsVerticalScrollIndicator={false}
        style={styles.scrollContainer}>
        <PrimaryTheme>
          <Heading
            title={languageOptions[currentLanguage].stutigaan}
            leftIcon={<MenuVertical />}
            onPressLeftIcon={() => {
              appSettingsRef.current?.present();
            }}
          />

          <View style={styles.searchBarContainer}>
            <SearchBar
              data={songValues}
              setData={setSongSearchData}
              searchBy="song"
              resetState={true}
            />
          </View>
          {songSearchData && songSearchData.length !== 0 ? (
            <List
              navigation={navigation}
              route={{
                params: {item: songSearchData, title: '', screen: 'Home'},
              }}
            />
          ) : (
            <>
              {/* Songs Lyrics Section */}
              <Text style={styles.sectionTitle}>
                {languageOptions[currentLanguage].songsLyrics}
              </Text>
              <FlatList
                data={songsData}
                horizontal
                showsHorizontalScrollIndicator={false}
                keyExtractor={(item, index) => `songs-${index}`}
                renderItem={({item, index}) => (
                  <CategoryCard
                    item={item}
                    imageComponent={item.img}
                    onPress={() => {
                      const uniqueTags = [
                        languageOptions[currentLanguage].all,
                        ...new Set(
                          item.item.map(
                            itemData =>
                              itemData.tags[currentLanguage]
                                .charAt(0)
                                .toUpperCase() +
                              itemData.tags[currentLanguage]
                                .slice(1)
                                .toLowerCase(),
                          ),
                        ),
                      ];
                      navigation.navigate('List', {
                        item: item.item,
                        title: item.title,
                        filterData: uniqueTags,
                      });
                    }}
                  />
                )}
              />

              {/* Common Library Section */}
              <Text style={styles.sectionTitle}>
                {languageOptions[currentLanguage].commonLibrary}
              </Text>
              <View style={styles.commonLibraryContainer}>
                <CommonLibraryCard
                  isPrimary
                  onPress={() =>
                    navigation.navigate('List', {
                      item: commonLibraryData,
                      title: languageOptions[currentLanguage].commonLibrary,
                      setCommonLibraryData: setCommonLibraryData,
                      filterData: filterData,
                    })
                  }
                />
                <CommonLibraryCard
                  isPrimary={false}
                  onPress={() => addSongRef.current?.present()}
                />
              </View>

              {/* Playlists Section
          <Text style={styles.sectionTitle}>
            {languageOptions[currentLanguage].playlists}
          </Text>
          <FlatList
            data={playlistsData}
            horizontal
            showsHorizontalScrollIndicator={false}
            keyExtractor={(item, index) => `playlists-${index}`}
            renderItem={({item}) => (
              <PlaylistCard
                item={item}
                onPress={() =>
                  navigation.navigate('List', {
                    item: item.item,
                    title: languageOptions[currentLanguage].playlists,
                    filterData: [
                      'All',
                      'Hindi Songs',
                      'English Songs',
                      'Punjabi Songs',
                      'Nepali Songs',
                      'Tamil Songs',
                      'Other Songs',
                    ],
                  })
                }
              />
            )}
          /> */}

              {/* Podcasts Section */}
              <View style={styles.flexRow}>
                <Text style={styles.sectionTitle}>
                  {languageOptions[currentLanguage].podcasts}
                </Text>
                <View style={styles.viewAllContainer}>
                  <TouchableOpacity
                    onPress={() =>
                      navigation.navigate('PodcastList', {
                        item: podcastsData,
                      })
                    }>
                    <Text
                      style={[styles.viewAll, {color: currentTheme.primary}]}>
                      View All
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>
              <FlatList
                data={podcastsData}
                horizontal
                showsHorizontalScrollIndicator={false}
                keyExtractor={(item, index) => `podcasts-${index}`}
                renderItem={({item}) => (
                  <PodcastCard
                    item={item}
                    onPress={() =>
                      navigation.navigate('ContentLibrary', {
                        selectedContent: item,
                        title: 'Podcasts',
                        podcastData: podcastsData,
                      })
                    }
                  />
                )}
              />

              {/* Notes And Books Section */}
              <View style={styles.flexRow}>
                <Text style={styles.sectionTitle}>
                  {languageOptions[currentLanguage].notesAndBooks}
                </Text>
                <View style={styles.viewAllContainer}>
                  <TouchableOpacity
                    onPress={() =>
                      navigation.navigate('NotesList', {
                        item: booksData,
                      })
                    }>
                    <Text
                      style={[styles.viewAll, {color: currentTheme.primary}]}>
                      View All
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>
              <FlatList
                data={booksData}
                horizontal
                showsHorizontalScrollIndicator={false}
                keyExtractor={(item, index) => `notes-${index}`}
                renderItem={({item}) => (
                  <CategoryCard
                    item={item}
                    onPress={() => {
                      navigation.navigate('Notes', {
                        item: item,
                        title: languageOptions[currentLanguage].notesAndBooks,
                      });
                    }}
                  />
                )}
              />
            </>
          )}
        </PrimaryTheme>
      </ScrollView>
      <AddSong
        ref={addSongRef}
        data={filterData}
        setCommonLibraryData={setCommonLibraryData}
        navigation={navigation}
      />
      <AppSettings navigation={navigation} ref={appSettingsRef} />
    </>
  );
};

export default Home;

const styles = StyleSheet.create({
  mainContainer: {backgroundColor: '#000000'},
  loadingIndicator: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    zIndex: 1,
  },
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },
  scrollContainer: {
    backgroundColor: '#FAFAFA',
  },
  sectionTitle: {
    marginTop: '5%',
    marginLeft: '6%',
    color: '#0D0D0D',
    ...fonts.t_sb,
    fontSize: fontSize.size18,
  },
  viewAll: {
    fontSize: fontSize.size12,
    ...fonts.t_m,
  },
  viewAllContainer: {
    alignItems: 'flex-end',
    marginTop: '7%',
    marginRight: '6%',
    flex: 1,
  },
  noDescriptionContainer: {
    width: 150,
    alignSelf: 'flex-start',
    paddingLeft: 10,
  },
  description: {
    color: '#0D0D0D66',
    fontSize: fontSize.size12,
    paddingTop: 3,
    paddingBottom: 20,
    ...fonts.t_r,
    alignSelf: 'flex-start',
    paddingLeft: 10,
    width: 150,
  },
  categoryContainer: {
    width: width * 0.43,
    marginBottom: '5%',
    marginLeft: 8,
    marginRight: 8,
    marginTop: '5%',
  },
  category: {
    borderRadius: 22,
    backgroundColor: '#ffffff',
    shadowColor: '#000000',
    elevation: 4,
    shadowOpacity: 0,
    shadowRadius: 2,
    shadowOffset: {width: 5, height: 5},
    flex: 1,
  },
  categoryImage: {
    padding: 6,
    flex: 1,
  },
  smallCategoryImage: {
    height: 130,
    justifyContent: 'center',
  },
  categoryTitle: {
    color: '#0D0D0D',
    fontSize: fontSize.size14,
    paddingTop: 2,
    paddingBottom: 10,
    paddingHorizontal: 10,
    flex: 1,
  },
  commonLibraryContainer: {
    flexDirection: 'row',
    padding: 5,
    marginHorizontal: 5,
    zIndex: -1,
  },
  commonLibraryCard: {
    width: width,
    flexDirection: 'row',
    borderRadius: 22,
    backgroundColor: '#ffffff',
    shadowColor: '#000000',
    elevation: 4,
    shadowOpacity: 0,
    shadowRadius: 2,
    shadowOffset: {width: 5, height: 5},
    padding: '1.2%',
  },
  primaryCard: {
    flex: 1,
  },
  secondaryCard: {
    width: '28%',
    marginLeft: '2%',
  },
  songCountContainer: {
    marginRight: 17,
    borderWidth: 1,
    borderColor: '#0D0D0D',
    borderRadius: 8,
    alignItems: 'center',
    padding: '1%',
  },
  songCountText: {
    ...fonts.t_m,
    fontSize: fontSize.size10,
    color: '#0D0D0D',
  },
  commonLibraryContent: {
    justifyContent: 'center',
    marginLeft: 10,
  },
  commonLibraryTitle: {
    ...fonts.t_m,
    fontSize: fontSize.size14,
    color: '#212B36',
    marginTop: '2%',
    marginBottom: '2%',
  },
  commonLibrarySubtitle: {
    ...fonts.t_m,
    fontSize: fontSize.size10,
    color: '#B3B3B3',
    padding: '0.5%',
  },
  commonLibraryTitleSecondary: {
    ...fonts.t_r,
    fontSize: fontSize.size14,
    color: '#212B36',
    opacity: 0.4,
  },
  commonLibraryCardImage: {padding: '1%'},
  secondaryCardContainer: {
    flex: 1,
  },
  secondaryIconContainer: {
    flex: 7,
    justifyContent: 'flex-end',
    alignItems: 'center',
    marginBottom: '5%',
  },
  secondaryTitleContainer: {
    flex: 3,
    justifyContent: 'flex-start',
    alignItems: 'center',
  },
  podcastCardContainer: {
    width: width * 0.925,
    marginBottom: '2%',
    marginLeft: 7,
    marginRight: 7,
    marginTop: '2%',
  },
  podcastCard: {
    flexDirection: 'row',
    borderRadius: 22,
    backgroundColor: '#ffffff',
    shadowColor: '#000000',
    elevation: 4,
    shadowOpacity: 0,
    shadowRadius: 2,
    shadowOffset: {width: 5, height: 5},
    padding: 10,
    width: Dimensions.get('window').width - 30,
  },
  podcastIconContainer: {
    borderWidth: 1,
    padding: 22,
    borderRadius: 20,
    marginRight: 10,
    borderColor: '#0000000A',
    justifyContent: 'center',
    alignItems: 'center',
  },
  podcastContent: {
    justifyContent: 'center',
  },
  podcastTitle: {
    color: '#0D0D0D',
    fontSize: fontSize.size14,
    width: 200,
  },
  podcastSubtitle: {
    ...fonts.t_m,
    fontSize: fontSize.size10,
    color: '#B3B3B3',
    paddingTop: 7,
  },
  iconContainer: {
    padding: '5%',
    alignItems: 'center',
  },
  playlistCardContainer: {
    marginBottom: '2%',
    marginLeft: 8,
    marginRight: 8,
  },
  playlistCard: {
    borderRadius: 22,
    backgroundColor: '#ffffff',
    shadowColor: '#000000',
    elevation: 4,
    shadowOpacity: 0,
    shadowRadius: 2,
    shadowOffset: {width: 5, height: 5},
    paddingTop: 40,
    marginBottom: 10,
    width: 180,
    marginTop: 10,
  },
  playlistCardContent: {
    paddingTop: 20,
    alignItems: 'center',
    marginBottom: 20,
  },
  title: {
    color: '#000000',
    fontSize: fontSize.size14,
    paddingTop: 15,
    ...fonts.t_r,
  },
  searchBarContainer: {
    zIndex: -1,
  },
  flexRow: {flexDirection: 'row'},
});
