// import 'react-native-gesture-handler';
// import React, {useEffect, useState} from 'react';
// import {
//   CardStyleInterpolators,
//   createStackNavigator,
// } from '@react-navigation/stack';
// import {Alert, useColorScheme, Text} from 'react-native';

// import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
// import song_index from './src/song_index';
// import {
//   DefaultTheme,
//   NavigationContainer,
//   useTheme,
// } from '@react-navigation/native';
// import {createDrawerNavigator} from '@react-navigation/drawer';
// // import drawer from './src/drawer';
// import Drawer_Profile from './src/drawer';
// import song from './src/song';
// import Addsong from './src/Addsong';
// import Aboutus from './src/Aboutus';
// import Contact from './src/Contact';
// import song_index1 from './src/song_index1';
// import Splash from './src/Splash';
// import TrackStatusAPI from './TrackStatusAPI';
// import TrackPlayer from 'react-native-track-player';
// import {Music} from './src/Music';
// // import CC from './src/CC';
// import messaging from '@react-native-firebase/messaging';
// import {fonts} from './src/font';
// import {MyDarkTheme, MyLightTheme, Themes} from './src/My_Theme';
// import Theme_Context from './src/Theme_Context';
// import song_index2 from './src/song_index2';
// import AddNotes from './src/AddNotes';
// import Notes from './src/Notes';
// import Home from './src/home';
// import NotesList from './src/notes_list';
// import Podcast from './src/Podcast';
// import PodcastList from './src/podcast_list';
// import {Provider} from 'react-native-paper';
// import AsyncStorage from '@react-native-async-storage/async-storage';
// import themeColor from './src/constant/theme';

// const App = () => {
//   // const CC = useTheme().colors;

//   const [is_Player_ready, setis_Player_ready] = useState(false);
//   const [currentTheme, setCurrentTheme] = useState('#02A76F');
//   const isPlayer = {is_Player_ready: is_Player_ready, setis_Player_ready};

//   // const colorScheme = useColorScheme();
//   // const [isDark, setisDark] = useState(colorScheme === 'dark' ? true : false);
//   // const theme = isDark ? MyDarkTheme : MyLightTheme;

//   // const [theme_selector, set_theme] = useState(0);
//   // const theme = Themes[theme_selector];
//   // const toggleTheme = async () => {
//   //   let i = theme_selector < 4 ? theme_selector + 1 : 0;
//   //   console.log(i);
//   //   set_theme(i);
//   //   await AsyncStorage.setItem('theme', i.toString());
//   // };

//   // useEffect(()=>{
//   //   toggleTheme();
//   // },[])

//   // const themeSetting = {
//   //   toggleTheme,
//   // };

//   // const initial_theme = async () => {
//   //   let res = await AsyncStorage.getItem('theme');
//   //   if (res) {
//   //     set_theme(parseInt(res));
//   //   } else {
//   //     await AsyncStorage.setItem('theme', '0');
//   //   }
//   // };

//   // useEffect(() => {
//   //   const unsubscribe = messaging().onMessage(async remoteMessage => {
//   //     Alert.alert(
//   //       remoteMessage.notification.title,
//   //       remoteMessage.notification.body,
//   //     );
//   //     console.log(remoteMessage);
//   //   });

//   //   return unsubscribe;
//   // }, []);

//   const Stack = createStackNavigator();
//   const Drawer = createDrawerNavigator();

//   const setTheme = async () => {
//     try {
//       const randomTheme = Math.floor(Math.random() * themeColor.length);
//       const theme = themeColor[randomTheme];
//       setCurrentTheme(theme);
//       await AsyncStorage.setItem('Theme', theme);
//     } catch (error) {
//       console.log('Error setting theme:', error);
//     }
//   };
//   // Function to get the stored theme from AsyncStorage
//   const getTheme = async () => {
//     try {
//       const theme = await AsyncStorage.getItem('Theme');
//       setCurrentTheme(theme || '#02A76F'); // Return default if no theme is stored
//     } catch (error) {
//       console.log('Error getting theme:', error);
//       setCurrentTheme('#02A76F'); // Return default if an error occurs
//     }
//   };

//   useEffect(() => {
//     getTheme();
//   }, []);

