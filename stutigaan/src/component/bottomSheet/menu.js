import {
  BottomSheetBackdrop,
  BottomSheetModal,
  BottomSheetModalProvider,
  BottomSheetView,
} from '@gorhom/bottom-sheet';
import React, {forwardRef, useEffect, useMemo} from 'react';
import styles from './styles';
import {View, Dimensions, Text, TouchableOpacity, BackHandler} from 'react-native';
import Phone from '../../../assets/phone.svg';
import LinearGradient from 'react-native-linear-gradient';
import {languages} from '../../constant/language';
import theme from '../../constant/theme';

const Menu = forwardRef(
  ({currentMenu, setCurrentMenu, setTheme, setLanguage}, ref) => {
    const {height} = Dimensions.get('window');
    const snapPoints = useMemo(
      () => [currentMenu === 'Change Language' ? '35%' : '22%'],
      [currentMenu],
    );

    useEffect(() => {
        BackHandler.addEventListener('hardwareBackPress', () => {
        setCurrentMenu("")
        })
      }, []);
    

    const LanguageOptions = () => (
      <View style={styles.menuButtonContainer}>
        {languages.map((language, index) => (
          <TouchableOpacity
            onPress={() => {
              ref.current?.dismiss();
              setCurrentMenu('');
              setLanguage(language.code);
            }}
            key={index}
            style={styles.menuButtonStyle}>
            <View style={styles.menuButtonIconStyle}>
              <Phone />
            </View>
            <Text style={styles.menuButtonTextStyle}>{language.label}</Text>
          </TouchableOpacity>
        ))}
      </View>
    );

    const ThemeOptions = () => (
      <View style={styles.themeContainer}>
        {theme.map((theme, index) => (
          <TouchableOpacity
            key={index}
            onPress={() => {
              ref.current?.dismiss();
              setCurrentMenu('');
              setTheme(theme);
            }}>
            <LinearGradient
              style={styles.themeStyle}
              colors={[theme.primary, theme.primary]}
            />
          </TouchableOpacity>
        ))}
      </View>
    );

    return (
      <View style={[styles.menuMainContainer, {height}]}>
        <BottomSheetModalProvider>
          <BottomSheetModal
            handleIndicatorStyle={styles.bottomSheetIndicator}
            backgroundStyle={styles.bottomSheetBackground}
            backdropComponent={props => (
              <BottomSheetBackdrop
                {...props}
                disappearsOnIndex={-1}
                appearsOnIndex={0}
                opacity={0.5}
                onPress={() => {
                  setCurrentMenu('');
                }}
              />
            )}
            ref={ref}
            index={currentMenu ? 0 : -1}
            snapPoints={snapPoints}>
            <BottomSheetView style={styles.bottomSheetView}>
              <Text style={styles.menuHeadingText}>
                {currentMenu === 'Change Language'
                  ? 'Change Language'
                  : 'Change Theme'}
              </Text>
              {currentMenu === 'Change Language' ? (
                <LanguageOptions />
              ) : (
                <ThemeOptions />
              )}
            </BottomSheetView>
          </BottomSheetModal>
        </BottomSheetModalProvider>
      </View>
    );
  },
);

export default Menu;
