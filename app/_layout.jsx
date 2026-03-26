import { Stack, router } from 'expo-router';
import { TouchableOpacity, View, Image } from 'react-native';

export default function RootLayout() {

  return (
    <Stack>
      <Stack.Screen name="index" options={{ headerShown: false }}/>
      <Stack.Screen 
      name="book/[id]"
      options={{
        title:' ',
        headerLeft: () => (
          <TouchableOpacity onPress={() => router.back()}>
            <View style>
              <Image source={require('../images/icon_back.png')} style={{ width: 24, height: 24 }} />
            </View>
          </TouchableOpacity>
        ),
        headerRight: () => (
          <TouchableOpacity onPress={() => require('../images/icon_bookmark_actived.png')}>
            <View style>
              <Image source={require('../images/icon_bookmark.png')} style={{ width: 24, height: 24 }} />
            </View>
          </TouchableOpacity>
        ),
      }


  
      } />
    </Stack>
  );
}
