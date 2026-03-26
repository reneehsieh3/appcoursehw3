// app/diary/[id].jsx
import { View, Text , Image, StyleSheet} from "react-native";
import { useLocalSearchParams } from "expo-router";
import { books } from "../../data/books";
import Footer from "../../components/footer";


export default function Book() {
  const { id } = useLocalSearchParams();
  const book = books.find((b) => b.id === id);

  return (
    <View style={{ flex: 1, backgroundColor: '#ffffff'}}>
    <View style={{  padding: 40, backgroundColor: '#ffffff' }}>

      <Image
        source={ book.image }
        style={{ width: 210, height: 300, marginBottom: 20, alignSelf: 'center' }}
      />

      <Text style={{ fontSize: 24, fontWeight: 'bold', marginBottom: 10,alignSelf: 'center' }}>
        {book.title}
      </Text>

      <Text style={{ fontSize: 14, color: '#666666', alignSelf: 'center' }}>
        {book.author}
      </Text>

      <View style={{ alignItems: 'center', marginTop: 10, justifyContent: 'space-around' }}>
        <View style={styles.starRow}>
              {[...Array(5)].map((_, index) => (
                <Image
                  key={index}
                  source={index < book.score ? require('../../images/icon_star_filled.png') : require('../../images/icon_star_empty.png') }
                  style={styles.star}
                />
              ))}
        </View>
        <Text> {book.score}.0 / 5.0</Text>
      </View>

      <View style={{ marginTop: 20 }}>
        <Text>
          {book.description}
        </Text>
      </View>

      <Text style={{ marginTop: 20, color: '#ffffff', fontWeight: 'bold', backgroundColor: '#6200EE', padding: 10, borderRadius: 5, textAlign: 'center',marginLeft:75, marginRight:75 }}>
        Buy Now for ${book.price}
      </Text>

    </View>
    
    <Footer/>
    </View>
  );
}

const styles = StyleSheet.create({

  

  starRow: {
    flexDirection: 'row',
    marginBottom: 10,

  },
  star: {
    width: 20,
    height: 20,
    marginRight: 5,
  },
});  
