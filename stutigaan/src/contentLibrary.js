import React, {useContext, useEffect, useLayoutEffect, useState} from 'react';
import PrimaryTheme from './component/primaryTheme';
import Heading from './component/heading';
import {
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Dimensions,
} from 'react-native';
import fontSize from './constant/fontSize';
import {fonts} from './font';
import LeftArrow from '../assets/left-arrow.svg';
import StringsGuitarIcon from '../assets/strings_classical_acoustic_guitar_macro_shot_1.svg';
import FavouriteEmpty from '../assets/favourite-empty.svg';
import FavouriteFill from '../assets/favourite-yellow-fill.svg';
import PodcastIcon from '../assets/podcast.svg';
import Share from '../assets/share.svg';
import PodcastPlay from '../assets/podcast-play.svg';
import Menu_Context from './Menu_Context';
import AsyncStorage from '@react-native-async-storage/async-storage';
import moment from 'moment';
import {playPodcast} from './utility/function/trackProvider';

const {width} = Dimensions.get('screen');

const ContentLibrary = ({route, navigation}) => {
  const {currentTheme} = useContext(Menu_Context);
  const [isSelected, setIsSelected] = useState('episode');
  const {title, podcastData, selectedContent} = route.params;
  const [data, setData] = useState(podcastData);
  const [favoriteData, setFavoriteData] = useState([]);

  const convertToSeconds = time => {
    const [hours, minutes, seconds] = time.split(':').map(Number);
    return hours * 3600 + minutes * 60 + seconds;
  };

  const convertToHoursMinutes = seconds => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);

    return `${hours} hour${hours !== 1 ? 's' : ''} ${
      minutes !== 0 ? minutes + ' ' + 'minute' : ' '
    }`;
  };
  const totalDurationInSeconds = selectedContent.episodes.reduce(
    (total, episode) => {
      return total + convertToSeconds(episode.length);
    },
    0,
  );

  const totalDuration = convertToHoursMinutes(totalDurationInSeconds);

  const setFavorite = async ({item}) => {
    try {
      const favData = [...favoriteData];
      const index = favData.findIndex(
        favItem => favItem.podcastId === item.podcastId,
      );
      if (index !== -1) {
        favData.splice(index, 1);
        setData(prevData => {
          if (!prevData.some(podcast => podcast.podcastId === item.podcastId)) {
            return [...prevData, item];
          }
          return prevData;
        });
      } else {
        favData.push(item);
        setData(prevData =>
          prevData.filter(podcast => podcast.podcastId !== item.podcastId),
        );
      }
      await AsyncStorage.setItem('favoritePodcast', JSON.stringify(favData));
      setFavoriteData(favData);
    } catch (error) {
      console.log(error);
    }
  };

  const getFavorite = async () => {
    try {
      const getData = await AsyncStorage.getItem('favoritePodcast');
      const parsedData = JSON.parse(getData);
      const updatedData = data.filter(itemA => {
        const isFavorite =
          parsedData &&
          parsedData.some(itemB => itemB.podcastId === itemA.podcastId);
        return !isFavorite && itemA.podcastId !== selectedContent.podcastId;
      });
      setData(updatedData);
      setFavoriteData(parsedData || []);
    } catch (error) {
      console.log(error);
      setFavoriteData([]);
    }
  };

  useEffect(() => {
    getFavorite();
  }, []);
  const PodcastCard = ({item, isFav, onPress}) => (
    <View style={styles.podcastCardContainer}>
      <TouchableOpacity style={styles.podcastCard} onPress={onPress}>
        <View style={styles.podcastIconContainer}>
          <PodcastIcon color={currentTheme.primary} />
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
        <View style={styles.favouriteIconContainer}>
          <TouchableOpacity onPress={() => setFavorite({item})}>
            {isFav ? <FavouriteFill /> : <FavouriteEmpty />}
          </TouchableOpacity>
        </View>
      </TouchableOpacity>
    </View>
  );

  const EpisodeCard = ({item}) => (
    <View style={styles.renderItemContainer}>
      <Text style={styles.episodeLabel}>Episode {item.epNumber}</Text>
      <View style={styles.episodeCard}>
        <Text style={styles.episodeDate}>
          {' '}
          {moment(item.date, 'DDD-MMMM-YYYY').format('MMM DD, YYYY')}{' '}
        </Text>
        <Text style={styles.episodeTitle}>{item.episodeTitle}</Text>
        <Text style={styles.episodeCreator}>By {item.authorName}</Text>
        <View
          style={[
            styles.playButtonContainer,
            {borderColor: currentTheme.primary},
          ]}>
          <View style={styles.playIcon}>
            <TouchableOpacity
              onPress={() =>
                playPodcast({
                  title: item.episodeTitle,
                  id: selectedContent.podcastId,
                  url: item.contenturl,
                })
              }>
              <PodcastPlay color={currentTheme.primary} />
            </TouchableOpacity>
          </View>
          <Text style={styles.playButtonText}>Stop • {item.length}</Text>
        </View>
      </View>
    </View>
  );

  return (
    <PrimaryTheme>
      <Heading
        title={title}
        titleAlign="left"
        titleStyle={styles.headingTitle}
        leftIcon={<LeftArrow />}
        onPressLeftIcon={() => navigation.goBack()}
      />
      <View style={styles.mainContainer}>
        <View style={styles.headerContent}>
          <StringsGuitarIcon width={120} height={120} />
          <View style={styles.headerTextContainer}>
            <Text style={styles.headerTitle}>{selectedContent.title}</Text>
            <Text style={styles.headerSubtitle}>
              By {selectedContent.authorName}
            </Text>
          </View>
        </View>
        <View style={styles.tabContainer}>
          <TouchableOpacity
            activeOpacity={1}
            onPress={() => setIsSelected('episode')}>
            <Text
              style={[
                styles.tabText,
                isSelected === 'episode' && [
                  styles.activeTabText,
                  {borderColor: currentTheme.primary},
                ],
              ]}>
              Episode
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            activeOpacity={1}
            onPress={() => setIsSelected('details')}>
            <Text
              style={[
                styles.tabText,
                isSelected === 'details' && [
                  styles.activeTabText,
                  {borderColor: currentTheme.primary},
                ],
                ,
              ]}>
              Details
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            activeOpacity={1}
            onPress={() => setIsSelected('more like this')}>
            <Text
              style={[
                styles.tabText,
                isSelected === 'more like this' && [
                  styles.activeTabText,
                  {borderColor: currentTheme.primary},
                ],
                ,
              ]}>
              More Like This
            </Text>
          </TouchableOpacity>
          <View style={styles.tabUnderline} />
        </View>

        {isSelected === 'episode' ? (
          <FlatList
            data={selectedContent.episodes}
            contentContainerStyle={styles.flatListContent}
            ListHeaderComponent={
              <>
                <Text style={styles.episodeNotesTitle}>Episode Notes</Text>
                <Text style={styles.episodeNotesDescription}>
                  {selectedContent.shortDescription}
                </Text>
                <View style={styles.episodeHeader}>
                  <Text style={styles.episodeHeaderText}>
                    {selectedContent?.episodes?.length ||
                      selectedContent?.chapters?.length ||
                      0}{' '}
                    Episode • {totalDuration ?? 0}
                  </Text>
                  <View style={styles.episodeHeaderIcons}>
                    <View style={styles.headerIcon}>
                      <TouchableOpacity
                        onPress={() => setFavorite({item: selectedContent})}
                        style={styles.buttonAlign}>
                        {favoriteData.some(
                          fav => fav.podcastId === selectedContent.podcastId,
                        ) ? (
                          <FavouriteFill />
                        ) : (
                          <FavouriteEmpty />
                        )}
                      </TouchableOpacity>
                      <TouchableOpacity>
                        <Share />
                      </TouchableOpacity>
                    </View>
                  </View>
                </View>
              </>
            }
            renderItem={({item}) => <EpisodeCard item={item} />}
          />
        ) : isSelected === 'details' ? (
          <Text style={styles.detailsText}>
            {selectedContent.longDescription}
          </Text>
        ) : isSelected === 'more like this' ? (
          <>
            {favoriteData && (
              <FlatList
                contentContainerStyle={styles.moreLikeThisContent}
                data={favoriteData}
                showsHorizontalScrollIndicator={false}
                keyExtractor={(item, index) => `podcasts-all-${index}`}
                renderItem={({item}) => (
                  <PodcastCard
                    item={item}
                    isFav={true}
                    onPress={() =>
                      navigation.navigate('Podcast', {
                        item: item,
                        title: item.title,
                      })
                    }
                  />
                )}
              />
            )}
            <FlatList
              contentContainerStyle={styles.moreLikeThisContent}
              data={data}
              showsHorizontalScrollIndicator={false}
              keyExtractor={(item, index) => `podcasts-all-${index}`}
              renderItem={({item}) => (
                <PodcastCard
                  item={item}
                  onPress={() =>
                    navigation.push('ContentLibrary', {
                      selectedContent: item,
                      title: 'Podcasts',
                      podcastData: podcastData,
                    })
                  }
                />
              )}
            />
          </>
        ) : null}
      </View>
    </PrimaryTheme>
  );
};