//   // const MyDrawer = () => {
//   //   return (
//   //     <Drawer.Navigator
//   //       drawerContent={props => <Drawer_Profile {...props} />}
//   //       initialRouteName="Stack">
//   //       <Drawer.Screen
//   //         name="Stack"
//   //         component={Home}
//   //         options={{
//   //           headerShown: false,
//   //         }}
//   //       />
//   //     </Drawer.Navigator>
//   //   );
//   // };

//   const MyStack = () => {
//     return (
//       <Stack.Navigator
//         initialRouteName="Splash"
//   screenOptions={{
//     cardStyleInterpolator: CardStyleInterpolators.forHorizontalIOS,
//   }}
// >
//         <Stack.Screen
//           name="List"
//           component={song_index}
//           options={{headerShown: false}}
//         />
//         {/* <Stack.Screen
//           name="List1"
//           component={song_index1}
//           options={{headerShown: false}}
//         />
//         <Stack.Screen
//           name="List2"
//           component={song_index2}
//           // options={{headerShown: false}}
//           options={{
//             // headerStyle: {
//             //   backgroundColor: theme.colors.primary,
//             // },
//             headerTitleStyle: {
//               color: 'white',
//               ...fonts.t_m,
//             },
//             headerTintColor: 'white',
//             headerTitle: 'Notes',
//           }}
//         /> */}
//         <Stack.Screen
//           name="Splash"
//           component={Splash}
//           // initialParams={{color: theme.colors.primary}}
//           options={{headerShown: false}}
//         />

//         {/* <Stack.Screen
//           name="Home"
//           component={MyDrawer}
//           options={{headerShown: false}}
//         /> */}

//         <Stack.Screen
//           name="Song"
//           component={song}
//           options={{headerShown: false}}
//         />

//         <Stack.Screen
//           name="NotesList"
//           component={NotesList}
//           options={{headerShown: false}}
//         />

//         <Stack.Screen
//           name="Notes"
//           component={Notes}
//           options={{headerShown: false}}
//         />

//         <Stack.Screen
//           name="Podcast"
//           component={Podcast}
//           options={{headerShown: false}}
//         />
//         <Stack.Screen
//           name="PodcastList"
//           component={PodcastList}
//           options={{headerShown: false}}
//         />

//         <Stack.Screen
//           name="Aboutus"
//           component={Aboutus}
//           options={{headerShown: false}}
//         />

//         <Stack.Screen
//           name="Contact"
//           component={Contact}
//           options={{
//             headerTintColor: 'white',
//             // headerStyle: {backgroundColor: theme.colors.primary},
//           }}
//         />

//         {/* <Stack.Screen
//           name="Addsong"
//           component={Addsong}
//           options={{
//             // headerStyle: {
//             //   backgroundColor: theme.colors.primary,
//             // },
//             headerTitleStyle: {
//               color: 'white',
//               ...fonts.t_m,
//             },
//             headerTintColor: 'white',
//             headerTitle: 'Add Song',
//           }}
//         /> */}

//         {/* <Stack.Screen
//           name="AddNotes"
//           component={AddNotes}
//           options={{
//             // headerStyle: {
//             //   backgroundColor: theme.colors.primary,
//             // },
//             headerTitleStyle: {
//               color: 'white',
//               ...fonts.t_m,
//             },
//             headerTintColor: 'white',
//             headerTitle: 'Add Notes',
//           }}
//         /> */}
//       </Stack.Navigator>
//     );
//   };
//   return (
//     <Theme_Context.Provider value={{currentTheme, setCurrentTheme, setTheme}}>
//       <TrackStatusAPI.Provider value={isPlayer}>
//         <Provider>
//           <NavigationContainer
//           // theme={theme}
//           >
//             <MyStack />
//             {is_Player_ready && <Music />}
//           </NavigationContainer>
//         </Provider>
//       </TrackStatusAPI.Provider>
//     </Theme_Context.Provider>
//   );
// };

// export default App;

import 'react-native-gesture-handler';
import React, {useEffect, useRef, useState} from 'react';
import {
  CardStyleInterpolators,
  createStackNavigator,
} from '@react-navigation/stack';
import {NavigationContainer} from '@react-navigation/native';
import song from './src/song';
import Splash from './src/Splash';
import TrackStatusAPI from './TrackStatusAPI';
import TrackPlayer from 'react-native-track-player';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Notes from './src/Notes';
import NotesList from './src/notes_list';
import PodcastList from './src/podcast_list';
import Contact from './src/Contact';
import Aboutus from './src/Aboutus';
import {Provider} from 'react-native-paper';
import Home from './src/home';
import Menu_Context from './src/Menu_Context';
import List from './src/list';
import OnBoarding from './src/onBoarding';
import ContentLibrary from './src/contentLibrary';
import MediaPlayer from './src/component/bottomSheet/mediaPlayer';
import {GestureHandlerRootView} from 'react-native-gesture-handler';
import allsongs from './src/data';
import messaging from '@react-native-firebase/messaging';
import {PermissionsAndroid} from 'react-native';

