import React, {
  useState,
  useContext,
  useRef,
  useCallback,
  useEffect,
  useLayoutEffect,
} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
} from 'react-native';
import {fonts} from './font';
import PrimaryTheme from './component/primaryTheme';
import Heading from './component/heading';
import LeftArrow from '../assets/left-arrow.svg';
import PlayTrack from '../assets/play-track.svg';
import FontSize from '../assets/font-size.svg';
import {Dropdown} from 'react-native-element-dropdown';
import FontResize from './component/bottomSheet/fontResize';
import fontSize from './constant/fontSize';
import Menu_Context from './Menu_Context';
import {playSong, songExists, stopSong} from './utility/function/trackProvider';
import {languageOptions} from './constant/language';
import AsyncStorage from '@react-native-async-storage/async-storage';

const Song = ({navigation, route}) => {
  const [isBackdropVisible, setIsBackdropVisible] = useState(false);
  const [fsize, setFsize] = useState(16);
  const fontResizeRef = useRef();
  const {currentTheme, mediaPlayerRef, currentLanguage, setSongData, songData} =
    useContext(Menu_Context);
  const [controlsVisible, setControlsVisible] = useState(true);
  const [isSongExists, setIsSongExists] = useState(false);
  useEffect(() => {
    const checkSongExists = async () => {
      try {
        const songKey = `${route.params.title}-${
          songData.data[songData.value - 1].number
        }`;
        const savedSongExistence = await AsyncStorage.getItem(songKey);

        if (savedSongExistence !== null) {
          setIsSongExists(JSON.parse(savedSongExistence));
        } else {
          const existsOnServer = await songExists(
            route.params.title,
            songData.data[songData.value - 1].number,
          );

          await AsyncStorage.setItem(songKey, JSON.stringify(existsOnServer));
          setIsSongExists(existsOnServer);
          if (existsOnServer) {
            const playedSongs = await AsyncStorage.getItem('playedSongs');
            const playedSongsArray = playedSongs ? JSON.parse(playedSongs) : [];

            if (
              !playedSongsArray.includes(songKey) &&
              playedSongsArray.length < 10
            ) {
              playedSongsArray.push(songKey);
              await AsyncStorage.setItem(
                'playedSongs',
                JSON.stringify(playedSongsArray),
              );
            }

            if (playedSongsArray.length > 10) {
              playedSongsArray.shift();
              await AsyncStorage.setItem(
                'playedSongs',
                JSON.stringify(playedSongsArray),
              );
            }
          }
        }
      } catch (error) {
        console.error(
          'Error checking or saving song in AsyncStorage or server',
          error,
        );
        setIsSongExists(false);
      }
    };

    if (route.params.type !== languageOptions[currentLanguage].commonLibrary) {
      checkSongExists();
    }
  }, [
    songData,
    route.params.title,
    route.params.number,
    route.params.type,
    currentLanguage,
  ]);
  const controlsTimeoutRef = useRef(null);

  const handleUserInteraction = () => {
    setControlsVisible(true);

    if (controlsTimeoutRef.current) {
      clearTimeout(controlsTimeoutRef.current);
    }

    controlsTimeoutRef.current = setTimeout(() => {
      setControlsVisible(false);
    }, 8000);
  };

  useEffect(() => {
    if (controlsVisible) {
      controlsTimeoutRef.current = setTimeout(() => {
        setControlsVisible(false);
      }, 8000);
    }
    return () => {
      if (controlsTimeoutRef.current) {
        clearTimeout(controlsTimeoutRef.current);
      }
    };
  }, [controlsVisible]);
  // Render Dropdown Item
  const renderDropdownItem = useCallback(
    item => {
      console.log(item);
      return (
        <View
          style={songData.value === item.number && styles.dropdownSelectedItem}>
          <Text
            style={[
              styles.dropdownText,
              {opacity: songData.value === item.number ? 1 : 0.4},
            ]}>
            {item.number}
          </Text>
        </View>
      );
    },
    [songData.value],
  );

  return (
    <PrimaryTheme>
      <Heading
        title={route.params.title}
        titleStyle={styles.headingTitle}
        titleAlign="right"
        leftIcon={
          <View style={styles.leftIconContainer}>
            <LeftArrow />
            <Text style={styles.backText}>Back</Text>
          </View>
        }
        // onLongPressLeftIcon={() => {
        //   inform_song_no();
        // }}
        onPressLeftIcon={() => {
          navigation.goBack();
        }}
        rightIconDisable={true}
        rightIcon={
          route.params.type !==
            languageOptions[currentLanguage].commonLibrary && (
            <Dropdown
              labelField="number"
              valueField="number"
              style={[
                styles.dropdown,
                {
                  width:
                    route.params.item[route.params.item.length - 1].number
                      .length * 25,
                },
              ]}
              showsVerticalScrollIndicator={false}
              renderRightIcon={() => null}
              maxHeight={'80%'}
              selectedTextStyle={styles.dropdownSelectedText}
              containerStyle={styles.dropdownContainer}
              data={songData.data}
              value={songData.data[songData.value - 1].number}
              onChange={async item =>
                await setSongData({
                  data: route.params.item,
                  value: item.number,
                  title: '',
                })
              }
              dropdownPosition="bottom"
              renderItem={renderDropdownItem}
              onFocus={() => setIsBackdropVisible(true)}
              onBlur={() => setIsBackdropVisible(false)}
            />
          )
        }
        // onLongPressRightIcon={() => {
        //   setVisible(true);
        // }}
      />

      <View style={styles.contentContainer}>
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          onTouchStart={handleUserInteraction}>
          <View
            style={[
              styles.tagContainer,
              {backgroundColor: currentTheme.secondary + '90'},
            ]}>
            <Text style={[styles.tagText, {color: currentTheme.primary}]}>
              {route.params.type ===
              languageOptions[currentLanguage].commonLibrary
                ? route.params.item[parseInt(route.params.number) - 1].language
                : route.params.item[parseInt(songData.value) - 1].tags[
                    currentLanguage
                  ]}
            </Text>
          </View>
          <View style={styles.songContainer}>
            <Text style={[styles.songText, {fontSize: fsize}]}>
              <Text>
                {route.params.type ===
                languageOptions[currentLanguage].commonLibrary
                  ? route.params.item[parseInt(route.params.number) - 1].lyrics
                      .split('<b>')
                      .map((part, index) => {
                        if (part.includes('</b>')) {
                          const [boldText, normalText] = part.split('</b>');
                          return (
                            <Text key={index}>
                              <Text style={{fontWeight: 'bold'}}>
                                {boldText}
                              </Text>
                              {normalText}
                            </Text>
                          );
                        }
                        return part;
                      })
                  : route.params.item[parseInt(songData.value) - 1].song
                      .split('<b>')
                      .map((part, index) => {
                        if (part.includes('</b>')) {
                          const [boldText, normalText] = part.split('</b>');
                          return (
                            <Text key={index}>
                              <Text style={{fontWeight: 'bold'}}>
                                {boldText}
                              </Text>
                              {normalText}
                            </Text>
                          );
                        }
                        return part;
                      })}
              </Text>
            </Text>
          </View>

          {isBackdropVisible && (
            <TouchableOpacity
              activeOpacity={1}
              onPress={() => setIsBackdropVisible(false)}
              style={styles.backdrop}
            />
          )}
        </ScrollView>

        <View style={styles.bottomControls}>
          {controlsVisible && (
            <TouchableOpacity
              onPress={() => {
                fontResizeRef.current?.present();
              }}>
              <FontSize color={currentTheme.primary} />
            </TouchableOpacity>
          )}

          {controlsVisible && isSongExists && (
            <TouchableOpacity
              onPress={async () => {
                mediaPlayerRef.current?.present();
                await stopSong();
                await playSong({
                  title: route.params.title,
                  value: songData.data[songData.value - 1].number,
                });
                await setSongData({
                  data: route.params.item,
                  value: songData.value,
                  title: route.params.title,
                });
              }}>
              <PlayTrack color={currentTheme.primary} />
            </TouchableOpacity>
          )}
        </View>

        <FontResize ref={fontResizeRef} fsize={fsize} setFsize={setFsize} />
      </View>
    </PrimaryTheme>
  );
};

