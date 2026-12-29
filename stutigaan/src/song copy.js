import React, {useEffect, useState, useContext} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ToastAndroid,
  ScrollView,
  Button,
  StatusBar,
  AsyncStorage,
} from 'react-native';
import {ActivityIndicator, Modal, TextInput} from 'react-native-paper';
import Entypo from 'react-native-vector-icons/Entypo';
import {API_URL, SONG_URL} from './API_URL';
import AntDesign from 'react-native-vector-icons/AntDesign';
import Ionicons from 'react-native-vector-icons/Ionicons';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import TrackPlayer, {State, usePlaybackState} from 'react-native-track-player';
import LinearGradient from 'react-native-linear-gradient';
import TrackStatusAPI from '../TrackStatusAPI';
import {useNetInfo} from '@react-native-community/netinfo';
import fontSize from './constant/fontSize';

const song = ({navigation, route}) => {
  const [type, settype] = useState('');
  const [loading, setloading] = useState(false);
  const [visible, setvisible] = useState(false);
  const [pass, setpass] = useState('');

  const [status, setstatus] = useState('play');
  const [isplay, setisplay] = useState(false);
  const [fullscreen, setfullscreen] = useState(false);

  const [tracks, setTracks] = useState([]);
  const player_state = usePlaybackState();

  const {isConnected} = useNetInfo();

  const {is_Player_ready, setis_Player_ready} = useContext(TrackStatusAPI);

  const play_song = async () => {
    if (isConnected) {
      let flag = await check_status();

      if (flag == 1) {
        let is_tracks = await fetch_tracks();

        // console.log('is_tracks ->',is_tracks);

        if (is_tracks) {
          await initialize();

          if (is_Player_ready == false) {
            // opening music player
            console.log('opening player');
            setis_Player_ready(true);
          } else {
            // track player is ready
            console.log('player already opened');
          }
          await TrackPlayer.skip(parseInt(route.params.number) - 1);
          await TrackPlayer.play();
          let l = await TrackPlayer.getCurrentTrack();
          console.log(l);
        } else {
          // something went wrong in fetching tracks
          ToastAndroid.show('Network Error, Try Again', ToastAndroid.SHORT);
          console.log('API error');
        }
      } else {
        await initialize();

        if (is_Player_ready == false) {
          console.log('opening player , tracks exist');

          setis_Player_ready(true);
        }

        let list = await TrackPlayer.getQueue();
        console.log('track queue length: ', list.length);
        if (list.length != 0) {
          await TrackPlayer.skip(parseInt(route.params.number) - 1);
          await TrackPlayer.play();
        } else {
          console.log('track length : 0');
        }

        // await TrackPlayer.skip(parseInt(route.params.number) )
        // let l =   await TrackPlayer.getCurrentTrack()
        // console.log(l);
      }
    } else {
      console.log('No connected');
      // alert('No Internet ');
      ToastAndroid.show('No Internet ', ToastAndroid.SHORT);
    }
  };

  // checking if track player is set

  const initialize = async () => {
    let Track_Category = await AsyncStorage.getItem('track_category');
    let User_Category = await AsyncStorage.getItem('category');
    let tracks = JSON.parse(await AsyncStorage.getItem('tracks'));
    // console.log(tracks[3]);
    console.log('Asyc Track: ', tracks.length);
    if (Track_Category) {
      if (Track_Category == User_Category) {
        console.log('Music: Same Track');
        let cur_que = await TrackPlayer.getQueue();
        if (tracks.length != cur_que.length) {
          await TrackPlayer.reset();
          await TrackPlayer.add(tracks);
        }
      } else {
        console.log('Music: different Track');
        await AsyncStorage.setItem('track_category', User_Category);
        await TrackPlayer.reset();
        let res = await TrackPlayer.add(tracks);
        // console.log(res);
        console.log('Add() ', res);
      }
    } else {
      console.log('Music: No Track');
      await AsyncStorage.setItem('track_category', User_Category);
      await TrackPlayer.reset();

      let res = await TrackPlayer.add(tracks);
      console.log(res);
      console.log('Add() ', res);
    }
  };

  // checking if tracks are stored

  const check_status = async () => {
    let flag = 0;
    let current = await AsyncStorage.getItem('category');

    if (current) {
      if (current == route.params.title) {
        console.log('track already exist');
      } else {
        flag = 1;
        console.log('different track exist');
      }
    } else {
      console.log('tracks not exist');
      flag = 1;
    }
    return flag;
  };

  const fetch_tracks = async () => {
    // return false;

    let data = new FormData();
    data.append('category', route.params.title);
    console.log(data);
    try {
      let res = await fetch(API_URL + 'get_tracks.php', {
        body: data,
        method: 'POST',
      });
      let resjson = await res.json();

      // console.log(resjson);
      if (resjson.error == '0') {
        await AsyncStorage.setItem('category', route.params.title);
        await AsyncStorage.setItem('tracks', JSON.stringify(resjson.data));
        console.log('track added', resjson.count);
        // return new Promise(true)
        return true;
        // setTracks(resjson.data);
      } else {
        console.log('something went wrong');
        return false;
      }

      // .catch(error => {
      //   console.log(error.toString());
      //   console.log('error in get tracks ');
      //   return false;
      // });
    } catch (error) {
      console.log(error.toString());

      return false;
    }
  };

  // useEffect(() => {
  //   console.log(State[player_state]);
  // }, [player_state]);

  // console.log(State);

  const playsong = async () => {
    if (!isplay) {
      await TrackPlayer.reset();

      let url =
        SONG_URL +
        route.params.title +
        '/audio-' +
        route.params.number +
        '.mp3';
      // console.log(url);

      let track = await TrackPlayer.add({
        url: url, // Load media from the network
        // title: route.params.title + ' ' + route.params.number,
        // artist: 'artist',
        // album: 'Maranatha',
        // genre: 'genre',
        // date: '2014-05-20T07:00:00+00:00', // RFC 3339
        // artwork: '../assets/img2.jpeg', // Load artwork from the network
        // duration: 402, // Duration in seconds
      });
      // console.log(track);

      // if(player_state == State.Playing){

      // }

      TrackPlayer.play();
      setstatus('pause');

      setisplay(true);
    } else {
      try {
        TrackPlayer.getState().then(value => {
          console.log('status::  \n', value);
          // console.log(State);
          if (value == State.Playing) {
            setstatus('play');
            TrackPlayer.pause();
          } else if (value == State.Paused) {
            setstatus('pause');
            TrackPlayer.play();
          } else if (value == State.None) {
            setstatus('questioncircle');
            console.log('Something went wrong');
          } else {
            setstatus('play');
            console.log('connect please wait');
          }
        });
      } catch (error) {
        console.log(error.toString());
      }
    }

    console.log((await TrackPlayer.getCurrentTrack()).toString());
  };

  const deletesong = () => {
    setloading(true);
    let data = new FormData();
    data.append('song', route.params.song);

    fetch(API_URL + 'deletesong.php', {
      method: 'POST',
      body: data,
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    })
      .then(response => response.json())
      .then(responseJson => {
        setvisible(false);
        setloading(false);
        console.log(responseJson);
        if (responseJson.success == 'true') {
          ToastAndroid.show('Song Deleted ', ToastAndroid.SHORT);
          navigation.reset({
            index: 0,
            routes: [
              {
                name: 'Home',
              },
            ],
          });
        } else {
          ToastAndroid.show('Something went wrong', ToastAndroid.SHORT);
        }
      })
      .catch(error => {
        setloading(false);

        setvisible(false);
        ToastAndroid.show(error.toString(), ToastAndroid.SHORT);
        // setloading(false);
      });
  };

  const [fsize, setfsize] = useState(16);

  return (
    <View style={{flex: 1, backgroundColor: 'white'}}>
      <StatusBar animated hidden={fullscreen} />
      {fullscreen ? null : (
        <LinearGradient
          colors={['#f82363', '#f82363']}
          style={{
            flexDirection: 'row',
            paddingVertical: 5,
            paddingHorizontal: 15,
            justifyContent: 'space-between',
            width: '100%',
            alignItems: 'center',
            // backgroundColor: '#f82363aa',
          }}>
          <TouchableOpacity
            onPress={() => {
              navigation.goBack();
            }}>
            <Ionicons name="chevron-back" size={24} color={'#fff'} />
          </TouchableOpacity>
          <Text
            style={{
              color: '#fff',
              fontSize: fontSize.size16,
              fontWeight: '600',
            }}>
            {route.params.title}
          </Text>

          {/* <View style={{flexDirection: 'row', alignItems: 'center'}}> */}

          <TouchableOpacity
            // disabled={route.params?.type == 'user' ? false : true}
            // onLongPress={() => {
            //   setvisible(true);
            // }}
            onPress={() => {
              //  TrackPlayer.getPosition()
              TrackPlayer.getQueue()
                .then(value => {
                  console.log(value);
                })
                .catch(error => {
                  console.log(error.toString());
                });
            }}
            style={{
              marginLeft: 10,
              backgroundColor: 'white',
              borderRadius: 10,
              paddingHorizontal: 10,
            }}>
            <Text
              style={{
                color: '#f82363',
                fontSize: fontSize.size22,
                fontWeight: 'bold',
                // marginTop: 5,
              }}>
              {route.params.number}
            </Text>
          </TouchableOpacity>
          {/* </View> */}
        </LinearGradient>
      )}

      <ScrollView
        style={{flex: 1}}
        contentContainerStyle={{
          alignItems: 'center',
          justifyContent: 'center',
        }}>
        <View
          style={{
            alignItems: 'center',
            justifyContent: 'center',
            // backgroundColor: 'yellow',
          }}>
          <Text
            style={{
              textAlign: 'center',
              paddingHorizontal: 10,
              fontSize: fsize,
              color: '#0a0a0a',
              marginTop: 10,
              textAlignVertical: 'center',

              // backgroundColor: 'blue',
            }}>
            {route.params.song}
          </Text>
        </View>
      </ScrollView>

      {fullscreen ? (
        <TouchableOpacity
          style={{position: 'absolute', left: 10, bottom: 10}}
          onPress={() => {
            setfullscreen(!fullscreen);
          }}>
          <Entypo name="resize-full-screen" color={'#f82363'} size={20} />
        </TouchableOpacity>
      ) : null}

      {fullscreen ? null : (
        <View
          style={{
            paddingVertical: 10,
            paddingHorizontal: 15,
            alignItems: 'center',
            backgroundColor: '#f82363',
            marginHorizontal: 20,
            marginTop: 5,
            marginBottom: 15,
            borderRadius: 30,
            flexDirection: 'row',
            justifyContent: 'space-around',
            // height:'10%'
          }}>
          <TouchableOpacity onPress={() => navigation.pop(2)}>
            <AntDesign color={'#fff'} name="home" size={20} />
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => {
              setfullscreen(!fullscreen);
            }}>
            <Entypo name="resize-full-screen" color={'#fff'} size={20} />
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => {
              // playsong();
              play_song();
            }}>
            {/* {State[player_state] == 'Stopped' ? (
              <AntDesign color={'#fff'} name={'play'} size={20} />
            ) : State[player_state] == 'Playing' ? (
              <AntDesign color={'#fff'} name={'pause'} size={20} />
            ) : State[player_state] == 'Buffering' ? (
              <ActivityIndicator color="#fff" size={20} animating={true} />
            ) : State[player_state] == 'Paused' ? ( */}
            {/* <AntDesign color={'#fff'} name={'play'} size={20} /> */}

            <FontAwesome5 name="play" size={20} color="white" />
            {/* ) : (
              <AntDesign color={'#fff'} name={'questioncircle'} size={20} />
            )} */}
          </TouchableOpacity>

          {/* <TouchableOpacity>
          <AntDesign color={'#fff'} name="home" size={22} />
        </TouchableOpacity> */}
          <TouchableOpacity
            onPress={() => {
              // console.log('clicked');
              if (fsize != 28) {
                setfsize(fsize + 2);
              }
            }}>
            <Entypo name="plus" color={'#fff'} size={20} />
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => {
              if (fsize != 14) {
                setfsize(fsize - 2);
              }
            }}>
            <Entypo name="minus" color={'#fff'} size={20} />
          </TouchableOpacity>
        </View>
      )}

      {route.params?.type == 'user' ? (
        <Text
          style={{
            color: '#999',
            position: 'absolute',
            bottom: 2,
            right: 5,
            fontSize: fontSize.size10,
          }}>
          Added by - {route.params.username}
        </Text>
      ) : null}

      <Modal visible={visible} onDismiss={setvisible}>
        <View
          style={{
            width: '80%',
            backgroundColor: 'white',
            alignSelf: 'center',
            padding: 20,
            borderRadius: 15,
          }}>
          <Text style={{color: 'black', textAlign: 'center'}}>
            Please enter password
          </Text>
          <TextInput
            placeholder="password"
            onChangeText={value => setpass(value)}
            style={{
              padding: 0,
              backgroundColor: 'white',
              margin: 0,
              marginTop: 10,
            }}
            selectionColor="#f92363"
            activeUnderlineColor="#f92363"
          />
          <TouchableOpacity
            onPress={() => {
              if (!loading) {
                if (pass == 'jesusislord') {
                  deletesong();
                } else {
                  ToastAndroid.show('Incorrect password', ToastAndroid.SHORT);
                }
              }
            }}
            style={{
              backgroundColor: '#f92363',
              padding: 10,
              marginTop: 20,
              borderRadius: 5,
              alignItems: 'center',
              justifyContent: 'center',
            }}>
            <Text style={{color: 'white', fontWeight: '500'}}>
              {loading ? (
                <ActivityIndicator
                  color="white"
                  size={'small'}
                  animating={loading}
                />
              ) : (
                'Submit'
              )}
            </Text>
          </TouchableOpacity>
        </View>
      </Modal>
    </View>
  );
};

export default song;
