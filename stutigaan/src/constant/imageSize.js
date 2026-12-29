import React from 'react';
import {Dimensions} from 'react-native';

const {width} = Dimensions.get('window');
const ImageSize = {
  regularImageSize: {width: width * 0.07, height: width * 0.07},
};

export default ImageSize;
