import React, {useContext, useState} from 'react';
import {Dimensions, TextInput, View} from 'react-native';
import style from './style';
import find from '../../utility/function/find';
import Search from '../../../assets/search.svg';
import Menu_Context from '../../Menu_Context';
import {languageOptions} from '../../constant/language';

const SearchBar = ({data, setData, searchBy , resetState}) => {
  const {width} = Dimensions.get('window');
  const [search, setSearch] = useState();
  const {currentLanguage} = useContext(Menu_Context);
  return (
    <View style={style.mainContainer}>
      <View style={style.imageContainer}>
        <Search width={width * 0.1} height={width * 0.07} />
      </View>
      <TextInput
        style={[style.textInputStyle]}
        placeholder={languageOptions[currentLanguage].search}
        placeholderTextColor={'#656C78'}
        value={search}
        onChangeText={text => {
          find({text, data, setData, searchBy , resetState});
          setSearch(text);
        }}
      />
    </View>
  );
};

export default SearchBar;
