import React from 'react';
import { Image, Text, TouchableOpacity, View } from 'react-native';
import Images from './Images';
import AntDesign from 'react-native-vector-icons/AntDesign';
// import CC from './CC';
import { useTheme } from '@react-navigation/native';
import { fonts } from './font';
import fontSize from './constant/fontSize';

const Aboutus = ({ navigation, route }) => {
  const CC = useTheme().colors;
  return (
    <View style={{ flex: 1 }}>
      <Image
        source={Images.team}
        style={{ width: '100%', height: 250 }}
        resizeMode="cover"
      />

      <TouchableOpacity
        onPress={() => navigation.goBack()}
        style={{ position: 'absolute', top: 15, left: 15 }}>
        <AntDesign name="arrowleft" color={'white'} size={24} />
      </TouchableOpacity>

      <View style={{ margin: 20 }}>
        <Text
          style={{ color: CC.primary, ...fonts.t_m, fontSize: fontSize.size20 }}>
          Christ Church Ministries
        </Text>
        <Text
          style={{
            color: CC.text,
            ...fonts.t_m,
            textAlign: 'justify',
            marginTop: 10,
            fontSize: fontSize.size14,
          }}>
          We are a congregation that has come together through the salvation offered by God's Son, Jesus. According to God's will, we spread the Word throughout the world, sharing the message of salvation for ourselves and others, so that together, we may prepare for the return of Jesus Christ. Our church is a place where everyone is welcome, no matter where you are on your spiritual journey, you’ll find a place here to fellowship so that you can grow in Christ.
        </Text>
      </View>
    </View>
  );
};

export default Aboutus;
