import React, {memo} from 'react';
import {Text, View, StyleSheet, TouchableOpacity} from 'react-native';
import Network from '../../../assets/network.svg';
import fontSize from '../../constant/fontSize';
import {languages} from '../../constant/language';
import {fonts} from '../../font';

const Language = ({selectedLanguage, setSelectedLanguage}) => {
  const LanguageButton = memo(({label, code}) => (
    <TouchableOpacity
      onPress={() => setSelectedLanguage(code)}
      style={[
        styles.menuButtonStyle,
        code === selectedLanguage && styles.selectedLanguage,
      ]}>
      <View style={styles.menuButtonIconStyle}>
        <Network />
      </View>
      <Text style={styles.menuButtonTextStyle}>{label}</Text>
    </TouchableOpacity>
  ));

  return languages.map(({code, label}, index) => (
    <LanguageButton key={index} label={label} code={code} />
  ));
};

export default Language;

const styles = StyleSheet.create({
  menuButtonStyle: {
    backgroundColor: '#DFE6FD',
    width: '90%',
    shadowColor: '#000000',
    elevation: 3,
    shadowOpacity: 0.2,
    shadowRadius: 2,
    shadowOffset: {width: 0, height: 2},
    alignSelf: 'center',
    borderRadius: 20,
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: '5%',
    borderWidth: 1,
    borderColor: '#9BACFF',
  },
  menuButtonTextStyle: {
    fontSize: fontSize.size14,
    color: '#212B36',
    ...fonts.t_m,
  },
  menuButtonIconStyle: {
    marginHorizontal: '4%',
    paddingVertical: '5%',
  },
  selectedLanguage: {borderColor: '#25282E'},
});
