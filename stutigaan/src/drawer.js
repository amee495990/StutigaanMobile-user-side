import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  Share,
  Dimensions,
  ImageBackground,
  Linking,
  AsyncStorage,
  TextInput,
  ToastAndroid,
} from 'react-native';
import Images from './Images';
import Ionicons from 'react-native-vector-icons/Ionicons';
import LinearGradient from 'react-native-linear-gradient';
import {useIsFocused, useTheme} from '@react-navigation/native';
import {fonts} from './font';
import {Modal} from 'react-native-paper';
import fontSize from './constant/fontSize';
// import CC from './CC';

const Drawer_Profile = ({navigation, ...props}) => {
  const CC = useTheme().colors;
  const [isLogin, setIsLogin] = useState(false);

  const focus = useIsFocused();

  useEffect(() => {
    AsyncStorage.getItem('admin')
      .then(val => {
        if (val == '1') {
          setIsLogin(true);
        }
      })
      .catch(e => {
        console.log(e.toString());
      });
  }, [focus]);

  // const logout = () =>{
  //   AsyncStorage.clear()
  //   .then(val=>{
  //     console.log('done');
  //     setIsLogin(false)
  //   })
  //   .catch(e=>{
  //     console.log(e);
  //   })
  // }

  return (
    <View style={{flex: 1, backgroundColor: '#fff'}}>
      <View
        style={{
          height: 30,
          backgroundColor: CC.primary,
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          // borderBottomRightRadius:15,
          // borderBottomLeftRadius:15,
        }}
      />

      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-around',
          paddingTop: 15,
          // borderTopLeftRadius:30,
          // borderTopWidth:5,
          backgroundColor: CC.primary,
          // borderBottomRightRadius:15,
          // borderBottomLeftRadius:15,
          // backgroundColor:CC.primary
        }}>
        <Text
          style={{
            flex: 1,
            fontSize: fontSize.size24,
            fontWeight: '600',
            color: '#fff',
            // letterSpacing: 1,
            textAlign: 'center',
            ...fonts.t_m,
          }}>
          स्तुतिगान
        </Text>
        <Image
          source={Images.book1}
          style={{flex: 1, height: 120}}
          resizeMode="contain"
        />
      </View>
      {/* share contact report about */}

      <LinearGradient
        // colors={[CC.primary, CC.accent]}
        colors={['#f82363', '#f82363']}
        style={{
          // backgroundColor: CC.primary,
          // backgroundColor:"red",
          height: '100%',
          // borderTopLeftRadius: 20,
          // borderTopRightRadius: 15,
        }}>
        <View
          style={{
            marginHorizontal: 5,
            flexDirection: 'row',
            justifyContent: 'center',
            alignItems: 'center',
            marginTop: 50,
          }}>
          <View
            style={{
              borderRadius: 30,
              padding: 5,
              alignItems: 'center',
              justifyContent: 'center',
              // backgroundColor: CC.primary,
            }}>
            {/* <Ionicons name="add-outline" color={CC.text} size={24} /> */}
          </View>
          <TouchableOpacity
            onPress={() => navigation.navigate('Addsong')}
            style={{
              backgroundColor: '#fff',
              borderRadius: 10,
              borderWidth: 1,
              borderColor: CC.primary,
              width: '80%',
              padding: 10,
              marginHorizontal: 5,
              elevation: 5,
            }}>
            <Text
              style={{
                color: '#000',
                letterSpacing: 1,
                fontWeight: '600',
                fontSize: fontSize.size14,
                marginHorizontal: 10,
                ...fonts.t_m,
              }}>
              Add Song
            </Text>
          </TouchableOpacity>
        </View>

        {isLogin && (
          <View
            style={{
              marginHorizontal: 5,
              flexDirection: 'row',
              justifyContent: 'center',
              alignItems: 'center',
              marginTop: 10,
            }}>
            <View
              style={{
                borderRadius: 30,
                padding: 5,
                alignItems: 'center',
                justifyContent: 'center',
                // backgroundColor: CC.primary,
              }}>
              {/* <Ionicons name="add-outline" color={CC.text} size={24} /> */}
            </View>

            <TouchableOpacity
              onPress={() => navigation.navigate('AddNotes')}
              style={{
                backgroundColor: '#fff',
                borderRadius: 10,
                borderWidth: 1,
                borderColor: CC.primary,
                width: '80%',
                padding: 10,
                marginHorizontal: 5,
                elevation: 5,
              }}>
              <Text
                style={{
                  color: '#000',
                  letterSpacing: 1,
                  fontWeight: '600',
                  fontSize: fontSize.size14,
                  marginHorizontal: 10,
                  ...fonts.t_m,
                }}>
                Add Notes
              </Text>
            </TouchableOpacity>
          </View>
        )}

        <View
          style={{
            marginHorizontal: 5,
            flexDirection: 'row',
            justifyContent: 'center',
            alignItems: 'center',
            marginTop: 10,
          }}>
          <View
            style={{
              borderRadius: 30,
              padding: 5,
              alignItems: 'center',
              justifyContent: 'center',
              // backgroundColor: CC.primary,
            }}>
            {/* <Ionicons name="share-social-outline" color={CC.primary} size={22} /> */}
          </View>
          <TouchableOpacity
            onPress={() => {
              // Linking.openURL(
              //   'https://play.google.com/store/apps/details?id=com.lyricsapp.stutigaan',
              //   )

              let shareOptions = {
                title: 'Stutigaan App',
                message:
                  'Stutigaan Christian Song book app with audio https://play.google.com/store/apps/details?id=com.lyricsapp.stutigaan', // Note that according to the documentation at least one of "message" or "url" fields is required
                url: 'https://play.google.com/store/apps/details?id=com.lyricsapp.stutigaan',
                subject: 'play store link',
              };
              Share.share(shareOptions);
            }}
            style={{
              backgroundColor: '#fff',
              borderRadius: 10,
              borderWidth: 1,
              borderColor: CC.primary,
              width: '80%',
              padding: 10,
              marginHorizontal: 5,
              elevation: 5,
            }}>
            <Text
              style={{
                color: '#000',
                letterSpacing: 1,
                fontWeight: '600',
                fontSize: fontSize.size14,
                marginHorizontal: 10,
                ...fonts.t_m,
              }}>
              Share
            </Text>
          </TouchableOpacity>
        </View>

        <View
          style={{
            marginHorizontal: 5,
            flexDirection: 'row',
            justifyContent: 'center',
            alignItems: 'center',
            marginTop: 10,
          }}>
          <View
            style={{
              borderRadius: 30,
              padding: 5,
              alignItems: 'center',
              justifyContent: 'center',
              // backgroundColor: CC.primary,
            }}>
            {/* <Ionicons name="call-outline" color={CC.primary} size={22} /> */}
          </View>
          <TouchableOpacity
            onPress={() => navigation.navigate('Contact')}
            style={{
              backgroundColor: '#fff',
              borderRadius: 10,
              borderWidth: 1,
              borderColor: CC.primary,
              width: '80%',
              padding: 10,
              marginHorizontal: 5,
              elevation: 5,
            }}>
            <Text
              style={{
                color: '#000',
                letterSpacing: 1,
                fontWeight: '600',
                fontSize: fontSize.size14,
                marginHorizontal: 10,
                ...fonts.t_m,
              }}>
              Contact
            </Text>
          </TouchableOpacity>
        </View>

        <View
          style={{
            marginHorizontal: 5,
            flexDirection: 'row',
            justifyContent: 'center',
            alignItems: 'center',
            marginTop: 10,
          }}>
          <View
            style={{
              borderRadius: 30,
              padding: 5,
              alignItems: 'center',
              justifyContent: 'center',
              // backgroundColor: CC.primary,
            }}>
            {/* <Ionicons name="warning-outline" color={CC.primary} size={22} /> */}
          </View>
          <TouchableOpacity
            onPress={() =>
              Linking.openURL(
                'https://chat.whatsapp.com/COU8Z0tyF2t8qNf61AokfV',
              )
            }
            style={{
              backgroundColor: '#fff',
              borderRadius: 10,
              borderWidth: 1,
              borderColor: CC.primary,
              width: '80%',
              padding: 10,
              marginHorizontal: 5,
              elevation: 5,
            }}>
            <Text
              style={{
                color: '#000',
                letterSpacing: 1,
                fontWeight: '600',
                fontSize: fontSize.size14,
                marginHorizontal: 10,
                ...fonts.t_m,
              }}>
              Report Bug
            </Text>
          </TouchableOpacity>
        </View>

        <View
          style={{
            marginHorizontal: 5,
            flexDirection: 'row',
            justifyContent: 'center',
            alignItems: 'center',
            marginTop: 10,
          }}>
          <View
            style={{
              borderRadius: 30,
              padding: 5,
              alignItems: 'center',
              justifyContent: 'center',
              // backgroundColor: CC.primary,
            }}>
            {/* <Ionicons
              name="information-circle-outline"
              color={CC.primary}
              size={22}
            /> */}
          </View>
          <TouchableOpacity
            onLongPress={() => {
              AsyncStorage.setItem('admin', '1')
                .then(val => {
                  setIsLogin(true);
                })
                .catch(e => {});
            }}
            delayLongPress={5000}
            onPress={() => navigation.navigate('Aboutus')}
            style={{
              backgroundColor: '#fff',
              borderRadius: 10,
              borderWidth: 1,
              borderColor: CC.primary,
              width: '80%',
              padding: 10,
              marginHorizontal: 5,
              elevation: 5,
            }}>
            <Text
              style={{
                color: '#000',
                letterSpacing: 1,
                fontWeight: '600',
                fontSize: fontSize.size14,
                marginHorizontal: 10,
                ...fonts.t_m,
              }}>
              About
            </Text>
          </TouchableOpacity>
        </View>
        {/* {
          isLogin &&

          <TouchableOpacity
          onPress={()=>{
            logout();
         }}
          style={{
            alignSelf:"center",
            marginTop:20
          }}
          >
          <Text
            style={{
              color: '#fff',
              letterSpacing: 1,
              fontWeight: '600',
              fontSize: fontSize.size14,
              marginHorizontal: 10,
              ...fonts.t_m,

            }}>
            Logout
          </Text>
        </TouchableOpacity>
          } */}
      </LinearGradient>
      <View
        style={{
          marginHorizontal: 15,
          // flexDirection:'row',
          // backgroundColor: 'blue',
          // top: Dimensions.get('screen').height - 400,
          bottom: 20,
          position: 'absolute',
          flexDirection: 'row',
        }}>
        <Text
          style={{
            color: 'white',
            fontSize: fontSize.size12,
            fontWeight: '500',
            alignSelf: 'flex-end',
            textAlign: 'center',
            ...fonts.t_m,
          }}>
          Christ Church Ministries spreading God's word around the Globe by the
          authority of Heaven.
        </Text>
      </View>
    </View>
  );
};
export default Drawer_Profile;
