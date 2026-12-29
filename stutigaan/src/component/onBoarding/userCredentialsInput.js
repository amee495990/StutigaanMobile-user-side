import React from 'react';
import {Dimensions, StyleSheet, Text, TextInput, View} from 'react-native';
import User from '../../../assets/user.svg';
import Call from '../../../assets/call.svg';
import {fonts} from '../../font';
import fontSize from '../../constant/fontSize';

const UserCredentialsInput = ({
  progress,
  username,
  setUsername,
  phonenumber,
  setPhonenumber,
  password,
  setPassword,
}) => {
  const {width} = Dimensions.get('screen');

  // return progress === 1 ? (
  //   <>
  //     <View style={styles.textContainer}>
  //       <Text style={styles.textStyle}>Enter Password</Text>
  //       <Text style={styles.textStyle}>
  //         {(password && password.length) || 0}/20
  //       </Text>
  //     </View>
  //     <View style={[styles.inputContainer, styles.passwordAlign]}>
  //       <TextInput
  //         placeholderTextColor="#25282E"
  //         style={styles.inputStyle}
  //         placeholder="Password"
  //         value={password}
  //         onChangeText={text => {
  //           setPassword(text);
  //         }}
  //         secureTextEntry={true}
  //       />
  //     </View>
  //   </>
  // ) : (
 return   <>
      <View style={styles.inputContainer}>
        <View style={styles.imageAlign}>
          {<User width={width * 0.08} height={width * 0.08} opacity={0.4} />}
        </View>
        <TextInput
          placeholderTextColor="#25282E44"
          style={styles.inputStyle}
          placeholder="Full Name"
          value={username}
          onChangeText={text => {
            setUsername(text);
          }}
        />
      </View>

      <View style={styles.inputContainer}>
        <View style={styles.imageAlign}>
          {<Call width={width * 0.08} height={width * 0.08} opacity={0.4} />}
        </View>
        <TextInput
          placeholderTextColor="#25282E44"
          keyboardType="number-pad"
          style={styles.inputStyle}
          placeholder="Mobile Number"
          value={phonenumber}
          onChangeText={text => setPhonenumber(text)}
          maxLength={10}
        />
      </View>
    </>
  // );
};

export default UserCredentialsInput;

const styles = StyleSheet.create({
  inputContainer: {
    borderWidth: 1.5,
    width: '90%',
    alignSelf: 'center',
    marginTop: '4%',
    borderRadius: 15,
    borderColor: '#25282E44', // Adding opacity to the border color
    flexDirection: 'row',
    alignItems: 'center',
  },
  imageAlign: {paddingLeft: '3%', paddingRight: '2%'},
  inputStyle: {flex: 1, color: '#25282E'},
  textStyle: {color: '#25282E', fontSize: fontSize.size14, ...fonts.t_r},
  textContainer: {
    width: '85%',
    alignSelf: 'center',
    opacity: 0.5,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  passwordAlign: {marginTop: '2%'},
});
