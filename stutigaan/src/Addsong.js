import { useTheme } from '@react-navigation/native';
import React, {useState} from 'react';
import {
  Dimensions,
  ScrollView,
  Text,
  ToastAndroid,
  TouchableOpacity,
  View,
} from 'react-native';
import {TextInput, ActivityIndicator} from 'react-native-paper';
import { API_URL } from './API_URL';
import { fonts } from './font';
// import API_URL from './API_URL';
// import CC from './CC';

const Addsong = ({navigation, route}) => {

  const CC = useTheme().colors;

  const [song, setsong] = useState('');
  const [name, setname] = useState('');
  const [loading, setloading] = useState(false);

  const uploadsong = () => {
    if (song != '' && name != '') {
      setloading(true);
      let data = new FormData();
      data.append('user', name);
      data.append('song', song);

      fetch(API_URL + 'newsong.php', {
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

          if (responseJson.success == 'true') {
            ToastAndroid.show(
              'Your song has been successfully saved',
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
            ToastAndroid.show('This song already exist !', ToastAndroid.SHORT);
          }
        })
        .catch(error => {
          setloading(false);
          console.log(error);
        });
    } else {
      // setloading(false)
      ToastAndroid.show('Please enter the details ', ToastAndroid.SHORT);
    }
  };

  return (
    <ScrollView style={{flex: 10}}>
      <View style={{padding: 15, flex: 10}}>
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            flex: 1,
          }}>
          <TextInput
            placeholder="Enter your name"
            
          theme={{colors:CC, fonts: {regular:{...fonts.t_m}}}}
            style={{
              backgroundColor: 'white',
              padding: 0,
              margin: 0,
              height: 50,
              width: '75%',
              ...fonts.t_m
              // flex:1
            }}
            selectionColor={CC.primary}
            activeUnderlineColor={CC.primary}
            onChangeText={value => setname(value)}
          />
          <TouchableOpacity
            onPress={() => loading ? null :  uploadsong()}
            style={{
              backgroundColor: CC.primary,
              padding: 10,
              borderRadius: 5,
              alignItems: 'center',
              justifyContent: 'center',
              width: '22%',
            }}>
            {loading ? (
              <ActivityIndicator
                size={16}
                color={'white'}
                animating={loading}
              />
            ) : (
              <Text style={{color: 'white', fontWeight: '500', ...fonts.t_m}}>Submit</Text>
            )}
          </TouchableOpacity>
        </View>
        <View style={{flex: 9}}>
          <TextInput
          theme={{colors:CC, fonts: {regular:{...fonts.t_m}}}}
            placeholder="Enter the song "
            style={{
              backgroundColor: 'white',
              padding: 0,
              marginTop: 10,

              textAlign: 'center',
            }}
            numberOfLines={200}
            multiline
            selectionColor={CC.primary}
            activeUnderlineColor={CC.primary}
            onChangeText={value => setsong(value)}
          />
        </View>
      </View>
    </ScrollView>
  );
};

export default Addsong;
