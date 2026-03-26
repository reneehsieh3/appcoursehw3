import { View, Text, Image, FlatList, StyleSheet, Pressable } from 'react-native';
import { router } from 'expo-router';

export default function NewestSection({ book_data }) {
  return (
    <View style={{ marginBottom: 20 }}>
      <Text style={styles.NB}>Newest Books</Text>
      
      <FlatList
        data={book_data}
        horizontal
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
        
          <View key={item.id} style={{ padding:5, backgroundColor: '#fff', borderRadius: 5, marginRight: 10 }}>
            <Pressable 
              onPress={() => {
                router.push({
                  pathname:"book/[id]",
                  params: { id: item.id },
                 });
              
                }}
              >
              <Image source={ item.image } style={{width: 140, height: 200 }} />
            </Pressable>
            <View style={styles.starRow}>
              {[...Array(5)].map((_, index) => (
                <Image
                  key={index}
                  source={index < item.score ? require('../images/icon_star_filled.png') : require('../images/icon_star_empty.png') }
                  style={styles.star}
                />
              ))}
            </View>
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
  NB:{
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
    color: "#000000",
    marginLeft: 20,
    marginTop: 5,
  },
   bookname:{
    fontSize: 16,
    fontWeight: 'medium',
    marginTop: 12,
    marginBottom: 5,
    color: "#131313",
  },
  author:{
    fontSize: 12,
    color: "#666666",
  },

  starRow: {
    flexDirection: 'row',
    marginTop: 15,
  },

  star: {
    width: 20,
    height: 20,
    marginRight: 2,
  },
})
