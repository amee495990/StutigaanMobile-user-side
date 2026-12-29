import {StyleSheet} from 'react-native';
import {fonts} from '../../font';
import fontSize from '../../constant/fontSize';

const styles = StyleSheet.create({
  headerRow: {
    flexDirection: 'row',
    marginTop: '5%',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
  },
  button: {
    paddingTop: 5,
  },
  headerTitleContainer: {
    paddingTop: 5,
    flex: 1,
    justifyContent: 'center',
  },
  titleCenter: {alignItems: 'center'},
  titleLeft: {alignItems: 'flex-start', paddingLeft: 10},
  titleRight: {alignItems: 'flex-end', paddingRight: 10},
  titleStyle: {
    fontSize: fontSize.size18,
    color: '#25282E',
    ...fonts.t_sb,
  },
  menuItemStyle: {fontSize: fontSize.size14, color: '#333333', ...fonts.t_r},
  menuItemContainer: {height: 50},
  menuContainer: {
    backgroundColor: '#ffffff',
    height: 110,
    borderRadius: 15,
    width: 200,
  },
  menuItemWithIcon: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  menuIcon: {
    marginRight: 10,
  },
});

export default styles;
