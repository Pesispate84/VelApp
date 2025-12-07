import { StyleSheet, Image, Text, View } from 'react-native';
import { useFonts, Montserrat_700Bold, Montserrat_400Regular } from '@expo-google-fonts/montserrat';
import { Link } from 'expo-router';
import { TouchableOpacity } from 'react-native-gesture-handler';
import AsyncStorage from '@react-native-async-storage/async-storage';

function PlayerListing(props) {

    const avatar = require('../pictures/avatar.png');
    const editIcon = require('../pictures/edit.png');
    const removeIcon = require('../pictures/remove.png');

    let [fontsLoaded, fontError] = useFonts({
      Montserrat_700Bold,
      Montserrat_400Regular
    });

    if (!fontsLoaded && !fontError) {
      return null;
    }

  return (
    <View style={styles.container}>
      <View style={styles.imgContainer}>
        <Image
          source={ props.img ? {
            uri: props.img
          } : avatar}
          style={styles.img}
        />
      </View>
      <View style={styles.rightCol}>
        <View style={styles.tools}>
            <Link style={styles.editContainer} href={{
              pathname: "/editplayer",
              params: {
                id: props.id,
                img: props.img ? props.img : '',
                title: props.title ? props.title : '',
                saldo: props.saldo ? props.saldo : ''
              },
            }}>
              <Image style={styles.editIcon} source={editIcon} />
            </Link>
            <TouchableOpacity onPress={() => props.deletePlayer(props.id)}>
              <Image style={styles.removeIcon} source={removeIcon} />
            </TouchableOpacity>
        </View>
        <Text style={styles.title}>{props.title}</Text>
        <Text style={styles.saldoText}>{props.saldoText}</Text>
        <Text style={styles.saldoValue}>{props.saldo}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 20,
    backgroundColor: '#fff',
    shadowColor: "rgba(0, 0, 0, 0.1)",
    shadowOffset: {
        width: 0,
        height: 0
    },
    shadowRadius: 4,
    borderRadius: 7,
    shadowOpacity: 1
  },
  imgContainer: {
    padding: 20,
  },
  rightCol: {
    flex: 1,
    paddingTop: 10,
    paddingRight: 20
  },
  tools: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  removeIcon: {
    marginLeft: 10,
    width: 15,
    height: 19
   },
   editIcon: {
    width: 18,
    height: 18,
   },
   editContainer: {
    marginTop: 2.5
   },
  title: {
    fontFamily: "Montserrat_700Bold",
    fontSize: 20,
    fontStyle: "normal",
    color: "#111111",
    paddingBottom: 10
  },
  saldoText: {
    fontFamily: "Montserrat_400Regular",
    fontSize: 12,
    fontStyle: "normal",
    color: "#111111"
  },
  saldoValue: {
    fontFamily: "Montserrat_400Regular",
    fontSize: 16,
    fontStyle: "normal",
    color: "#111111"
  },
  img: {
    width: 80,
    height: 80,
    overflow: 'hidden',
    borderRadius: 100
  }
});

export default PlayerListing;
