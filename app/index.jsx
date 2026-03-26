
import { View, StyleSheet, FlatList } from 'react-native';
import { books } from '../data/books';
import PopularSection from '../components/popularSection';
import NewestSection from '../components/newestSection';
import Header from '../components/header';
import { SafeAreaView } from 'react-native-safe-area-context';
import Footer from '../components/footer';

const popularBooks = books.slice(0, 3);
const newestBooks = books.slice(3, 6);

const sections = [
    { title: 'Popular Books', Component: <PopularSection book_data={popularBooks}/> },
    { title: 'Newest Books', Component: <NewestSection book_data={newestBooks}/> },
  ];  

export default function BookListScreen() {
  
  
 
  return (
    <SafeAreaView style={styles.container}>
      <Header/>
      <FlatList
        data={sections}
        renderItem={({ item }) => (
          <View>
            {item.Component}
          </View>
        )}
        keyExtractor={(item) => item.title}
      />
      <Footer/>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  scrollContent: {
    paddingBottom: 20,
  },
  
});

