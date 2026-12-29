import React, {useState, useContext, useEffect} from 'react';
import {
  View,
  TouchableOpacity,
  Text,
  AsyncStorage,
  ActivityIndicator,
  ToastAndroid,
  Dimensions,
  Modal,
  Image,
  ScrollView,
  StatusBar,
} from 'react-native';
import TrackPlayer, {
  State,
  usePlaybackState,
  useProgress,
  useTrackPlayerEvents,
  Event,
} from 'react-native-track-player';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import AntDesign from 'react-native-vector-icons/AntDesign';
import Ionicons from 'react-native-vector-icons/Ionicons';
import Fontisto from 'react-native-vector-icons/Fontisto';
import TrackStatusAPI from '../TrackStatusAPI';
import {Slider} from '@miblanchard/react-native-slider';
// import CC from './CC';
import Images from './Images';
// import {   BarIndicator} from 'react-native-indicators';
import {BarIndicator} from 'react-native-indicators';
import All_Songs from './static_data';
import {useTheme} from '@react-navigation/native';
import {fonts} from './font';
import LinearGradient from 'react-native-linear-gradient';
import fontSize from './constant/fontSize';

export const Music = () => {
  const CC = useTheme().colors;

  const {is_Player_ready, setisPlayer_ready} = useContext(TrackStatusAPI);
  const player_state = usePlaybackState();

  const [status, setStatus] = useState('');
  const [stopped, setStopped] = useState(false);
  const progress = useProgress(1000);
  const [track_data, set_track_data] = useState({});

  const [is_expanded, setIs_expanded] = useState(false);
  const [cur_song, setCur_song] = useState('');

  const [exist, setExist] = useState(true);

  const events = [Event.PlaybackState, Event.PlaybackError];

  useTrackPlayerEvents(events, event => {
    if (event.type === Event.PlaybackError) {
      console.log('PlayBack Error Captured !!!!');
      // setExist(false)
      no_song();
    }
  });

  useEffect(() => {
    console.log('is_Player_ready : ', is_Player_ready);
  }, [is_Player_ready]);

  useEffect(() => {
    // console.log(State);
    if (is_Player_ready) {
      // console.log('get_tracks fun _.');
      get_track();

      if (State[player_state] != 'None') {
        if (stopped) {
          console.log('setstopped');
          setStopped(false);
        }
      }

      console.log('\n');
      console.log(status, ' => ', State[player_state]);

      // if (State[player_state] == 'None' && stopped) {
      //   console.log('Player has been stopped');
      // }
      // else {
      //   if (
      //     (status == 'Buffering' || status == 'Connecting') &&
      //     State[player_state] == 'None'
      //   ) {
      //     no_song();
      //   } else if (status == 'Playing' && State[player_state] == 'None') {
      //     // next_song();
      //   } else {
      //     if (!exist) {
      //       setExist(true);
      //     }
      //   }
      // }

      // if (State[player_state] == 'None' && stopped) {
      //   console.log('Player has been stopped');
      // } else {
      //   if (
      //     (status == 'Buffering' || status == 'Connecting') &&
      //     State[player_state] == 'None'
      //   ) {
      //     no_song();
      //   } else if (status == 'Playing' && State[player_state] == 'None') {
      //     // next_song();
      //   } else {
      //     if (!exist) {
      //       setExist(true);
      //     }
      //   }
      // }
      setStatus(State[player_state]);

      // console.log(State[player_state]);
    }
  }, [player_state]);

  useEffect(() => {
    console.log('status bar color changed');
  }, [is_expanded]);

  const get_track = async () => {
    let cur = await TrackPlayer.getCurrentTrack();
    if (cur != parseInt(track_data?.number) - 1) {
      let cur_track = await TrackPlayer.getTrack(cur);
      // console.log(cur);
      console.log(cur_track);
      set_track_data(cur_track);

      let album = cur_track?.album;
      let number = cur_track?.number;

      if (album == 'Hindi Songs') {
        setCur_song(All_Songs.hindigeet[parseInt(number) - 1].song);
      } else if (album == 'English Songs') {
        setCur_song(All_Songs.englishgeet[parseInt(number) - 1].song);
      } else if (album == 'Nepali Songs') {
        setCur_song(All_Songs.nepaligeet[parseInt(number) - 1].song);
      } else if (album == 'Punjabi Songs') {
        setCur_song(All_Songs.punjabigeet[parseInt(number) - 1].song);
      } else if (album == 'Other Songs') {
        setCur_song(All_Songs.othergeet[parseInt(number) - 1].song);
      } else if (album == 'Hindi Choruses') {
        setCur_song(All_Songs.hindichorus[parseInt(number) - 1].song);
      } else if (album == 'English Choruses') {
        setCur_song(All_Songs.englishchorus[parseInt(number) - 1].song);
      } else if (album == 'Nepali Choruses') {
        setCur_song(All_Songs.nepalichorus[parseInt(number) - 1].song);
      } else if (album == 'New Songs') {
        let new_songs = JSON.parse(await AsyncStorage.getItem('new_songs'));
        setCur_song(new_songs[parseInt(number) - 1].song);
      } else {
        let new_songs = JSON.parse(await AsyncStorage.getItem('new_notes'));
        setCur_song(new_songs[parseInt(number) - 1].song);
        console.log('new_notes ----', new_songs);
      }
    }
  };

  const no_song = () => {
    ToastAndroid.show('This song is not available !', ToastAndroid.SHORT);
    console.log('SONG NOT EXIST');
    // setExist(false);

    next_song();
  };

  const play = async () => {
    setStopped(false);
    if (State[player_state] == 'Playing') {
      await TrackPlayer.pause();
    } else if (
      State[player_state] == 'None' ||
      State[player_state] == 'Paused' ||
      State[player_state] == 'Stopped'
    ) {
      await TrackPlayer.play();
    } else {
    }
  };

  const stop = async () => {
    await TrackPlayer.stop();
    setStopped(true);
  };

  const close = async () => {
    console.log(' close fn ');
    setisPlayer_ready(false);
    setStopped(false);
  };

  const next_song = async () => {
    let cur = await TrackPlayer.getCurrentTrack();
    let total = (await TrackPlayer.getQueue()).length;

    console.log(cur);
    if (cur == total - 1) {
      ToastAndroid.show('It is the last song', ToastAndroid.SHORT);
      stop();
    } else {
      await TrackPlayer.stop();
      await TrackPlayer.skipToNext();
      await TrackPlayer.play();
    }
  };

  const previous_song = async () => {
    let cur = await TrackPlayer.getCurrentTrack();

    console.log(cur);
    if (cur == 0) {
      ToastAndroid.show('It is the first song', ToastAndroid.SHORT);
    } else {
      // await TrackPlayer.skipToNext();
      await TrackPlayer.stop();
      await TrackPlayer.skipToPrevious();
      await TrackPlayer.play();
    }
  };

  // if (!is_Player_ready) {
  //   return <View></View>;
  // }

  return (
    <View
      style={{
        width: '100%',
        height: 60,
        backgroundColor: '#000',
        flexDirection: 'row',
      }}>
      {/* <StatusBar
        backgroundColor={is_expanded ? CC.accent : CC.primary}
        barStyle={'light-content'}
        /> */}

      {/* <View
        style={{
          position: 'absolute',
          top: 0,
          width: '100%',
          
          backgroundColor: 'blue',
        }}> */}
      <Slider
        value={progress.position}
        maximumValue={progress.duration}
        minimumValue={0}
        animationType="spring"
        trackStyle={{backgroundColor: '#eee'}}
        minimumTrackTintColor={CC.primary}
        onSlidingComplete={value => {
          if (State[player_state] == 'Playing') {
            TrackPlayer.seekTo(parseInt(value));
          } else {
            ToastAndroid.show('Loading', ToastAndroid.SHORT);
          }
        }}
        renderThumbComponent={() => (
          <View
            style={{
              height: 10,
              width: 10,
              borderRadius: 5,
              backgroundColor: CC.primary,
            }}
          />
        )}
        containerStyle={{position: 'absolute', top: -20, width: '100%'}}
      />
      {/* </View> */}
      <View
        style={{
          width: '60%',
          height: 60,
          flexDirection: 'row',
          alignItems: 'center',
          // marginLeft:5,
          // justifyContent: 'space-around',
          paddingHorizontal: 5,
        }}>
        <Text
          numberOfLines={1}
          ellipsizeMode="tail"
          style={{
            color: 'white',
            fontSize: fontSize.size20,
            paddingHorizontal: 10,
          }}>
          {track_data?.number}
          {'.'}
        </Text>
        <TouchableOpacity
          onPress={() => setIs_expanded(true)}
          style={{maxWidth: '80%'}}>
          <Text
            numberOfLines={1}
            ellipsizeMode="tail"
            style={{color: 'white', fontSize: 13}}>
            {track_data?.title}
          </Text>
          <Text
            numberOfLines={1}
            ellipsizeMode="tail"
            style={{color: 'white', fontSize: fontSize.size10}}>
            {track_data?.album}
          </Text>
        </TouchableOpacity>
      </View>
      <View
        style={{
          width: '40%',
          height: 60,
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-around',
        }}>
        <TouchableOpacity onPress={previous_song}>
          <FontAwesome5 name="step-backward" size={16} color="white" />
        </TouchableOpacity>
        <TouchableOpacity onPress={play}>
          {State[player_state] == 'Stopped' ||
          State[player_state] == 'Paused' ||
          stopped ? (
            // <AntDesign color={'#fff'} name={'play'} size={24} />

            <FontAwesome5 name="play" size={16} color="white" />
          ) : State[player_state] == 'Playing' ? (
            <Fontisto color={'#fff'} name={'pause'} size={16} />
          ) : (
            //  :
            //  !exist ? (
            //   <AntDesign color={'#fff'} name={'questioncircle'} size={16} />
            // )
            <ActivityIndicator color="#fff" size={16} animating={true} />
          )}
        </TouchableOpacity>
        <TouchableOpacity onPress={next_song}>
          <FontAwesome5 name="step-forward" size={16} color="white" />
        </TouchableOpacity>
        {/* <TouchableOpacity onPress={stop}>
          <FontAwesome5 name="stop" size={16} color="white" />
        </TouchableOpacity> */}
        {/* <TouchableOpacity onPress={() => close()}>
          <AntDesign name="close" size={16} color="white" />
        </TouchableOpacity> */}
      </View>
      <Modal
        animationType="slide"
        visible={is_expanded}
        style={{flex: 1}}
        transparent
        statusBarTranslucent
        onRequestClose={setIs_expanded}>
        <View style={{flex: 1, backgroundColor: '#0004'}}>
          <LinearGradient
            // colors={[CC.primary, '#000']}
            colors={['#f82363', '#f82363']}
            start={{x: 0.1, y: 0}}
            end={{x: 0.9, y: 0.4}}
            style={{
              // marginTop: 10,
              // backgroundColor: CC.primary,
              // height: '100%',
              // borderTopEndRadius: 20,
              // borderTopLeftRadius: 20,
              paddingHorizontal: 15,
              paddingTop: 50,
              justifyContent: 'space-between',
              flex: 1,
            }}>
            <Text
              style={{
                fontSize: fontSize.size20,
                fontWeight: '500',
                textAlign: 'center',
                color: CC.text_1,
                height: 30,
                ...fonts.t_m,
              }}>
              {track_data?.album} - {track_data?.number}
            </Text>
            <TouchableOpacity
              onPress={() => setIs_expanded(false)}
              style={{position: 'absolute', right: 20, top: 50}}>
              <AntDesign name="close" color={CC.text_1} size={20} />
            </TouchableOpacity>
            <ScrollView
              style={{flex: 0.9, marginBottom: 80}}
              contentContainerStyle={{
                // backgroundColor:"blue" ,
                // height:'10%'
                // flex: 0.9,
                flexGrow: 0.9,
                justifyContent: 'center',
              }}>
              <Text
                style={{
                  fontSize: fontSize.size16,
                  textAlign: 'center',
                  color: CC.text_1,
                  marginTop: 15,
                  ...fonts.t_m,
                }}>
                {cur_song}
              </Text>
            </ScrollView>
            <View
              style={{
                width: '100%',
                position: 'absolute',
                bottom: 0,
                alignSelf: 'center',
                height: 90,
              }}>
              <View
                style={{
                  width: '100%',
                  justifyContent: 'space-between',
                  flexDirection: 'row',
                  position: 'absolute',
                  top: -5,
                }}>
                <Text style={{...fonts.t_m, fontSize: fontSize.size12}}>
                  {parseInt(progress.position / 60) +
                    ':' +
                    (parseInt(progress.position) % 60)}
                </Text>
                <Text style={{...fonts.t_m, fontSize: fontSize.size12}}>
                  {parseInt(progress.duration / 60) +
                    ':' +
                    (parseInt(progress.duration) % 60)}
                </Text>
              </View>
              <Slider
                value={progress.position}
                maximumValue={progress.duration}
                minimumValue={0}
                animationType="spring"
                trackStyle={{backgroundColor: '#fff2'}}
                minimumTrackTintColor={CC.primary}
                onSlidingComplete={value => {
                  if (State[player_state] == 'Playing') {
                    TrackPlayer.seekTo(parseInt(value));
                  } else {
                    ToastAndroid.show('Loading', ToastAndroid.SHORT);
                  }
                }}
                renderThumbComponent={() => (
                  <View
                    style={{
                      height: 10,
                      width: 10,
                      borderRadius: 5,
                      backgroundColor: 'white',
                    }}
                  />
                )}
                containerStyle={{width: '100%'}}
              />

              <View
                style={{
                  width: '100%',
                  // height: 60,
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'space-around',
                  // marginBottom: 15,
                  // backgroundColor:'white'
                }}>
                <TouchableOpacity onPress={previous_song}>
                  <Ionicons name="play-skip-back" size={24} color="white" />
                </TouchableOpacity>
                <TouchableOpacity onPress={play}>
                  {State[player_state] == 'Stopped' ||
                  State[player_state] == 'Paused' ||
                  stopped ? (
                    <FontAwesome5 name="play" size={24} color="white" />
                  ) : State[player_state] == 'Playing' ? (
                    <Fontisto color={'white'} name={'pause'} size={24} />
                  ) : (
                    <ActivityIndicator
                      color="white"
                      size={24}
                      animating={true}
                    />
                  )}
                </TouchableOpacity>
                <TouchableOpacity onPress={next_song}>
                  <Ionicons name="play-skip-forward" size={24} color="white" />
                </TouchableOpacity>
                <TouchableOpacity onPress={stop}>
                  <FontAwesome5 name="stop" size={22} color="white" />
                </TouchableOpacity>
              </View>
            </View>
          </LinearGradient>
        </View>
      </Modal>
    </View>
  );
};
