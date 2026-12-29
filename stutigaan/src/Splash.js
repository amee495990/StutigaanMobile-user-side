import React, { useContext, useEffect, useMemo, useRef, useState } from 'react';
import { View, Dimensions, StatusBar, StyleSheet, Animated } from 'react-native';
import TrackPlayer, { Capability, State } from 'react-native-track-player';
import TrackStatusAPI from '../TrackStatusAPI';
import LinearGradient from 'react-native-linear-gradient';
import { fonts } from './font';
import SplashSvg from '../assets/splash.svg';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { CommonActions } from '@react-navigation/native';

const Splash = ({ navigation }) => {
  const { width, height } = Dimensions.get('window');
  const circle = useMemo(() => width * 1.55, [width]);
  const { setis_Player_ready } = useContext(TrackStatusAPI);
  
  const [hasNavigated, setHasNavigated] = useState(false); 
  const isMounted = useRef(true);

  const getLogin = async () => {
    if (!isMounted.current) return;

    const loginStatus = await AsyncStorage.getItem('Login');
    setHasNavigated(true);

    setTimeout(() => {
      if (!isMounted.current) return; 

      if (loginStatus === 'true') {
        navigation.dispatch(CommonActions.reset({
          index: 0,
          routes: [{ name: 'Home' }]
        }));
      } else {
        navigation.dispatch(CommonActions.reset({
          index: 0,
          routes: [{ name: 'OnBoarding' }]
        }));
      }
    }, 1500);
  };

  const scaleAnim = useRef(new Animated.Value(0)).current; 

  const textColor = scaleAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['white', '#02A76F'],
  });

  const initialize_trackPlayer = async () => {
    try {
      await TrackPlayer.setupPlayer();
      await TrackPlayer.updateOptions({
        capabilities: [Capability.Play, Capability.Pause, Capability.Stop],
        stopWithApp: true,
      });
      let status = await TrackPlayer.getPlaybackState();
      if (status === State.Playing) {
        setTimeout(() => {
          if (isMounted.current) {
            setis_Player_ready(true);
          }
        }, 1500);
      }
    } catch (error) {
      console.error('Error setting up TrackPlayer', error);
    }
  };

  useEffect(() => {
    isMounted.current = true;

    initialize_trackPlayer();

    Animated.timing(scaleAnim, {
      toValue: 1,
      duration: 1500,
      useNativeDriver: false,
    }).start(() => {
      getLogin(); 
    });
    return () => {
      isMounted.current = false;
    };
  }, []);

  const backgroundColor = '#253238';

  return (
    <View style={styles.container}>
      <StatusBar backgroundColor={backgroundColor} />
      <LinearGradient
        colors={['#253238', '#171B1D']}
        start={{ x: 1, y: 0.2 }}
        end={{ x: 1, y: 0.9 }}
        style={styles.gradient}>
        <Animated.View
          style={[
            styles.circle,
            {
              width: scaleAnim.interpolate({
                inputRange: [0, 1],
                outputRange: [circle / 2, width * 2],
              }),
              height: scaleAnim.interpolate({
                inputRange: [0, 1],
                outputRange: [circle / 2, height * 2],
              }),
              borderRadius: scaleAnim.interpolate({
                inputRange: [0, 1],
                outputRange: [circle / 4, width],
              }),
            },
          ]}>
          <SplashSvg width={width} height={200} />
        </Animated.View>

        <Animated.Text
          style={{
            ...fonts.t_r,
            fontSize: 40,
            color: textColor,
            position: 'absolute',
            top: '75%', 
            left: '50%', 
            transform: [{ translateX: -50 }, { translateY: -50 }],
          }}>
          स्तुतिगान
        </Animated.Text>
      </LinearGradient>
    </View>
  );
};

export default Splash;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  gradient: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  circle: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#ffffff',
    marginBottom: '5%',
  },
});
