import React, {useContext} from 'react';
import PrimaryTheme from './component/primaryTheme';
import Heading from './component/heading';
import LeftArrow from '../assets/left-arrow.svg';
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Dimensions,
  FlatList,
  Image,
} from 'react-native';
import fontSize from './constant/fontSize';
import {fonts} from './font';
import StringsGuitarIcon from '../assets/strings_classical_acoustic_guitar_macro_shot_1.svg';
import Books from '../assets/books.svg';
import {languageOptions} from './constant/language';
import Menu_Context from './Menu_Context';

const {width} = Dimensions.get('screen');

const CategoryCard = ({item, onPress, currentTheme}) => (
  <View style={styles.categoryContainer}>
    <TouchableOpacity style={styles.category} onPress={onPress}>
      <View
        style={
          item?.img || item?.coverPage
            ? styles.categoryImage
            : styles.smallCategoryImage
        }>
        {item.img || (
            <Image
              style={{
                width: width * 0.4,
                height: width * 0.35,
                borderRadius: 20,
              }}
              source={{
                uri: item?.coverPage,
              }}
            />
          ) || <Books color={currentTheme.primary} />}
      </View>
      <Text
        style={[
          styles.categoryTitle,
          item.description && styles.noDescriptionContainer,
        ]}>
        {item.title}
      </Text>
      {item.description && (
        <Text style={styles.description}>{item.description}</Text>
      )}
    </TouchableOpacity>
  </View>
);

const CategoryCardHorizontal = React.memo(({item, onPress}) => (
  <View style={styles.horizontalCardContainer}>
    <TouchableOpacity style={styles.horizontalCard} onPress={onPress}>
      <View style={styles.centeredContent}>{item.img}</View>
      <Text style={styles.horizontalTitle}>{item.title}</Text>
      <Text style={styles.horizontalDescription}>{item.description}</Text>
    </TouchableOpacity>
  </View>
));

// NotesList Component
const NotesList = ({navigation, route}) => {
  const {currentLanguage, currentTheme} = useContext(Menu_Context);
  const data = [
    {
      title: 'परमेश्वर को प्रसन्न करनेवाला जीवन जीना…',
      description: 'Loream Ipsum',
      img: <StringsGuitarIcon width={width * 0.4} height={width * 0.35} />,
    },
    {
      title: 'परमेश्वर को प्रसन्न करनेवाला जीवन जीना…',
      description: 'Loream Ipsum',
      img: <StringsGuitarIcon width={width * 0.4} height={width * 0.35} />,
    },
    {
      title: 'परमेश्वर को प्रसन्न करनेवाला जीवन जीना…',
      description: 'Loream Ipsum',
      img: <StringsGuitarIcon width={width * 0.4} height={width * 0.35} />,
    },
    {
      title: 'परमेश्वर को प्रसन्न करनेवाला जीवन जीना…',
      description: 'Loream Ipsum',
      img: <StringsGuitarIcon width={width * 0.4} height={width * 0.35} />,
    },
    {
      title: 'परमेश्वर को प्रसन्न करनेवाला जीवन जीना…',
      description: 'Loream Ipsum',
      img: <StringsGuitarIcon width={width * 0.4} height={width * 0.35} />,
    },
    {
      title: 'परमेश्वर को प्रसन्न करनेवाला जीवन जीना…',
      description: 'Loream Ipsum',
      img: <StringsGuitarIcon width={width * 0.4} height={width * 0.35} />,
    },
  ];

  return (
    <PrimaryTheme>
      <Heading
        title="Notes and Books"
        titleAlign="left"
        titleStyle={styles.headingTitle}
        leftIcon={<LeftArrow />}
        onPressLeftIcon={() => navigation.goBack()}
      />
      <View style={styles.container} />
      <FlatList
        // ListHeaderComponent={() => (
        //   <>
        //     <Text style={styles.sectionTitle}>Favorites</Text>
        //     <FlatList
        //       data={data}
        //       horizontal
        //       showsHorizontalScrollIndicator={false}
        //       keyExtractor={(item, index) => `notes-${index}`}
        //       renderItem={({item}) => (
        //         <CategoryCardHorizontal
        //           item={item}
        //           onPress={() => {
        //             navigation.navigate('Notes', {item: item.title});
        //           }}
        //         />
        //       )}
        //     />
        //     <Text style={styles.sectionTitle}>All Books</Text>
        //   </>
        // )}
        numColumns={2}
        data={route.params.item}
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item, index) => `notes-${index}`}
        renderItem={({item}) => (
          <View style={{flex: 1, marginLeft: width * 0.03}}>
            <CategoryCard
              item={item}
              onPress={() => {
                navigation.navigate('Notes', {
                  item: item,
                  title: languageOptions[currentLanguage].notesAndBooks,
                });
              }}
              currentTheme={currentTheme}
            />
          </View>
        )}
      />
    </PrimaryTheme>
  );
};

export default NotesList;

// Stylesheet
const styles = StyleSheet.create({
  container: {
    marginTop: '5%',
    borderTopWidth: 1,
    borderColor: '#0000004D',
  },
  headingTitle: {
    fontSize: fontSize.size16,
    color: '#333333',
    ...fonts.t_r,
  },
  sectionTitle: {
    fontSize: fontSize.size18,
    ...fonts.t_sb,
    color: '#0D0D0D',
    paddingLeft: '4%',
    paddingBottom: '3%',
    marginTop: '3%',
  },
  categoryMainContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  categoryContainer: {
    width: width * 0.43,
    marginBottom: '8%',
    flex: 1,
  },
  category: {
    borderRadius: 22,
    backgroundColor: '#ffffff',
    shadowColor: '#000000',
    elevation: 4,
    shadowOpacity: 0,
    shadowRadius: 2,
    shadowOffset: {width: 5, height: 5},
    marginTop: 10,
    flex: 1,
    justifyContent: 'space-between',
  },
  categoryImage: {
    padding: '3%',
    flex: 2,
  },
  smallCategoryImage: {
    height: 120,
    justifyContent: 'center',
    flex: 2,
  },
  categoryTitle: {
    color: '#0D0D0D',
    fontSize: fontSize.size14,
    paddingBottom: 10,
    paddingHorizontal: 10,
    flex: 1,
  },
  description: {
    color: '#0D0D0D66',
    fontSize: fontSize.size12,
    paddingBottom: '10%',
    ...fonts.t_r,
    alignSelf: 'flex-start',
    paddingLeft: '5%',
    width: '60%',
    flex: 1,
  },
  horizontalCardContainer: {
    marginBottom: '15%',
    marginLeft: 8,
    marginRight: 8,
    width: width * 0.43,
  },
  horizontalCard: {
    borderRadius: 22,
    backgroundColor: '#ffffff',
    shadowColor: '#000000',
    elevation: 4,
    shadowOpacity: 0,
    shadowRadius: 2,
    shadowOffset: {width: 5, height: 5},
  },
  centeredContent: {
    alignSelf: 'center',
    padding: '2%',
  },
  horizontalTitle: {
    color: '#0D0D0D',
    fontSize: fontSize.size14,
    paddingTop: 2,
    paddingBottom: 8,
    width: '90%',
    marginLeft: '5%',
  },
  horizontalDescription: {
    color: '#0D0D0D66',
    fontSize: fontSize.size12,
    paddingTop: 3,
    paddingBottom: 20,
    ...fonts.t_r,
    width: '90%',
    marginLeft: '5%',
  },
});
