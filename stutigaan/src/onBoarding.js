import React, {useContext, useEffect, useState} from 'react';
import {BackHandler, Dimensions, StyleSheet, Text, View} from 'react-native';
import PrimaryTheme from './component/primaryTheme';
import {TouchableOpacity} from 'react-native';
import {fonts} from './font';
import UserCredentialsInput from './component/onBoarding/userCredentialsInput';
import Language from './component/onBoarding/language';
import Theme from './component/onBoarding/theme';
import fontSize from './constant/fontSize';
import {CommonActions} from '@react-navigation/native';
import Theme_Context from './Theme_Context';
import Menu_Context from './Menu_Context';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { postApi } from './utility/ApiHelper';
import Service from './utility/Service';
import { languages } from './constant/language';
import * as themeData from './constant/theme';
import LoginSvg from '../assets/login.svg';

const CurrentPage = ({
  progress,
  username,
  setUsername,
  phonenumber,
  setPhonenumber,
  password,
  setPassword,
  selectedLanguage,
  setSelectedLanguage,
  selectedTheme,
  setSelectedTheme,
}) => {
  if (progress <= 1) {
    return (
      <UserCredentialsInput
        progress={progress}
        username={username}
        setUsername={setUsername}
        phonenumber={phonenumber}
        setPhonenumber={setPhonenumber}
        password={password}
        setPassword={setPassword}
      />
    );
  } else if (progress === 2) {
    return (
      <Language
        selectedLanguage={selectedLanguage}
        setSelectedLanguage={setSelectedLanguage}
      />
    );
  } else if (progress === 3) {
    return (
      <Theme
        selectedTheme={selectedTheme}
        setSelectedTheme={setSelectedTheme}
      />
    );
  }
  return null;
};

