import React from 'react';
import {Image, Linking, Text, TouchableOpacity, View} from 'react-native';
import Images from './Images';
import AntDesign from 'react-native-vector-icons/AntDesign';
import CC from './CC';
import fontSize from './constant/fontSize';

const Contact = ({navigation, route}) => {
  return (
    <View style={{flex: 1, margin: 30}}>
      <Text
        style={{
          color: CC.primary,
          fontWeight: '600',
          fontSize: fontSize.size18,
          left: -10,
        }}>
        Christ Church Ministries
      </Text>

      <TouchableOpacity
        onPress={() =>
          Linking.openURL('mailto:christchurch.ministries@yahoo.com')
        }
        style={{flexDirection: 'row', alignItems: 'center', marginTop: 15}}>
        <Image
          source={Images.gmail}
          style={{width: 20, height: 20, marginRight: 10}}
          resizeMode="contain"
        />
        <Text style={{fontSize: fontSize.size12, color: 'black'}}>
          christchurch.ministries@yahoo.com
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        onPress={() => Linking.openURL('https://www.christchurch.ind.in')}
        style={{flexDirection: 'row', alignItems: 'center', marginTop: 15}}>
        <Image
          source={Images.web}
          style={{width: 20, height: 20, marginRight: 10}}
          resizeMode="contain"
        />
        <Text style={{fontSize: fontSize.size12, color: 'black'}}>
          www.christchurch.ind.in
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        onPress={() =>
          Linking.openURL('https://chat.whatsapp.com/HWd0rCUqxKeHURNS9llV4u')
        }
        style={{flexDirection: 'row', alignItems: 'center', marginTop: 15}}>
        <Image
          source={Images.whatsapp}
          style={{width: 20, height: 20, marginRight: 10}}
          resizeMode="contain"
        />
        <Text style={{fontSize: fontSize.size12, color: 'black'}}>
          Whatsapp Group
        </Text>
      </TouchableOpacity>

      {/* <TouchableOpacity  onPress={()=>Linking.openURL('https://join.freeconferencecall.com/christchurchministries')}
        style={{flexDirection: 'row', alignItems: 'center', marginTop: 15}}>
        <Image
          source={Images.telephone}
          style={{width: 20, height: 20, marginRight: 10}}
          resizeMode="contain"
        />
        <Text style={{fontSize : fontSize.size12 , color:'black'}}>Conference Call App (christchurchministries)</Text>
      </TouchableOpacity>
      <TouchableOpacity  onPress={()=>Linking.openURL('https://join.freeconferencecall.com/sainihansraj1962march')}
        style={{flexDirection: 'row', alignItems: 'center', marginTop: 15}}>
        <Image
          source={Images.telephone}
          style={{width: 20, height: 20, marginRight: 10}}
          resizeMode="contain"
        />
        <Text style={{fontSize : fontSize.size12 , color:'black'}}>Conference Call App (sainihansraj1962march)</Text>
      </TouchableOpacity> */}

      <Text
        style={{
          color: CC.primary,
          fontWeight: '600',
          fontSize: fontSize.size16,
          left: -10,
          marginTop: 20,
        }}>
        Kuldeep Bharti
      </Text>

      <View style={{flexDirection: 'row'}}>
        <TouchableOpacity
          onPress={() => Linking.openURL('tel:+919416221177')}
          style={{flexDirection: 'row', alignItems: 'center', marginTop: 15}}>
          <Image
            source={Images.mobile}
            style={{width: 20, height: 20, marginRight: 10}}
            resizeMode="contain"
          />
          <Text style={{fontSize: fontSize.size12, color: 'black'}}>
            +91 9416221177
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => Linking.openURL('tel:+91 9417221177')}
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            marginTop: 15,
            marginLeft: 30,
          }}>
          <Text style={{fontSize: fontSize.size12, color: 'black'}}>
            +91 9417221177
          </Text>
        </TouchableOpacity>
      </View>

      <Text
        style={{
          color: CC.primary,
          fontWeight: '600',
          fontSize: fontSize.size16,
          marginTop: 20,
          left: -10,
        }}>
        Hansraj Saini
      </Text>

      <View style={{flexDirection: 'row'}}>
        <TouchableOpacity
          onPress={() => Linking.openURL('tel:+91 9466068188')}
          style={{flexDirection: 'row', alignItems: 'center', marginTop: 15}}>
          <Image
            source={Images.mobile}
            style={{width: 20, height: 20, marginRight: 10}}
            resizeMode="contain"
          />
          <Text style={{fontSize: fontSize.size12, color: 'black'}}>
            +91 9466068188
          </Text>
        </TouchableOpacity>
      </View>

      <Text
        style={{
          color: CC.primary,
          fontWeight: '600',
          fontSize: fontSize.size16,
          marginTop: 20,
          left: -10,
        }}>
        Amit Bharti ( Tech . )
      </Text>

      <View style={{flexDirection: 'row'}}>
        <TouchableOpacity
          onPress={() => Linking.openURL('tel:+91 9041209208')}
          style={{flexDirection: 'row', alignItems: 'center', marginTop: 15}}>
          <Image
            source={Images.mobile}
            style={{width: 20, height: 20, marginRight: 10}}
            resizeMode="contain"
          />
          <Text style={{fontSize: fontSize.size12, color: 'black'}}>
            +91 9041209208
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => Linking.openURL('tel:+91 8360815597')}
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            marginTop: 15,
            marginLeft: 30,
          }}>
          <Text style={{fontSize: fontSize.size12, color: 'black'}}>
            +91 8360815597
          </Text>
        </TouchableOpacity>
      </View>

      <Text
        style={{
          color: CC.primary,
          fontWeight: '600',
          fontSize: fontSize.size16,
          marginTop: 20,
          left: -10,
        }}>
        Mohit ( Tech . )
      </Text>

      <View style={{flexDirection: 'row'}}>
        <TouchableOpacity
          onPress={() => Linking.openURL('tel:+91 8168264309')}
          style={{flexDirection: 'row', alignItems: 'center', marginTop: 15}}>
          <Image
            source={Images.mobile}
            style={{width: 20, height: 20, marginRight: 10}}
            resizeMode="contain"
          />
          <Text style={{fontSize: fontSize.size12, color: 'black'}}>
            +91 8168264309
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default Contact;
