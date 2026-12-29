import React, {useContext} from 'react';
import {StatusBar, View} from 'react-native';
import styles from './style';
import Menu from '../bottomSheet/menu';
import Menu_Context from '../../Menu_Context';

const PrimaryTheme = ({children}) => {
  const {menuRef, currentMenu, setCurrentMenu, setTheme, setLanguage} =
    useContext(Menu_Context);
  const shouldShowMenu = currentMenu !== '';
  return (
    <View style={styles.mainContainer}>
      <View style={styles.container}>
        <StatusBar backgroundColor={'#000000'} />
        <View style={styles.contentContainer}>{children}</View>
      </View>
      {shouldShowMenu && (
        <Menu
          ref={menuRef}
          currentMenu={currentMenu}
          setCurrentMenu={setCurrentMenu}
          setTheme={setTheme}
          setLanguage={setLanguage}
        />
      )}
   </View>
  );
};

export default PrimaryTheme;
