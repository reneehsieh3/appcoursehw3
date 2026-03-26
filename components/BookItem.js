import React from "react";
import { View, Text, StyleSheet, Pressable, Image } from "react-native";
import { useRouter } from 'expo-router';

export default function BookItem({ book }) {

  const router = useRouter();
  return (
    <Pressable
    onPress={() => {
      router.push({
        pathname: `/book/${book.id}`,
        params: { title: book.title, author: book.author, image: book.image }
      });
    }}
      style={({ pressed }) => ({
        backgroundColor: pressed ? "#ddd" : "#fff", // 點擊時變灰色
        borderRadius: 12,
        padding: 16,
        marginBottom: 12,
        shadowColor: "#000",
        shadowOffset: {
          width: 0,
          height: 2,
        },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
        opacity: pressed ? 0.7 : 1,
      })}
    >
      <Image
        source={{ uri: book.image }}
        style={{ width: '100%', height: 200, marginBottom: 20 }}
      />
      <View style={styles.content}>
        {book.title}
        <Text style={styles.title} numberOfLines={1}>
          {book.title}
        </Text>

        {/* 作者 */}
        <Text style={styles.author}>{book.author}</Text>

        {/* 內容預覽
        <Text style={styles.preview} numberOfLines={2}>
          {book.description}
        </Text> */}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  content: {
    flex: 1,
  },
  image: {
    width: '100%',
    height: 200,
    marginBottom: 20,
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333333",
    marginBottom: 8,
  },
  date: {
    fontSize: 12,
    color: "#999999",
    marginBottom: 8,
  },
});