export default ContentLibrary;

const styles = StyleSheet.create({
  headingTitle: {
    fontSize: fontSize.size16,
    color: '#333333',
    ...fonts.t_r,
  },
  mainContainer: {
    marginTop: '5%',
    paddingTop: '3%',
    borderTopWidth: 1,
    borderColor: '#0000004D',
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: '3%',
    marginLeft: '6%',
  },
  headerTextContainer: {
    width: '70%',
    paddingLeft: '5%',
  },
  headerTitle: {
    fontSize: fontSize.size14,
    color: '#212B36',
    ...fonts.t_m,
  },
  headerSubtitle: {
    fontSize: fontSize.size10,
    color: '#0D0D0D66',
    ...fonts.t_m,
    paddingTop: '3%',
  },
  tabContainer: {
    marginTop: '10%',
    flexDirection: 'row',
    marginLeft: '5%',
    marginRight: '5%',
  },
  tabText: {
    color: '#333333',
    fontSize: fontSize.size12,
    ...fonts.t_r,
    borderBottomWidth: 0.5,
    paddingBottom: '3%',
    paddingLeft: '4%',
    paddingRight: '4%',
  },
  activeTabText: {
    borderBottomWidth: 1.3,
  },
  tabUnderline: {
    flex: 1,
    borderBottomWidth: 1,
    borderColor: '#0000004D',
  },
  flatListContent: {
    paddingBottom: 260,
  },
  episodeNotesTitle: {
    fontSize: fontSize.size12,
    color: '#333333',
    ...fonts.t_r,
    marginTop: '4%',
    marginLeft: '5%',
  },
  episodeNotesDescription: {
    fontSize: fontSize.size12,
    color: '#333333',
    ...fonts.t_r,
    marginTop: '2%',
    marginLeft: '5%',
    opacity: 0.4,
  },
  episodeHeader: {
    borderTopWidth: 0.5,
    borderBottomWidth: 0.5,
    borderColor: '#0000004D',
    marginTop: '5%',
    flexDirection: 'row',
    marginLeft: '4%',
    marginRight: '4%',
  },
  episodeHeaderText: {
    fontSize: fontSize.size12,
    ...fonts.t_m,
    color: '#333333',
    paddingLeft: '2%',
    alignSelf: 'center',
  },
  episodeHeaderIcons: {
    flex: 1,
    alignItems: 'flex-end',
    justifyContent: 'center',
  },
  headerIcon: {
    marginRight: '5%',
    padding: '3%',
    marginTop: '3%',
    marginBottom: '3%',
    flexDirection: 'row',
  },
  renderItemContainer: {
    marginLeft: '2%',
    marginRight: '2%',
  },
  episodeLabel: {
    fontSize: fontSize.size14,
    color: '#333333',
    ...fonts.t_r,
    opacity: 0.4,
    marginTop: '5%',
    marginBottom: '2%',
    marginLeft: '5%',
  },
  episodeCard: {
    backgroundColor: '#ffffff',
    shadowColor: '#000000',
    elevation: 4,
    shadowOpacity: 0.2,
    shadowRadius: 2,
    shadowOffset: {width: 0, height: 2},
    borderRadius: 20,
    marginTop: '2%',
    marginLeft: '2%',
    marginRight: '2%',
    paddingBottom: '4%',
  },
  episodeDate: {
    fontSize: fontSize.size10,
    color: '#333333',
    ...fonts.t_r,
    opacity: 0.4,
    paddingTop: '5%',
    paddingLeft: '4%',
  },
  episodeTitle: {
    fontSize: fontSize.size18,
    color: '#333333',
    ...fonts.t_m,
    paddingTop: '1%',
    paddingLeft: '4%',
    fontWeight: '600',
  },
  episodeCreator: {
    fontSize: fontSize.size12,
    color: '#333333',
    ...fonts.t_m,
    opacity: 0.5,
    paddingTop: '1%',
    paddingLeft: '4%',
    fontWeight: '600',
  },
  playButtonContainer: {
    borderWidth: 1,
    borderRadius: 20,
    alignItems: 'center',
    flexDirection: 'row',
    alignSelf: 'flex-start',
    marginTop: '2%',
    marginLeft: '3%',
  },
  playIcon: {
    marginTop: '1%',
    marginBottom: '1%',
    marginLeft: '1%',
  },
  playButtonText: {
    fontSize: fontSize.size10,
    color: '#333333',
    ...fonts.t_r,
    paddingLeft: '3%',
    paddingRight: '3%',
  },
  detailsText: {
    color: '#333333',
    ...fonts.t_r,
    marginLeft: '5%',
    marginRight: '5%',
  },
  moreLikeThisContent: {
    marginTop: '5%',
  },
  podcastCardContainer: {
    width: width * 0.925,
    marginBottom: '5%',
    alignSelf: 'center',
  },
  podcastCard: {
    flexDirection: 'row',
    borderRadius: 22,
    backgroundColor: '#ffffff',
    elevation: 4,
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
  favouriteIconContainer: {
    flex: 1,
    alignItems: 'flex-end',
    marginTop: '5%',
    marginRight: '1%',
  },
  buttonAlign: {marginRight: '7%'},
});
