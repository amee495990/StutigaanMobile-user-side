import React, {useContext, useEffect, useLayoutEffect, useState} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  FlatList,
} from 'react-native';
import fontSize from './constant/fontSize';
import {fonts} from './font';
import Podcast from '../assets/podcast.svg';
import PrimaryTheme from './component/primaryTheme';
import LeftArrow from '../assets/left-arrow.svg';
import Heading from './component/heading';
import FavouriteEmpty from '../assets/favourite-empty.svg';
import FavouriteYellowfill from '../assets/favourite-yellow-fill.svg';
import Menu_Context from './Menu_Context';
import AsyncStorage from '@react-native-async-storage/async-storage';

const {width} = Dimensions.get('screen');

const PodcastList = ({route, navigation}) => {
  const {currentTheme} = useContext(Menu_Context);
  const [data, setData] = useState(route.params.item);
  const [favoriteData, setFavoriteData] = useState([]);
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
        return !isFavorite;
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

  const PodcastCard = ({item, onPress, isFavorite = false}) => (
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
        <View style={styles.favouriteIconContainer}>
          <TouchableOpacity onPress={() => setFavorite({item})}>
            {isFavorite ? <FavouriteYellowfill /> : <FavouriteEmpty />}
          </TouchableOpacity>
        </View>
      </TouchableOpacity>
    </View>
  );
  const renderPodcastCardHorizontal = ({item}) => (
    <PodcastCard
      item={item}
      isFavorite
      onPress={() =>
        navigation.navigate('ContentLibrary', {
          selectedContent: item,
          title: 'Podcasts',
          podcastData: podcastData,
        })
      }
    />
  );

  const renderPodcastCard = ({item}) => (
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
  );

  return (
    <PrimaryTheme>
      <Heading
        title="Podcasts"
        titleAlign="left"
        titleStyle={styles.headingTitle}
        leftIcon={<LeftArrow />}
        onPressLeftIcon={() => navigation.goBack()}
      />
      <View style={styles.container} />
      <FlatList
        ListHeaderComponent={() => (
          <>
            {favoriteData && favoriteData.length !== 0 && (
              <>
                <Text style={styles.sectionTitle}>Favorites</Text>
                <FlatList
                  data={favoriteData}
                  horizontal
                  showsHorizontalScrollIndicator={false}
                  keyExtractor={(item, index) => `podcasts-fav-${index}`}
                  renderItem={renderPodcastCardHorizontal}
                />
              </>
            )}
            <Text style={styles.sectionTitle}>All Podcasts</Text>
          </>
        )}
        data={data}
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item, index) => `podcasts-all-${index}`}
        renderItem={renderPodcastCard}
      />
    </PrimaryTheme>
  );
};

export default PodcastList;

const styles = StyleSheet.create({
  container: {
    marginTop: '5%',

    borderTopWidth: 1,
    borderColor: '#0000004D',
  },
  podcastCardContainer: {
    width: width * 0.925,
    marginBottom: '5%',
    marginHorizontal: 7,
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
  sectionTitle: {
    fontSize: fontSize.size18,
    ...fonts.t_sb,
    color: '#0D0D0D',
    paddingLeft: '4%',
    paddingBottom: '3%',
    marginTop: '3%',
  },
});