// Styles extracted using StyleSheet for better performance
const styles = StyleSheet.create({
  headingTitle: {
    fontSize: fontSize.size16,
    color: '#333333',
    ...fonts.t_r,
  },
  leftIconContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  backText: {
    fontSize: fontSize.size16,
    color: '#333333',
    ...fonts.t_r,
    paddingLeft: '2%',
  },
  dropdown: {
    backgroundColor: '#EBEFF2',
    paddingVertical: '3%',
    borderRadius: 5,
  },
  dropdownSelectedText: {
    fontSize: fontSize.size16,
    color: '#333333',
    opacity: 0.4,
    ...fonts.t_m,
    textAlign: 'center',
  },
  dropdownContainer: {
    elevation: 0,
    backgroundColor: '#EBEFF2',
    marginTop: '-1%',
    borderBottomLeftRadius: 5,
    borderBottomRightRadius: 5,
  },
  dropdownSelectedItem: {
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: '#ffffff',
    backgroundColor: '#EBEFF2',
  },
  dropdownText: {
    fontSize: fontSize.size16,
    color: '#333333',
    ...fonts.t_r,
    textAlign: 'center',
    marginVertical: '10%',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    alignItems: 'center',
    flexGrow: 1,
  },
  tagContainer: {
    padding: 8,
    borderRadius: 7,
    marginTop: '10%',
    marginBottom: '8%',
  },
  tagText: {
    fontSize: fontSize.size12,
    ...fonts.t_r,
  },
  songContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    flexGrow: 0.2,
    overflow: 'hidden',
    paddingHorizontal: 10,
  },
  songText: {
    textAlign: 'center',
    color: '#444',
    ...fonts.t_r,
  },
  backdrop: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    backgroundColor: '#333333',
    opacity: 0.4,
    zIndex: 10,
  },
  bottomControls: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    zIndex: 0,
    marginBottom: '15%',
    marginTop: '7%',
  },
  contentContainer: {
    marginTop: '3%',
    paddingLeft: '5%',
    paddingRight: '5%',
    borderTopWidth: 1,
    borderColor: '#0000004D',
    zIndex: 1,
    flex: 1,
  },
});

export default Song;
