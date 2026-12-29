import {
  BottomSheetBackdrop,
  BottomSheetModal,
  BottomSheetModalProvider,
  BottomSheetView,
} from '@gorhom/bottom-sheet';
import React, {
  forwardRef,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react';
import styles from './styles';
import {BackHandler, Text, TouchableOpacity, View} from 'react-native';
import {Slider} from '@miblanchard/react-native-slider';
import BackwardSong from '../../../assets/backward-song.svg';
import PlaySong from '../../../assets/play-song.svg';
import PauseSong from '../../../assets/pause-song.svg';
import ForwardSong from '../../../assets/forward-song.svg';
import Menu_Context from '../../Menu_Context';
import {
  nextSong,
  pauseSong,
  playSong,
  previousSong,
  resumeSong,
  seekToPosition,
  songProgress,
  songStatus,
  stopSong,
} from '../../utility/function/trackProvider';
import Cross from '../../../assets/cross.svg';

const MediaPlayer = forwardRef(({}, ref) => {
  const {currentTheme, currentLanguage, songData, setSongData} =
    useContext(Menu_Context);
  const {data, value, title} = songData;
  const [isBackground, setIsBackground] = useState(false);
  const [duration, setDuration] = useState(0);
  const [progress, setProgress] = useState(0);
  const [playerAction, setPlayerAction] = useState('play');
  const minimizeRef = useRef();

  useEffect(() => {
    BackHandler.addEventListener('hardwareBackPress', () => {
      if (!isBackground) {
        setIsBackground(true);
        ref?.current?.close();
      }
    });
  }, []);

  const onHandlePlaySong = async () => {
    if ((await songStatus()) === 'playing') {
      setPlayerAction('pause');
      await pauseSong();
    } else {
      setPlayerAction('play');
      // await playSong({title: title, value: data[value - 1].number});
      await resumeSong(progress);
    }
  };

  useEffect(() => {
    const interval = setInterval(async () => {
      if ((await songStatus()) === 'playing') {
        const {position, duration} = await songProgress();
        setProgress(position);
        setDuration(duration);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <BottomSheetModalProvider>
      <BottomSheetModal
        enablePanDownToClose={false}
        style={[
          styles.bottomSheetShadow,
          {borderTopRightRadius: 0, borderTopLeftRadius: 0},
        ]}
        handleIndicatorStyle={styles.headerIndicator}
        handleComponent={() => (
          <Slider
            onValueChange={async value => {
              await seekToPosition(JSON.parse(value));
            }}
            maximumTrackTintColor="#EAEAEA"
            minimumTrackTintColor={currentTheme.primary}
            renderThumbComponent={() => (
              <View
                style={{
                  backgroundColor: currentTheme.primary,
                  width: 15,
                  height: 15,
                  borderRadius: 100,
                  justifyContent: 'center',
                  alignItems: 'center',
                }}>
                <View
                  style={{
                    backgroundColor: 'white',
                    width: 10,
                    height: 10,
                    borderRadius: 100,
                  }}
                />
              </View>
            )}
            containerStyle={{
              width: '100%',
              height: 2,
              position: 'absolute',
              top: 0,

              backgroundColor: '#FAFAFA',
            }}
            maximumValue={duration}
            value={progress}
          />
        )}
        backdropComponent={props =>
          !isBackground && (
            <TouchableOpacity
              onPress={() => {
                setIsBackground(true);
              }}
              style={styles.backdropContainer}
              activeOpacity={1}>
              <BottomSheetBackdrop
                {...props}
                disappearsOnIndex={-1}
                appearsOnIndex={0}
                opacity={0.5}
                pressBehavior="none"
              />
            </TouchableOpacity>
          )
        }
        ref={minimizeRef}
        index={0}
        snapPoints={[90]}>
        {/* <View
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            zIndex: 10,
          }}></View> */}
        <BottomSheetView style={{flex: 1, justifyContent: 'center'}}>
          <TouchableOpacity
            onPress={() => {
              ref?.current?.present();
              setIsBackground(false);
            }}
            style={styles.backgroundPlayerContainer}
            activeOpacity={1}>
            <View style={styles.trackInfoContainer}>
              <Text numberOfLines={1} style={styles.trackTitleLeft}>
                {
                  data[parseInt(value) - 1].song
                    .replace(/<b>/g, '')
                    .replace(/<\/b>/g, '')
                    .split('\n')[0]
                }
              </Text>
              <Text numberOfLines={1} style={styles.trackSubtitleLeft}>
                {title.split(' ')[0]} -{' '}
                {data[parseInt(value) - 1].tags[currentLanguage]}
              </Text>
            </View>
            <TouchableOpacity
              onPress={async () => {
                minimizeRef?.current?.dismiss();
                setIsBackground(false);
                await stopSong();
              }}
              style={[
                styles.controlButtonStyle,
                styles.playButton,
                {marginRight: 5},
              ]}>
              <Cross />
            </TouchableOpacity>
            <TouchableOpacity
              onPress={onHandlePlaySong}
              style={[styles.controlButtonStyle, styles.playButton]}>
              {playerAction === 'pause' ? <PlaySong /> : <PauseSong />}
            </TouchableOpacity>
          </TouchableOpacity>
        </BottomSheetView>
      </BottomSheetModal>

      <BottomSheetModal
        style={styles.bottomSheetShadow}
        handleIndicatorStyle={styles.bottomSheetIndicator}
        onDismiss={() => {
          setIsBackground(true);
          minimizeRef?.current?.present();
        }}
        backdropComponent={props =>
          !isBackground && (
            <TouchableOpacity
              onPress={() => {
                minimizeRef?.current?.present();
                setIsBackground(true);
              }}
              style={styles.backdropContainer}
              activeOpacity={1}>
              <BottomSheetBackdrop
                {...props}
                disappearsOnIndex={-1}
                appearsOnIndex={0}
                opacity={0.5}
                pressBehavior="none"
              />
            </TouchableOpacity>
          )
        }
        ref={ref}
        index={0}
        snapPoints={[250]}>
        <BottomSheetView style={styles.bottomSheetView}>
          <View>
            <Text numberOfLines={1} style={styles.trackTitle}>
              {
                data[parseInt(value) - 1].song
                  .replace(/<b>/g, '')
                  .replace(/<\/b>/g, '')
                  .split('\n')[0]
              }
            </Text>
            <Text numberOfLines={1} style={styles.trackSubtitle}>
              {title.split(' ')[0]} -{' '}
              {data[parseInt(value) - 1].tags[currentLanguage]}
            </Text>

            <Slider
              onValueChange={async value => {
                console.log(value);
                await seekToPosition(JSON.parse(value));
              }}
              maximumTrackTintColor="#EAEAEA"
              minimumTrackTintColor={currentTheme.primary}
              renderThumbComponent={() => (
                <View
                  style={{
                    backgroundColor: currentTheme.primary,
                    width: 20,
                    height: 20,
                    borderRadius: 100,
                    justifyContent: 'center',
                    alignItems: 'center',
                  }}>
                  <View
                    style={{
                      backgroundColor: 'white',
                      width: 14.6,
                      height: 14.6,
                      borderRadius: 100,
                    }}
                  />
                </View>
              )}
              containerStyle={styles.sliderContainer}
              maximumValue={duration}
              value={progress}
            />
          </View>
          <View style={styles.playControls}>
            <TouchableOpacity
              onPress={async () => {
                if (
                  (await previousSong(title, data[value - 1].number)) &&
                  parseInt(data[value - 1].number) < data.length
                ) {
                  setSongData({
                    data: data,
                    value: JSON.stringify(parseInt(data[value - 1].number) - 1),
                    title: title,
                  });
                } else if (
                  (await nextSong(
                    title,
                    JSON.stringify(parseInt(data[value - 1].number) - 1),
                  )) &&
                  parseInt(data[value - 1].number) < data.length
                ) {
                  setSongData({
                    data: data,
                    value: JSON.stringify(parseInt(data[value - 1].number) - 2),
                    title: title,
                  });
                }
              }}
              style={styles.controlButtonStyle}>
              <BackwardSong />
            </TouchableOpacity>

            <TouchableOpacity
              onPress={onHandlePlaySong}
              style={[styles.controlButtonStyle, styles.playButton]}>
              {playerAction === 'pause' ? <PlaySong /> : <PauseSong />}
            </TouchableOpacity>

            <TouchableOpacity
              onPress={async () => {
                if (
                  (await nextSong(title, data[value - 1].number)) &&
                  parseInt(data[value - 1].number) < data.length
                ) {
                  setSongData({
                    data: data,
                    value: JSON.stringify(parseInt(data[value - 1].number) + 1),
                    title: title,
                  });
                } else if (
                  (await nextSong(
                    title,
                    JSON.stringify(parseInt(data[value - 1].number) + 1),
                  )) &&
                  parseInt(data[value - 1].number) < data.length
                ) {
                  setSongData({
                    data: data,
                    value: JSON.stringify(parseInt(data[value - 1].number) + 2),
                    title: title,
                  });
                }
              }}
              style={styles.controlButtonStyle}>
              <ForwardSong />
            </TouchableOpacity>
          </View>
        </BottomSheetView>
      </BottomSheetModal>
    </BottomSheetModalProvider>
  );
});

export default MediaPlayer;
