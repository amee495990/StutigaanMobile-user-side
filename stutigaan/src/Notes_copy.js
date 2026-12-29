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
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import {API_URL, SONG_URL} from './API_URL';
import AntDesign from 'react-native-vector-icons/AntDesign';
import Ionicons from 'react-native-vector-icons/Ionicons';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import TrackPlayer, {State, usePlaybackState} from 'react-native-track-player';
import LinearGradient from 'react-native-linear-gradient';
import TrackStatusAPI from '../TrackStatusAPI';
import {useNetInfo} from '@react-native-community/netinfo';
import messaging from '@react-native-firebase/messaging';
import {fonts} from './font';
import fontSize from './constant/fontSize';
// import CC from './CC';

const Notes = ({navigation, route}) => {
  const [loading, setloading] = useState(false);
  const [visible, setvisible] = useState(false);
  const [pass, setpass] = useState('');

  const [fullscreen, setfullscreen] = useState(false);

  const deletesong = () => {
    setloading(true);
    let data = new FormData();

    data.append('note_id', route.params.note.note_id);

    fetch(API_URL + 'delete_note.php', {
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
        if (responseJson.success == true) {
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
      {!fullscreen && (
        <LinearGradient
          // colors={[CC.primary, CC.primary]}
          colors={['#f82363', '#f82363']}
          style={{
            flexDirection: 'row',
            paddingVertical: 10,
            paddingHorizontal: 15,
            justifyContent: 'space-between',
            width: '100%',
            alignItems: 'center',
            // backgroundColor: '#f82363aa',
          }}>
          <TouchableOpacity
            onLongPress={() => {
              inform_song_no();
              // if(incr == 2){
              //   inform_song_no();
              // }
              // setIncr(incr + 1)
            }}
            onPress={() => {
              navigation.goBack();
            }}>
            <Ionicons name="chevron-back" size={24} color={'#fff'} />
          </TouchableOpacity>
          <Text
            style={{
              color: '#fff',
              fontSize: fontSize.size18,
              fontWeight: '600',
              ...fonts.t_m,
            }}>
            {route.params.title}
          </Text>

          {/* <View style={{flexDirection: 'row', alignItems: 'center'}}> */}

          <TouchableOpacity
            disabled={route.params?.type == 'user' ? false : true}
            onLongPress={() => {
              setvisible(true);
            }}
            // onPress={() => {
            //   //  TrackPlayer.getPosition()
            //   TrackPlayer.getQueue()
            //     .then(value => {
            //       console.log(value);
            //     })
            //     .catch(error => {
            //       console.log(error.toString());
            //     });
            // }}
            style={{
              marginLeft: 10,
              backgroundColor: 'white',
              borderRadius: 10,
              paddingHorizontal: 10,
            }}>
            <Text
              style={{
                color: CC.primary,
                fontSize: fontSize.size22,
                fontWeight: 'bold',
                ...fonts.t_m,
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
          // justifyContent: 'center',
          flexGrow: 1,
          // overflow:'scroll'
        }}>
        <View
          style={{
            alignItems: 'center',
            justifyContent: 'center',
            flexGrow: 0.8,
            // backgroundColor: 'yellow',
            overflow: 'scroll',
          }}>
          <Text
            onPress={() => {
              setfullscreen(!fullscreen);
              // setis_Player_ready(false)
            }}
            style={{
              textAlign: 'center',
              paddingHorizontal: 10,
              fontSize: fsize,
              color: '#444',
              marginTop: 10,

              // textAlignVertical: 'center',
              fontFamily: 'Poppins-Medium',

              // backgroundColor: 'blue',
            }}>
            {route.params.song}
          </Text>
        </View>
      </ScrollView>

      <View
        style={{
          position: 'absolute',
          bottom: 15,
          width: '100%',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexDirection: 'row',
          paddingHorizontal: 20,
        }}>
        <TouchableOpacity
          onPress={() => {
            if (fsize != 14) {
              setfsize(fsize - 2);
            }
          }}>
          <FontAwesome name="minus" color={CC.primary} size={24} />
        </TouchableOpacity>
        {/*         
        <TouchableOpacity
          onPress={() => {
            setvisible(true)
          }}>
          <MaterialIcons name="delete" color={CC.primary} size={24} />
        </TouchableOpacity> */}

        <TouchableOpacity
          onPress={() => {
            // console.log('clicked');
            if (fsize != 28) {
              setfsize(fsize + 2);
            }
          }}>
          <FontAwesome name="plus" color={CC.primary} size={24} />
        </TouchableOpacity>
      </View>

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
            Enter the password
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
            selectionColor={CC.primary}
            activeUnderlineColor={CC.primary}
          />

          <TouchableOpacity
            onPress={() => {
              if (pass == 'jesusislord') {
                if (!loading) {
                  deletesong();
                }
              } else {
                ToastAndroid.show('Incorrect Password', ToastAndroid.SHORT);
              }
            }}
            style={{
              backgroundColor: CC.primary,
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
                  size={19}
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

export default Notes;
