import {useTheme} from '@react-navigation/native';
import React, {useEffect, useState} from 'react';
import {
  AsyncStorage,
  Dimensions,
  Linking,
  ScrollView,
  Text,
  ToastAndroid,
  TouchableOpacity,
  View,
} from 'react-native';
import {TextInput, ActivityIndicator, Modal} from 'react-native-paper';
import {API_URL} from './API_URL';
import {login} from './auth';
import {fonts} from './font';
// import API_URL from './API_URL';
// import CC from './CC';

const AddNotes = ({navigation, route}) => {
  const CC = useTheme().colors;

  const [song, setsong] = useState('');
  const [name, setname] = useState('');
  const [pass, setpass] = useState('');

  const [visible, setvisible] = useState(false);

  const [isLogin, setIsLogin] = useState(false);
  const [mobile, setMobile] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const [user, setUser] = useState({});
  const [loading, setloading] = useState(false);

  const uploadsong = () => {
    setloading(true);
    let data = new FormData();
    data.append('note', song);
    data.append('title', name);

    fetch(API_URL + 'add_note.php', {
      method: 'POST',
      body: data,
      // headers: {
      //   'Content-Type': 'multipart/form-data',
      // },
    })
      .then(response => response.json())
      .then(responseJson => {
        setloading(false);
        console.log(responseJson);

        if (responseJson.success == true) {
          ToastAndroid.show(
            'Your notes has been successfully saved',
            ToastAndroid.SHORT,
          );
          navigation.reset({
            index: 0,
            routes: [
              {
                name: 'Home',
              },
            ],
          });
        } else {
          ToastAndroid.show('Something went wrong !', ToastAndroid.SHORT);
        }
      })
      .catch(error => {
        setloading(false);
        console.log(error);
      });
  };

  return (
    <ScrollView style={{flex: 1}} contentContainerStyle={{flex: 1}}>
      <View style={{flex: 1}}>
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            // flex: 1,
          }}>
          <TextInput
            placeholder="Enter the title"
            value={name}
            theme={{colors: CC, fonts: {regular: {...fonts.t_m}}}}
            style={{
              backgroundColor: 'white',
              padding: 0,
              margin: 0,
              height: 50,
              width: '100%',
              ...fonts.t_m,
              // flex:1
            }}
            selectionColor={CC.primary}
            activeUnderlineColor={CC.primary}
            onChangeText={value => setname(value)}
          />
        </View>
        <View>
          <TextInput
            theme={{colors: CC, fonts: {regular: {...fonts.t_m}}}}
            placeholder="Enter the notes "
            style={{
              backgroundColor: 'white',
              padding: 0,
              marginTop: 10,
              paddingBottom: 80,
              textAlign: 'center',
            }}
            numberOfLines={200}
            multiline
            selectionColor={CC.primary}
            activeUnderlineColor={CC.primary}
            onChangeText={value => setsong(value)}
          />
        </View>
        <TouchableOpacity
          onPress={() => {
            if (!loading) {
              if (song != '' && name != '') {
                setvisible(true);
              } else {
                // setloading(false)
                ToastAndroid.show(
                  'Please enter the details ',
                  ToastAndroid.SHORT,
                );
              }
            }
          }}
          style={{
            backgroundColor: CC.primary,
            padding: 10,
            borderRadius: 5,
            alignItems: 'center',
            justifyContent: 'center',
            width: '95%',
            position: 'absolute',
            bottom: 0,
            alignSelf: 'center',
            margin: 10,
          }}>
          {loading ? (
            <ActivityIndicator size={24} color={'white'} animating={loading} />
          ) : (
            <Text style={{color: 'white', fontWeight: '500', ...fonts.t_m}}>
              Submit
            </Text>
          )}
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
                uploadsong();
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
    </ScrollView>
  );
};

export default AddNotes;
