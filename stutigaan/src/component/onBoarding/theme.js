import React, {memo} from 'react';
import {Text, View, StyleSheet, TouchableOpacity} from 'react-native';
import theme from '../../constant/theme';
import fontSize from '../../constant/fontSize';
import {fonts} from '../../font';

const Theme = ({selectedTheme, setSelectedTheme}) => {
  const ThemeButton = memo(({label, theme, onPress}) => (
    <TouchableOpacity
      onPress={onPress}
      style={[
        styles.menuButtonStyle,
        {backgroundColor: theme.secondary},
        theme.primary === (selectedTheme && selectedTheme.primary)
          ? {borderColor: theme.primary}
          : {borderColor: theme.secondary},
      ]}>
      <View style={styles.menuButtonIconStyle}>
        <View style={[styles.themeStyle, {backgroundColor: theme.primary}]} />
      </View>
      <Text style={styles.menuButtonTextStyle}>{label}</Text>
    </TouchableOpacity>
  ));

  return (
    <>
      <Text style={styles.headingStyle}>Select Theme</Text>
      {theme.map(({label, ...theme}, index) => (
        <ThemeButton
          key={index}
          label={label}
          theme={theme}
          onPress={() => {
            setSelectedTheme(theme);
          }}
        />
      ))}
    </>
  );
};

export default Theme;

const styles = StyleSheet.create({
  headingStyle: {
    color: '#25282E',
    fontSize: fontSize.size18,
    ...fonts.t_m,
    alignSelf: 'center',
    marginTop: '30%',
    marginBottom: '3%',
  },
  menuButtonStyle: {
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
    marginTop: '3%',
    borderWidth: 1.2,
  },
  menuButtonTextStyle: {
    fontSize: fontSize.size14,
    color: '#212B36',
    ...fonts.t_m,
  },
  menuButtonIconStyle: {
    marginLeft: '7%',
    marginHorizontal: '4%',
    paddingVertical: '4%',
  },
  themeStyle: {
    width: 24,
    height: 24,
    borderRadius: 100,
  },
});
