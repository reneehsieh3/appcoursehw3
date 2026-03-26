import { View, Image, StyleSheet } from 'react-native';

export default function Header() {
    return (
        <View style={styles.header}>
        <Image source={require('../images/icon_menu.png')} style={{ width:24, height:24}}/> 
        <Image source={require('../images/icon_search.png')} style={{ width:24, height:24}}/>
        </View>
    );
}

const styles = StyleSheet.create({
    header: {

        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginLeft: 20,
        marginRight: 20,
        marginTop: 20,
        marginBottom: 10,
    },
})