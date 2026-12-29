import {
  BottomSheetBackdrop,
  BottomSheetModal,
  BottomSheetModalProvider,
  BottomSheetView,
} from '@gorhom/bottom-sheet';
import React, {forwardRef, useContext, useEffect, useState} from 'react';
import styles from './styles';
import {
  BackHandler,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import {Dropdown} from 'react-native-element-dropdown';
import LeftArrow from '../../../assets/left-full-arrow.svg';
import Menu_Context from '../../Menu_Context';
import {postApi} from '../../utility/ApiHelper';
import Service from '../../utility/Service';

const AddSong = forwardRef(({data, setCommonLibraryData, navigation}, ref) => {
  const {currentTheme} = useContext(Menu_Context);
  const [value, setValue] = useState('Hindi Songs');
  const [isPressed, setIsPressed] = useState(false);
  const [name, setName] = useState('');
  const [song, setSong] = useState('');
  const [isPublish, setIsPublish] = useState(false);

  const handlePublish = async () => {
    try {
      const data = {
        authorName: name,
        lyrics: song,
        language: value,
      };
      const response = await postApi(Service.addSong, data);
      if (response.status === 200) {
        setCommonLibraryData(prevData => {
          const newSong = [...prevData, data];
          console.log(newSong);
          return newSong;
        });
        ref.current?.close();
        setIsPressed(false);
        setIsPublish(false);
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    BackHandler.addEventListener('hardwareBackPress', () => {
      ref.current?.dismiss();
      setName('');
      setSong('');
      setIsPressed(false);
      setIsPublish(false);
    });
  }, []);

  const snapPoint = () => {
    if (isPressed) return ['97%'];
    if (isPublish) return ['33%'];
    return ['50%'];
  };
  const dropData = data
    .filter(item => item !== 'All' && item !== 'Other Songs')
    .map((item, index) => {
      return {filter: item};
    });
  const renderInitialForm = () => (
    <>
      <Text style={styles.addSongHeader}>Add Song</Text>
      <Text style={styles.addSongInitialText}>Select Language</Text>
      <Dropdown
        labelField="filter"
        valueField="filter"
        placeholder={value}
        style={styles.dropdown}
        containerStyle={styles.dropdownContainer}
        itemTextStyle={styles.dropdownText}
        selectedTextStyle={styles.dropdownSelectedText}
        maxHeight={'80%'}
        data={dropData}
        value={value}
        onChange={item => setValue(item.title)}
        dropdownPosition="bottom"
      />
      <Text style={styles.addSongInitialText}>Enter Name</Text>
      <TextInput
        maxLength={50}
        value={name}
        onChangeText={setName}
        placeholder="Enter name"
        style={styles.textInput}
        placeholderTextColor={'#A2A2A2'}
      />
      <Text style={styles.charCountText}>{name.length}/50</Text>
      <TouchableOpacity
        onPress={() => setIsPressed(true)}
        style={[
          styles.nextStepButton,
          {backgroundColor: currentTheme.primary, opacity: name ? 1 : 0.5},
        ]}
        disabled={!name}>
        <Text style={styles.buttonText}>Next Step</Text>
      </TouchableOpacity>
    </>
  );

  const renderStepIndicator = () => (
    <View style={styles.stepContainer}>
      <TouchableOpacity
        onPress={() => setIsPressed(false)}
        style={styles.arrowButton}>
        <View style={styles.innerArrowButton}>
          <LeftArrow />
        </View>
      </TouchableOpacity>
      <View style={styles.innerContainer}>
        <Text style={[styles.stepText, {color: currentTheme.primary}]}>
          Step 2/2
        </Text>
      </View>
    </View>
  );

  const renderPublishConfirmation = () => (
    <>
      <View>
        <Text style={styles.publishHeaderText}>Publish Song</Text>
        <Text style={styles.publishConfirmationText}>
          Are you sure you want to publish this song? Your song can be accessed
          by other believers too.
        </Text>
      </View>
      <View style={styles.buttonRow}>
        <View style={styles.innerContainer}>
          <TouchableOpacity
            onPress={() => {
              setIsPressed(true);
              setIsPublish(false);
            }}
            style={[styles.cancelButton, {opacity: name ? 1 : 0.5}]}
            disabled={!name}>
            <Text style={styles.buttonTextBlack}>Cancel</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.innerContainer}>
          <TouchableOpacity
            onPress={handlePublish}
            style={[
              styles.publishButtonRow,
              {backgroundColor: currentTheme.primary},
            ]}
            disabled={!name}>
            <Text style={styles.buttonText}>Publish</Text>
          </TouchableOpacity>
        </View>
      </View>
    </>
  );

  return (
    <BottomSheetModalProvider>
      <BottomSheetModal
        onDismiss={() => {
          ref.current?.dismiss();
          setName('');
          setSong('');
          setIsPressed(false);
          setIsPublish(false);
        }}
        handleIndicatorStyle={styles.bottomSheetIndicator}
        backgroundStyle={styles.bottomSheetBackground}
        backdropComponent={props => (
          <BottomSheetBackdrop
            onPress={() => {
              setIsPressed(false);
              setIsPublish(false);
            }}
            {...props}
            disappearsOnIndex={-1}
            appearsOnIndex={0}
            opacity={0.5}
          />
        )}
        ref={ref}
        index={0}
        snapPoints={snapPoint()}>
        <BottomSheetView style={styles.bottomSheetView}>
          {isPressed ? (
            <>
              {renderStepIndicator()}
              <View style={styles.songInputContainer}>
                <Text style={styles.songHeader}>Add Song</Text>
                <Text style={styles.songInstruction}>
                  Type your song here with proper spacing and alignment.
                </Text>
                <TextInput
                  value={song}
                  onChangeText={setSong}
                  style={[
                    styles.songInput,
                    {borderColor: currentTheme.primary},
                  ]}
                />
                <Text style={styles.charCountText}>{song.length}/500</Text>
              </View>
              <TouchableOpacity
                onPress={() => {
                  setIsPressed(false);
                  setIsPublish(true);
                }}
                style={[
                  styles.publishButton,
                  {
                    backgroundColor: currentTheme.primary,
                    opacity: song ? 1 : 0.5,
                  },
                ]}
                disabled={!song}>
                <Text style={styles.buttonText}>Publish</Text>
              </TouchableOpacity>
            </>
          ) : isPublish ? (
            renderPublishConfirmation()
          ) : (
            renderInitialForm()
          )}
        </BottomSheetView>
      </BottomSheetModal>
    </BottomSheetModalProvider>
  );
});

export default AddSong;
