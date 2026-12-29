import React, {useEffect, useState} from 'react';
import {
  FlatList,
  View,
  Text,
  TouchableOpacity,
  ToastAndroid,
  AsyncStorage,
  Linking,
} from 'react-native';
import {ActivityIndicator, Searchbar, TextInput} from 'react-native-paper';
import {API_URL} from './API_URL';
import {useNavigation, useTheme} from '@react-navigation/native';
import {fonts} from './font';
import Feather from 'react-native-vector-icons/Feather';
// import CC from './CC';
import {Modal} from 'react-native-paper';
import {login} from './auth';

const song_index2 = ({navigation, route}) => {
  const CC = useTheme().colors;
  const [data, setdata] = useState([]);
  const [search, setsearch] = useState('');
  const [visible, setvisible] = useState(false);
  const [store, setstore] = useState([]);
  const [isLogin, setIsLogin] = useState(false);
  const [mobile, setMobile] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');

  const [user, setUser] = useState(null);

  const [loading, setloading] = useState(false);

  const fetch_notes = user_id => {
    setloading(true);
    let data = new FormData();
    data.append('notes', '1');

    fetch(API_URL + 'fetch_note.php', {
      method: 'POST',
      body: data,
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    })
      .then(response => response.json())
      .then(responseJson => {
        console.log(responseJson);
        setstore(responseJson?.notes);
        setdata(responseJson?.notes);

        AsyncStorage.setItem('new_notes', JSON.stringify(responseJson?.notes));
        setloading(false);
      })
      .catch(error => {
        ToastAndroid.show(error.toString(), ToastAndroid.SHORT);
        setloading(false);
      });
  };

  // const submit = () => {
  //   let data = new FormData();
  //   if (mobile.length < 9) {
  //     ToastAndroid.show('Enter Valid mobile number', ToastAndroid.SHORT);
  //     return;
  //   }
  //   if (password.trim() == '') {
  //     ToastAndroid.show('Enter the password', ToastAndroid.SHORT);
  //     return;
  //   }
  //   data.append('mobile', mobile);
  //   data.append('password', password);

  //   if (isLogin) {
  //     data.append('login', '1');
  //   } else {
  //     data.append('login', '0');

  //     if (email.trim() == '' || name.trim() == '') {
  //       ToastAndroid.show('Enter All the details', ToastAndroid.SHORT);
  //       return;
  //     }
  //     data.append('email', email);
  //     data.append('name', name);
  //   }

  //   setloading(true)
  //   console.log(data);
  //   login(data)
  //     .then(val => {
  //       setvisible(false);
  //       fetch_notes(val?.user_id);

  //     })
  //     .catch(e => {
  //       console.log(e);
  //       setloading(false);
  //       ToastAndroid.show(e.toString(), ToastAndroid.SHORT);
  //     });
  // };

  // function check_user(){

  //   AsyncStorage.getItem('user')
  //   .then(val => {
  //     let res = JSON.parse(val);
  //     if (!val) {
  //       setvisible(true);
  //     } else {
  //       console.log('async ',res);
  //       setUser(res);
  //       fetch_notes(res?.user_id);

  //     }
  //   })
  //   .catch(e => {
  //     setvisible(true);
  //   });

  // }

  useEffect(() => {
    fetch_notes();
  }, []);

  const renderItem = ({item, index}) => {
    // let x = '';

    return (
      <TouchableOpacity
        onPress={() => {
          navigation.navigate('Notes', {
            number: index + 1,
            song: item?.song,
            username: '',
            type: 'user',
            title: 'Notes',
            title1: item?.title,
            note: item,
            user: user,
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
          {index + 1}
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
          {item?.title}
        </Text>
      </TouchableOpacity>
    );
  };

  return (
    <View style={{flex: 1}}>
      {/* <View
        style={{
          paddingVertical: 10,
          paddingHorizontal: 20,
          backgroundColor: CC.primary,
        }}>
        <Text style={{fontSize: fontSize.size20, color: 'white', ...fonts.t_m}}>
          {route.params.title}
        </Text>
      </View> */}
      <TextInput
        placeholder="Search the notes"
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
              if (store[i].title.includes(value)) {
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
      {/* 
      <Modal visible={visible} onDismiss={setvisible}>
        <View
          style={{
            width: '80%',
            backgroundColor: 'white',
            alignSelf: 'center',
            padding: 20,
            borderRadius: 15,
          }}>
          <View style={{flexDirection: 'row', justifyContent: 'space-around'}}>
            <TouchableOpacity
              onPress={() => {
                setIsLogin(true);
              }}
              style={{
                borderRadius: 5,
                padding: 10,
                borderColor: isLogin ? CC.primary : 'transparent',
                borderWidth: 2,
                width: '40%',
                alignItems: 'center',
              }}>
              <Text style={{color: 'black', fontSize:fontSize.size16, ...fonts.t_m}}>
                Login
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => {
                setIsLogin(false);
              }}
              style={{
                borderRadius: 5,
                padding: 10,
                borderColor: !isLogin ? CC.primary : 'transparent',
                borderWidth: 2,
                width: '40%',
                alignItems: 'center',
              }}>
              <Text style={{color: 'black', fontSize:fontSize.size16, ...fonts.t_m}}>
                Register
              </Text>
            </TouchableOpacity>
          </View>
          {!isLogin && (
            <>
              <TextInput
                placeholder="Name"
                style={{
                  padding: 0,
                  backgroundColor: 'white',
                  margin: 0,
                  marginTop: 10,
                  height: 40,
                }}
                selectionColor={CC.primary}
                onChangeText={setName}
                activeUnderlineColor={CC.primary}
              />
              <TextInput
                placeholder="Email"
                onChangeText={setEmail}
                style={{
                  padding: 0,
                  backgroundColor: 'white',
                  margin: 0,
                  marginTop: 10,
                  height: 40,
                }}
                selectionColor={CC.primary}
                activeUnderlineColor={CC.primary}
              />
            </>
          )}
          <TextInput
            placeholder={isLogin ? 'Mobile / Email' : 'Mobile'}
            onChangeText={setMobile}
            keyboardType='number-pad'
            style={{
              padding: 0,
              backgroundColor: 'white',
              margin: 0,
              marginTop: 10,
              height: 40,
            }}
            selectionColor={CC.primary}
            activeUnderlineColor={CC.primary}
          />
          <TextInput
            placeholder="Password"
            onChangeText={setPassword}
            style={{
              padding: 0,
              backgroundColor: 'white',
              margin: 0,
              marginTop: 10,
              height: 40,
            }}
            selectionColor={CC.primary}
            activeUnderlineColor={CC.primary}
          />

          <TouchableOpacity
            onPress={() => Linking.openURL('mailto:mohitkumar7925@gmail.com')}
            style={{margin: 5, alignSelf: 'center'}}>
            <Text style={{fontSize: 13, color: '#333', ...fonts.t_m}}>
              Forgot Password ?
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => {
              // submit();
            }}
            style={{
              backgroundColor: CC.primary,
              padding: 10,
              marginTop: 20,
              borderRadius: 5,
              alignItems: 'center',
              justifyContent: 'center',
            }}>
            <Text style={{color: 'white', fontWeight: '500', ...fonts.t_m}}>
              {loading ? (
                <ActivityIndicator
                  color="white"
                  size={20}
                  animating={loading}
                />
              ) : isLogin ? (
                'Login'
              ) : (
                'Register'
              )}
            </Text>
          </TouchableOpacity>
        </View>
      </Modal> */}
    </View>
  );
};

export default song_index2;
