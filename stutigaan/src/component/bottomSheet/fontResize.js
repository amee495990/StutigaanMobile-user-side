import React, {forwardRef, useContext} from 'react';
import {
  BottomSheetBackdrop,
  BottomSheetModal,
  BottomSheetModalProvider,
  BottomSheetView,
} from '@gorhom/bottom-sheet';
import {Slider} from '@miblanchard/react-native-slider';
import {Text, View} from 'react-native';
import {TouchableOpacity} from 'react-native-gesture-handler';
import styles from './styles';
import Minus from '../../../assets/minus.svg';
import Plus from '../../../assets/plus.svg';
import Menu_Context from '../../Menu_Context';

const FontResize = forwardRef(({fsize, setFsize}, ref) => {
  const {currentTheme} = useContext(Menu_Context);
  return (
    <BottomSheetModalProvider>
      <BottomSheetModal
        handleIndicatorStyle={styles.bottomSheetIndicator}
        backgroundStyle={styles.bottomSheetBackground}
        backdropComponent={props => (
          <BottomSheetBackdrop
            {...props}
            disappearsOnIndex={-1}
            appearsOnIndex={0}
            opacity={0.5}
          />
        )}
        ref={ref}
        index={0}
        snapPoints={['32%']}>
        <BottomSheetView style={styles.bottomSheetView}>
          <View>
            <View style={styles.controlRow}>
              <View style={{flex: 1}}>
                <Text style={styles.controlLabel}>Font Size</Text>
              </View>
              <View style={{flex: 1}}>
                <Text style={styles.controlValue}>{fsize} px</Text>
              </View>
            </View>

            <Slider
              value={[fsize]}
              minimumValue={16}
              maximumValue={24}
              onValueChange={value => setFsize(value[0])}
              maximumTrackTintColor="#EAEAEA"
              minimumTrackTintColor={currentTheme.primary}
              thumbTintColor={currentTheme.primary}
              step={1}
              containerStyle={styles.sliderContainer}
            />
          </View>
          <View style={styles.buttonRow}>
            <TouchableOpacity
              style={styles.buttonStyle}
              onPress={() => {
                if (fsize > 16) setFsize(fsize - 1);
              }}>
              <Minus />
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.buttonStyle}
              onPress={() => {
                if (fsize < 24) setFsize(fsize + 1);
              }}>
              <Plus />
            </TouchableOpacity>
          </View>
        </BottomSheetView>
      </BottomSheetModal>
    </BottomSheetModalProvider>
  );
});

export default FontResize;
