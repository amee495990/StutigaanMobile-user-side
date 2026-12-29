import {StyleSheet} from 'react-native';

const style = StyleSheet.create({
  mainContainer: {
    width: '95%',
    alignSelf: 'center',
    backgroundColor: '#ffffff',
    borderRadius: 10,
    shadowColor: '#000000',
    elevation: 4,
    shadowOpacity: 0,
    shadowRadius: 2,
    shadowOffset: {width: 5, height: 5},
    marginTop: '5%',
    flexDirection: 'row',
  },
  imageContainer: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  imageAlign: {margin: '3%'},
  textInputStyle: {flex: 1, paddingTop: '1.5%', paddingBottom: '1.5%'},
});

export default style;
