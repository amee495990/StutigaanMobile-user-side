import React, {forwardRef, useEffect, useState} from 'react';
import {
  BottomSheetBackdrop,
  BottomSheetModal,
  BottomSheetModalProvider,
  BottomSheetScrollView,
} from '@gorhom/bottom-sheet';
import {Text, View, TouchableOpacity, Linking, Share} from 'react-native';
import styles from './styles';
import LeftArrow from '../../../assets/left-full-arrow.svg';
import House from '../../../assets/house.svg';
import Profile from '../../../assets/profile.svg';
import Feedback from '../../../assets/feedback.svg';
import Mail from '../../../assets/mail.svg';
import Rate from '../../../assets/rate.svg';
import DevInfo from '../../../assets/dev-info.svg';
import Phone from '../../../assets/phone.svg';
import ShareIcon from '../../../assets/share.svg';
import AsyncStorage from '@react-native-async-storage/async-storage';
import AboutUs from '../../../assets/aboutUs.svg';

const AppSettings = forwardRef(({}, ref) => {
  const [isSelected, setIsSelected] = useState('');
  const [phoneNumber, setPhoneNumber] = useState();
  const [name, setName] = useState();
  const userData = async () => {
    const userInfo = await AsyncStorage.getItem('userInfo');
    const parseData = JSON.parse(userInfo);
    setPhoneNumber(parseData?.phoneNumber);
    setName(parseData?.name);
  };
  useEffect(() => {
    userData();
  }, []);
  const OptionButton = ({
    icon: Icon,
    label,
    onPress,
    iconPadding = '5%',
    iconWidth = 20,
    iconHeight = 20,
  }) => (
    <TouchableOpacity style={styles.flexRow} onPress={onPress}>
      <View style={{padding: iconPadding}}>
        <Icon width={iconWidth} height={iconHeight} />
      </View>
      <Text style={styles.appSettingText}>{label}</Text>
    </TouchableOpacity>
  );

  return (
    <BottomSheetModalProvider>
      <BottomSheetModal
        ref={ref}
        index={0}
        snapPoints={['97%']}
        handleIndicatorStyle={styles.bottomSheetIndicator}
        backgroundStyle={styles.bottomSheetBackground}
        backdropComponent={props => (
          <BottomSheetBackdrop
            {...props}
            disappearsOnIndex={-1}
            appearsOnIndex={0}
            opacity={0.5}
          />
        )}>
        <BottomSheetScrollView>
          <View style={styles.bottomSheetView}>
            <TouchableOpacity
              onPress={() => {
                if (isSelected === 'About Us' || isSelected === 'Contact Us') {
                  setIsSelected('');
                } else {
                  ref.current?.dismiss();
                }
              }}
              style={styles.stepContainer}>
              <View style={styles.appSettingButtonContainer}>
                <View
                  style={[styles.arrowButton, styles.appSettingArrowButton]}>
                  <View
                    style={[
                      styles.innerArrowButton,
                      styles.appSettingInnerArrow,
                    ]}>
                    <LeftArrow />
                  </View>
                </View>
              </View>
              <Text style={styles.backText}>Back</Text>
            </TouchableOpacity>
            {isSelected === 'About Us' ? (
              <View style={styles.selectedContainer}>
                <Text style={styles.selectedHeading}>Gospel to Salvation</Text>
                <Text style={styles.aboutUsContent}>
                  We are a congregation that has come together through the
                  salvation offered by God's Son, Jesus. According to God's
                  will, we spread the Word throughout the world, sharing the
                  message of salvation for ourselves and others, so that
                  together, we may prepare for the return of Jesus Christ. Our
                  church is a place where everyone is welcome, no matter where
                  you are on your spiritual journey, you’ll find a place here to
                  fellowship so that you can grow in Christ.
                </Text>
              </View>
            ) : isSelected === 'Contact Us' ? (
              <View style={styles.selectedContainer}>
                <Text style={styles.selectedHeading}>Spiritual Guidance</Text>
                <TouchableOpacity
                  onPress={() => Linking.openURL('tel:+91 9416221177')}
                  activeOpacity={1}
                  style={styles.contactDetails}>
                  <Phone />
                  <Text style={styles.contactDetailsText}>+91 9416221177</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={() =>
                    Linking.openURL('mailto:gospeltosalvation@gmail.com')
                  }
                  activeOpacity={1}
                  style={styles.contactDetails}>
                  <Mail />
                  <Text style={styles.contactDetailsText}>
                    Gospeltosalvation@gmail.com
                  </Text>
                </TouchableOpacity>
                <Text style={styles.selectedHeading}>Tech Support</Text>
                <TouchableOpacity
                  onPress={() => Linking.openURL('tel:+91 9041209208')}
                  activeOpacity={1}
                  style={styles.contactDetails}>
                  <Phone />
                  <Text style={styles.contactDetailsText}>+91 9041209208</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={() =>
                    Linking.openURL('mailto:maranatha.amee@gmail.com')
                  }
                  activeOpacity={1}
                  style={styles.contactDetails}>
                  <Mail />
                  <Text style={styles.contactDetailsText}>
                    maranatha.amee@gmail.com
                  </Text>
                </TouchableOpacity>
              </View>
            ) : (
              <>
                <View style={styles.appSettingLowerContainer}>
                  {name && phoneNumber && (
                    <View style={styles.appSettingButton}>
                      <OptionButton
                        icon={Profile}
                        label={
                          <View>
                            <Text style={styles.profileTextStyle}>{name}</Text>
                            <Text style={styles.profileNumberStyle}>
                              +91 {phoneNumber}
                            </Text>
                          </View>
                        }
                        onPress={() => setIsSelected('About Us')}
                      />
                    </View>
                  )}
                  <Text style={styles.appSettingSubTitle}>About</Text>
                  <View style={styles.appSettingButton}>
                    <OptionButton
                      icon={AboutUs}
                      label="About Us"
                      onPress={() => setIsSelected('About Us')}
                    />
                  </View>
                  <Text style={styles.appSettingSubTitle}>Feedback</Text>
                  <View style={styles.appSettingButton}>
                    <OptionButton
                      icon={Feedback}
                      label="Share Feedback"
                      onPress={() =>
                        Linking.openURL(
                          'https://chat.whatsapp.com/COU8Z0tyF2t8qNf61AokfV',
                        )
                      }
                    />
                    <View style={styles.line} />
                    <OptionButton
                      icon={ShareIcon}
                      label="Share Our App"
                      onPress={() =>
                        Share.share({
                          message:
                            'https://play.google.com/store/apps/details?id=com.lyricsapp.stutigaan',
                        })
                      }
                    />
                    <View style={styles.line} />
                    <OptionButton
                      icon={Mail}
                      label="Write To Us"
                      onPress={() =>
                        Linking.openURL('mailto:gospeltosalvation@gmail.com')
                      }
                    />
                    <View style={styles.line} />
                    <OptionButton
                      icon={Rate}
                      label="Rate on Play Store"
                      onPress={() =>
                        Linking.openURL(
                          'https://play.google.com/store/apps/details?id=com.lyricsapp.stutigaan',
                        )
                      }
                    />
                  </View>

                  <Text style={styles.appSettingSubTitle}>More</Text>
                  <View style={styles.appSettingButton}>
                    <OptionButton
                      icon={DevInfo}
                      label="Dev Info"
                      onPress={() => setIsSelected('Contact Us')}
                    />
                    <View style={styles.line} />
                    <OptionButton
                      icon={House}
                      label="Website"
                      onPress={() =>
                        Linking.openURL('https://gospeltosalvation.com')
                      }
                    />
                  </View>
                </View>
              </>
            )}
          </View>
        </BottomSheetScrollView>
      </BottomSheetModal>
    </BottomSheetModalProvider>
  );
});

export default AppSettings;
