import {Dimensions} from 'react-native';
const {fontScale} = Dimensions.get('window');
const fontSize = {
  size10: 10 / fontScale,
  size12: 12 / fontScale,
  size14: 14 / fontScale,
  size16: 16 / fontScale,
  size18: 18 / fontScale,
  size20: 20 / fontScale,
  size22: 22 / fontScale,
  size24: 24 / fontScale,
};

export default fontSize;
