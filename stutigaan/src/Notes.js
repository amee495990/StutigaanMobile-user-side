import React, {useContext, useRef, useState} from 'react';
import PrimaryTheme from './component/primaryTheme';
import Heading from './component/heading';
import LeftArrow from '../assets/left-arrow.svg';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ActivityIndicator, // Importing ActivityIndicator for the loader
} from 'react-native';
import {fonts} from './font';
import fontSize from './constant/fontSize';
import FontResize from './component/bottomSheet/fontResize';
import Menu_Context from './Menu_Context';
import WebView from 'react-native-webview';

const Notes = ({navigation, route}) => {
  const {item, title} = route.params;
  const fontResizeRef = useRef();
  const {currentTheme} = useContext(Menu_Context);
  const [fsize, setFsize] = useState(16);

  return (
    <>
      <PrimaryTheme>
        <Heading
          title={title}
          titleAlign="left"
          titleStyle={styles.headingTitle}
          leftIcon={<LeftArrow />}
          onPressLeftIcon={() => navigation.goBack()}
        />
        <WebView
          originWhitelist={['*']}
          source={{
            html: `
            <html>
              <head>
                <style>
                  body {
                    margin: 0;
                    overflow: hidden;
                    background-color: transparent;
                  }
                  iframe {
                    width: 100%;
                    height: 100%;
                    border: none;
                    transform-origin: center center;
                    display: block;
                    margin: 0 auto;
                  }
                </style>
              </head>
              <body>
                <iframe
                  src="https://docs.google.com/viewer?url=${encodeURIComponent(
                    item.pdfUrl,
                  )}&embedded=true"
                  width="100%"
                  height="100%"
                ></iframe>
              </body>
            </html>
          `,
          }}
          javaScriptEnabled={true}
          domStorageEnabled={true}
          startInLoadingState={true}
          renderLoading={() => (
            <View style={styles.loaderContainer}>
              <ActivityIndicator size="large" color={currentTheme.primary} />
            </View>
          )}
          style={styles.scrollViewContainer}
        />
      </PrimaryTheme>
      <FontResize ref={fontResizeRef} fsize={fsize} setFsize={setFsize} />
    </>
  );
};

export default Notes;

const styles = StyleSheet.create({
  headingTitle: {
    fontSize: fontSize.size16,
    color: '#333333',
    ...fonts.t_r,
  },
  scrollViewContainer: {
    marginTop: '5%',
    paddingTop: '3%',
    paddingLeft: '5%',
    paddingRight: '5%',
    borderTopWidth: 1,
    borderColor: '#0000004D',
    backgroundColor: '#ffffff',
  },
  loaderContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    height: '100%',
    backgroundColor: '#ffffff',
    position: 'absolute',
    width: '100%',
    top: 0,
    left: 0,
  },
  buttonContainer: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    justifyContent: 'flex-end',
    alignItems: 'flex-end',
  },
  buttonStyle: {
    width: 36,
    height: 36,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: '10%',
    marginRight: '5%',
  },
  buttonText: {
    fontSize: 13,
    ...fonts.t_m,
    color: '#ffffff',
  },
});
