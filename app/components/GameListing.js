import { useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { StyleSheet, Image, Text, View, Pressable } from 'react-native';
import { useFonts, Montserrat_700Bold, Montserrat_400Regular } from '@expo-google-fonts/montserrat';
import { Link, useLocalSearchParams } from 'expo-router';
import { TouchableOpacity } from 'react-native-gesture-handler';

function GameListing(props) {

    const params = useLocalSearchParams();

    const [activeGame, setActiveGame] = useState({});

    useEffect(() => {
      AsyncStorage.getItem('games').then(value => {
        let games = JSON.parse(value);
        const currentGame = games.filter(singleGame => singleGame.id == props.id);

        setActiveGame(currentGame[0]);
      });
    }, [])

    const removeIcon = require('../pictures/remove.png');

    let [fontsLoaded, fontError] = useFonts({
      Montserrat_700Bold,
      Montserrat_400Regular
    });

    if (!fontsLoaded && !fontError) {
      return null;
    }



  return (
    <View>
      <View style={styles.container}>
        <View style={styles.tools}>
          <TouchableOpacity onPress={() => props.deleteGame(props.id)}>
            <Image style={styles.removeIcon} source={removeIcon} />
          </TouchableOpacity>
        </View>
        <Link style={{width: '100%'}} href={{
          pathname: "game",
          params: {
            game: JSON.stringify(activeGame)
          }

        }} asChild>
          <Pressable>
            <Text style={styles.title}>{props.title}</Text>
            <Text style={styles.saldoText}>{props.saldoText}</Text>
            <Text style={styles.saldoValue}>{props.saldo}</Text>
          </Pressable>
        </Link>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 20,
    paddingLeft: 20,
    paddingRight: 20,
    paddingTop: 15,
    backgroundColor: '#fff',
    shadowColor: "rgba(0, 0, 0, 0.1)",
    shadowOffset: {
        width: 0,
        height: 0
    },
    shadowRadius: 4,
    borderRadius: 7,
    shadowOpacity: 1,
    height: 105
  },
  rightCol: {
    flex: 1,
    paddingTop: 10,
    paddingRight: 20
  },
  tools: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    paddingBottom: 15,
  },
  removeIcon: {
    marginLeft: 10,
    width: 15,
    height: 19,
    marginTop: -3
   },
   editIcon: {
    width: 18,
    height: 18,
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
  avatar: {
    width: 80,
    height: 80
  }
});

export default GameListing;
