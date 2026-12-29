import React, {useEffect, useState} from 'react';
import {
  FlatList,
  View,
  Text,
  TouchableOpacity,
  ToastAndroid,
  AsyncStorage,
} from 'react-native';
import {ActivityIndicator, Searchbar, TextInput} from 'react-native-paper';
import {API_URL} from './API_URL';
import {useTheme} from '@react-navigation/native';
import {fonts} from './font';
import Feather from 'react-native-vector-icons/Feather';
import fontSize from './constant/fontSize';
// import CC from './CC';

const song_index1 = ({navigation, route}) => {
  const CC = useTheme().colors;
  const [data, setdata] = useState([]);
  const [search, setsearch] = useState('');

  const [store, setstore] = useState([]);

  const [loading, setloading] = useState(false);

  const fetch_song = () => {
    setloading(true);
    let data = new FormData();
    data.append('fetch', 'fetch');
    //   data.append('song', song);
    console.log(data);
    fetch(API_URL + 'fetchsongs.php', {
      method: 'POST',
      body: data,
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    })
      .then(response => response.json())
      .then(responseJson => {
        // console.log(responseJson.list[0]);
        // console.log(responseJson.list.length);
        setstore(responseJson.list);
        setdata(responseJson.list);
        AsyncStorage.setItem('new_songs', JSON.stringify(responseJson.list));
        setloading(false);
      })
      .catch(error => {
        ToastAndroid.show(error.toString(), ToastAndroid.SHORT);
        setloading(false);
      });
  };

  useEffect(() => {
    fetch_song();
  }, []);

  const renderItem = ({item, index}) => {
    // let x = '';

    return (
      <TouchableOpacity
        onPress={() => {
          navigation.navigate('Song', {
            number: item?.number,
            song: item?.song,
            username: item?.username,
            type: 'user',
            title: route.params.title,
          });
        }}
        style={{
          flexDirection: 'row',
          padding: 5,
          borderBottomWidth: 1,
          borderBottomColor: '#ddd',
        }}>
        <Text
          style={{
            width: '10%',
            ...fonts.t_m,
            paddingLeft: 5,
            color: CC.text,
            textAlign: 'center',
          }}>
          {item?.number}
        </Text>
        <Text
          style={{
            width: '90%',
            paddingHorizontal: 5,
            ...fonts.t_m,
            color: CC.text,
          }}
          ellipsizeMode="tail"
          numberOfLines={1}>
          {item?.song.split('\n')[0]}
        </Text>
      </TouchableOpacity>
    );
  };

  return (
    <View style={{flex: 1}}>
      <View
        style={{
          paddingVertical: 10,
          paddingHorizontal: 20,
          backgroundColor: CC.primary,
        }}>
        <Text style={{fontSize: fontSize.size20, color: 'white', ...fonts.t_m}}>
          {route.params.title}
        </Text>
      </View>
      <TextInput
        placeholder="Search the song"
        // label={'Search'}
        value={search}
        underlineColor="#ddd"
        theme={{colors: CC, fonts: {regular: {...fonts.t_m}}}}
        style={{
          backgroundColor: CC.back1,
          elevation: 0,
          // marginBottom:5,
          paddingHorizontal: 20,
          height: 45,
          ...fonts.t_m,
          fontSize: fontSize.size16,
          // borderBottomWidth: 1,
          // borderBottomColor: '#eee',
        }}
        onChangeText={value => {
          if (value == '') {
            setdata(store);
            setsearch('');
          } else {
            setsearch(value);
            let temp = [];
            for (let i = 0; i < store.length; i++) {
              if (store[i].song.includes(value)) {
                temp.push(store[i]);
              }
            }
            setdata(temp);
          }
        }}
      />

      {loading ? (
        <View
          style={{
            height: '90%',
            alignItems: 'center',
            justifyContent: 'center',
          }}>
          <ActivityIndicator color={CC.primary} size={'large'} />
        </View>
      ) : (
        <FlatList
          data={data}
          renderItem={renderItem}
          keyExtractor={(item, index) => item?.number}
        />
      )}
    </View>
  );
};

export default song_index1;
