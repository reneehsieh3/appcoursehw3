import { View, Image, Text, StyleSheet } from 'react-native';

export default function Footer() {
    return (
        <View style={styles.footer}>
            <View style={{ alignItems: 'center', width: 120  }}>
            <Image source={require('../images/icon_home_actived.png')} style={{ width: 24, height: 24}} />
            <Text style={styles.text}>Home</Text>
             </View>
            
            <View style={{ alignItems: 'center', width: 120 }}>
            <Image source={require('../images/icon_nav_bookmark.png')} style={{ width: 24, height: 24}} />
            <Text style={styles.text}>Wishlist</Text>
            </View>

            <View style={{ alignItems: 'center' , width: 120}}  >
            <Image source={require('../images/icon_mybook.png')} style={{ width: 24, height: 24}} />
            <Text style={styles.text}>My books</Text>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    footer: {
        height: 56,
        flexDirection: 'row',
        justifyContent: 'space-around',
        alignItems: 'center',   
        backgroundColor: '#ffffff',
        paddingTop: 15,
        boxShadow: '0px -2px 4px rgba(0, 0, 0, 0.1)',

    },
    text: {
        fontSize: 12,
        color: "#131313",
        marginTop: 4,
    }
})