const OnBoarding = ({navigation}) => {
  const {width} = Dimensions.get('screen');
  const {setTheme, setLanguage} = useContext(Menu_Context);
  const [progress, setProgress] = useState(0);
  const [username, setUsername] = useState(null);
  const [phonenumber, setPhonenumber] = useState(null);
  const [password, setPassword] = useState(null);
  const [selectedLanguage, setSelectedLanguage] = useState(languages[0].code);
  const [selectedTheme, setSelectedTheme] = useState(themeData.default[0]);

  const theme = [
    {primary: '#FFF2D0', secondary: '#F7D786'},
    {primary: '#ECDCFF', secondary: '#C9ABEF'},
    {primary: '#9BACFF', secondary: '#DFE6FD'},
    {primary: '#FFFFFF', secondary: '#FFFFFF'},
  ];
  const handleUserCreation = async () => {
    try{
      const data = {
        name: username,
        phoneNumber:phonenumber
      }
      const response = await postApi(Service.updateDetails , data)
      if(response.status === 200){
        setProgress(prev => prev + 2);
      }
    }catch(error){
      console.log('Error logging user', error);
    }
  }

  const setLogin = async () => {
    try {
      await AsyncStorage.setItem("userInfo" , JSON.stringify({name:username , phoneNumber:phonenumber}))
      await AsyncStorage.setItem('Login', 'true');
    } catch (error) {
      console.log('Error logging user', error);
    }
  };

  const isButtonDisable = () => {
    if (
      (username &&
        phonenumber &&
        phonenumber.length === 10 &&
        progress === 0) ||
      (password && progress === 1) ||
      (selectedLanguage && progress === 2) ||
      (selectedTheme && progress === 3)
    ) {
      return false;
    }
    return true;
  };
  useEffect(() => {
    const backAction = () => {
      if (progress > 0) {
        if (progress === 2) {
          setProgress(prev => prev - 2);
        } else setProgress(prev => prev - 1);
        return true;
      }
      return false;
    };
    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      backAction,
    );
    return () => backHandler.remove();
  }, [progress]);

  const ProgressIndicator = ({progress}) => (
    <View
      style={[styles.progress, progress === false && styles.progressCompleted]}
    />
  );
  return (
    <PrimaryTheme>
      <View
        style={[
          styles.mainContainer,
          {backgroundColor: theme[progress].primary},
        ]}>
        <View style={styles.progressContainer}>
          <ProgressIndicator progress={progress >= 0 ? true : false} />
          <ProgressIndicator progress={progress >= 2 ? true : false} />
          <ProgressIndicator progress={progress === 3 ? true : false} />
        </View>
        {progress <= 2 && (
          <View
            style={[
              styles.imageContainer,
              {backgroundColor: theme[progress].secondary},
            ]}
          >
         <LoginSvg width={width * 0.4} height={width * 0.4} opacity={0.5}/>
          </View>
        )}
        <CurrentPage
          progress={progress}
          username={username}
          setUsername={setUsername}
          phonenumber={phonenumber}
          setPhonenumber={setPhonenumber}
          password={password}
          setPassword={setPassword}
          selectedLanguage={selectedLanguage}
          setSelectedLanguage={setSelectedLanguage}
          selectedTheme={selectedTheme}
          setSelectedTheme={setSelectedTheme}
        />
        <View style={styles.buttonContainer}>
         {progress<=1 && <TouchableOpacity
            onPress={async() => {
              if (progress === 3) {
              await  setLogin();
                navigation.reset({
                  index: 0,
                  routes: [{name: 'Home'}],
                });
              } else if (progress === 0) {
                setProgress(prev => prev + 2);
              } else setProgress(prev => prev + 1);
            }}
            style={[styles.buttonStyle, styles.skipButtonStyle]}>
            <Text style={[styles.textStyle, styles.textBlack]}>Skip</Text>
          </TouchableOpacity>}
          <TouchableOpacity
            disabled={isButtonDisable()}
            onPress={() => {
              if (progress === 3) {
                setLanguage(selectedLanguage);
                setTheme(selectedTheme);
                setLogin();
                navigation.reset({
                  index: 0,
                  routes: [{name: 'Home'}],
                });
              } else if (progress === 0) {
               handleUserCreation()
              } else setProgress(prev => prev + 1);
            }}
            style={[
              styles.buttonStyle,
              styles.continueButtonStyle,
              isButtonDisable() && styles.buttonDisable,
            ]}>
            <Text style={[styles.textStyle, styles.textWhite]}>Continue</Text>
          </TouchableOpacity>
        </View>
      </View>
    </PrimaryTheme>
  );
};

export default OnBoarding;

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
  },
  progressContainer: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    marginTop: '5%',
  },
  progress: {
    width: '30%',
    borderRadius: 100,
    padding: '0.5%',
    backgroundColor: '#25282E',
  },
  progressCompleted: {opacity: 0.3},
  imageContainer: {
    padding: '10%',
    alignSelf: 'center',
    borderRadius: 30,
    marginTop: '20%',
    transform: [{rotate: '5deg'}],
    marginBottom: '20%',
  },
  inputContainer: {
    borderWidth: 1.5,
    width: '90%',
    alignSelf: 'center',
    marginTop: '4%',
    borderRadius: 15,
    borderColor: '#25282E',
    opacity: 0.3,
    flexDirection: 'row',
    alignItems: 'center',
  },
  imageAlign: {paddingLeft: '3%', paddingRight: '2%'},
  inputStyle: {flex: 1},
  buttonContainer: {flex: 1, justifyContent: 'flex-end', marginBottom: '5%'},
  skipButtonStyle: {borderWidth: 1, borderColor: '#25282E'},
  continueButtonStyle: {backgroundColor: '#25282E'},
  buttonStyle: {
    width: '90%',
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    padding: '2.5%',
    marginBottom: '3%',
    borderRadius: 15,
  },
  textStyle: {fontSize: fontSize.size16, ...fonts.t_m},
  textBlack: {color: '#25282E'},
  textWhite: {color: '#ffffff'},
  buttonDisable: {opacity: 0.3},
});
