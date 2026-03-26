import { View, Text, Image, FlatList, StyleSheet } from 'react-native';

export default function PopularSection({ book_data }) {
  return (
    <View style={{ marginBottom: 20 }}>
      <Text style={styles.PB}>Popular Books</Text>
      <FlatList
        data={book_data}
        horizontal
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View key={item.id} style={{ padding: 5, backgroundColor: '#fff', borderRadius: 5, marginRight: 10 }}>
            <Image source={ item.image } style={{ width: 140, height: 200 }} />
            <Text style={styles.bookname}>{item.title}</Text>
            <Text style={styles.author}>{item.author}</Text>
          </View>
        )}
        showsHorizontalScrollIndicator={false}
        style={{ marginLeft: 15 }}
      />
      
    </View>
  );
}

const styles = StyleSheet.create({
  PB:{
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
    color: "#000000",
    marginLeft: 20,
    marginTop: 5,
  },
  bookname:{
    fontSize: 16,
    fontWeight: 'SemiBold',
    marginTop: 12,
    marginBottom: 5,
    color: "#131313",
  },
  author:{
    fontSize: 12,
    color: "#666666",
  }
  
})