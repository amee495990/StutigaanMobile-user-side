import React, {useContext, useEffect, useState} from 'react';
import {Text, TouchableOpacity, View} from 'react-native';
import styles from './style';
import {Menu} from 'react-native-paper';
import MenuHorizontal from '../../../assets/menu2.svg';
import Phone from '../../../assets/phone.svg';
import Network from '../../../assets/network.svg'
import Menu_Context from '../../Menu_Context';

const Heading = ({
  title,
  titleAlign = 'center',
  titleStyle,
  leftIcon,
  leftIconDisable,
  onLongPressLeftIcon,
  onPressLeftIcon,
  rightIcon,
  rightIconDisable,
  onLongPressRightIcon,
  onPressRightIcon,
}) => {
  const [visible, setVisible] = useState(false);
  const {menuRef, currentMenu, setCurrentMenu} = useContext(Menu_Context);
  const toggleMenu = () => setVisible(!visible);
  const titleAlignment =
    styles[
      `title${titleAlign.charAt(0).toUpperCase() + titleAlign.slice(1)}`
    ] || styles.titleCenter;

  useEffect(() => {
    setVisible(false);
    if (currentMenu === 'Change Language' || currentMenu === 'Change Theme') {
      menuRef.current?.present();
    }
  }, [currentMenu]);

  return (
    <View style={styles.headerRow}>
      <TouchableOpacity
        disabled={leftIconDisable}
        onLongPress={onLongPressLeftIcon}
        onPress={onPressLeftIcon}
        style={styles.button}>
        {leftIcon}
      </TouchableOpacity>
      <View style={[styles.headerTitleContainer, titleAlignment]}>
        <Text style={titleStyle || styles.titleStyle}>{title}</Text>
      </View>
      <TouchableOpacity
        disabled={rightIconDisable}
        onLongPress={onLongPressRightIcon}
        onPress={onPressRightIcon || toggleMenu}
        style={styles.button}>
        {rightIcon || (
          <Menu
            visible={visible}
            onDismiss={toggleMenu}
            anchor={<MenuHorizontal />}
            contentStyle={styles.menuContainer}>
            <Menu.Item
              contentStyle={styles.menuItemContainer}
              title={
                <View style={styles.menuItemWithIcon}>
                  <Network style={styles.menuIcon} />
                  <Text style={styles.menuItemStyle}>Change Language</Text>
                </View>
              }
              onPress={() => {
                setCurrentMenu('Change Language');
              }}
            />
            <Menu.Item
              contentStyle={styles.menuItemContainer}
              titleStyle={styles.menuItemStyle}
              title={
                <View style={styles.menuItemWithIcon}>
                  <Phone style={styles.menuIcon} />
                  <Text style={styles.menuItemStyle}>Change Theme</Text>
                </View>
              }
              onPress={() => {
                setCurrentMenu('Change Theme');
              }}
            />
          </Menu>
        )}
      </TouchableOpacity>
    </View>
  );
};

export default Heading;