const App = () => {
  const menuRef = useRef();
  const [is_Player_ready, setis_Player_ready] = useState(false);
  const defaultTheme = {primary: '#7FD8B8', secondary: '#D3EFDB'};
  const [currentTheme, setCurrentTheme] = useState(defaultTheme);
  const [currentLanguage, setCurrentLanguage] = useState('en');
  const [currentMenu, setCurrentMenu] = useState('');
  const mediaPlayerRef = useRef();
  const isPlayer = {is_Player_ready, setis_Player_ready};
  const [songData, setSongData] = useState({
    data: allsongs.hindiSongs,
    value: 1,
    title: 'Hindi Songs',
  });

  const requestUserPermission = async () => {
    const authStatus = await messaging().hasPermission();
    const a = await messaging().getToken();
    console.log(a);
    const enabled =
      authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
      authStatus === messaging.AuthorizationStatus.PROVISIONAL;
    if (enabled) {
      console.log('Authorization status:', authStatus);
    } else {
      await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS,
      );
    }
  };

  useEffect(() => {
    requestUserPermission();
  }, []);

  const setLanguage = async language => {
    try {
      setCurrentLanguage(language);
      await AsyncStorage.setItem('Language', language);
    } catch (error) {
      console.log('Error setting language:', error);
    }
  };

  const getLanguage = async () => {
    try {
      const storedLangauge = await AsyncStorage.getItem('Language');
      setCurrentLanguage(storedLangauge || 'en');
    } catch (error) {
      console.log('Error getting theme:', error);
      setCurrentLanguage('en');
    }
  };
  const setTheme = async theme => {
    try {
      setCurrentTheme(theme);
      await AsyncStorage.setItem('Theme', JSON.stringify(theme));
    } catch (error) {
      console.log('Error setting theme:', error);
    }
  };
  const getTheme = async () => {
    try {
      const storedTheme = await AsyncStorage.getItem('Theme');
      setCurrentTheme(JSON.parse(storedTheme) || defaultTheme);
    } catch (error) {
      console.log('Error getting theme:', error);
      setCurrentTheme(defaultTheme);
    }
  };
  useEffect(() => {
    getTheme();
    getLanguage();
  }, []);

  const Stack = createStackNavigator();

  const MyStack = () => (
    <Stack.Navigator
      screenOptions={{
        cardStyleInterpolator: CardStyleInterpolators.forHorizontalIOS,
        headerShown: false,
      }}>
      <Stack.Screen name="Splash" component={Splash} />
      <Stack.Screen name="OnBoarding" component={OnBoarding} />
      <Stack.Screen name="Home" component={Home} />
      <Stack.Screen name="List" component={List} />
      <Stack.Screen name="Song" component={song} />
      <Stack.Screen name="NotesList" component={NotesList} />
      <Stack.Screen name="Notes" component={Notes} />
      <Stack.Screen name="ContentLibrary" component={ContentLibrary} />
      <Stack.Screen name="PodcastList" component={PodcastList} />
      <Stack.Screen name="Contact" component={Contact} />
      <Stack.Screen name="Aboutus" component={Aboutus} />
    </Stack.Navigator>
  );

  return (
    <Menu_Context.Provider
      value={{
        menuRef,
        currentMenu,
        setCurrentMenu,
        currentTheme,
        currentLanguage,
        setTheme,
        setLanguage,
        mediaPlayerRef,
        setSongData,
        songData,
      }}>
      <TrackStatusAPI.Provider value={isPlayer}>
        <GestureHandlerRootView style={{flex: 1}}>
          <Provider>
            <NavigationContainer>
              <MyStack />
              {is_Player_ready && <TrackPlayer />}
              <MediaPlayer ref={mediaPlayerRef} />
            </NavigationContainer>
          </Provider>
        </GestureHandlerRootView>
      </TrackStatusAPI.Provider>
    </Menu_Context.Provider>
  );
};

export default App;
