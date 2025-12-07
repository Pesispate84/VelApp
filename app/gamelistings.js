import { useState, useEffect } from 'react';
import { StatusBar } from 'expo-status-bar';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { StyleSheet, Text, View, Image, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { useFonts, Montserrat_700Bold, Montserrat_400Regular } from '@expo-google-fonts/montserrat';
import { Button } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';

import GameListing from './components/GameListing';

const GameListings = () => {

    const params = useLocalSearchParams();

    const [gamesState, setGamesState] = useState([]);

    useEffect(() => {
        AsyncStorage.getItem('games').then(value => {
            const games = JSON.parse(value);

            if (games && Array.isArray(games)) {
                setGamesState(games);            }
            });

    }, [])

    const backArrow = require('./pictures/back-arrow.png');

    let [fontsLoaded, fontError] = useFonts({
      Montserrat_700Bold,
      Montserrat_400Regular
    });

    if (!fontsLoaded && !fontError) {
      return null;
    }

    const router = useRouter();

    const handleHomePress = () => {
        router.replace('/home');
    };
    const handleGamePress = () => {
        router.replace('/game');
    };

    const handleDeleteGame = (id) => {

        Alert.alert('Haluatko varmasti poistaa pelin?', 'Peliä ja sen tuloksia ei voi palauttaa poiston jälkeen.', [
            {
                text: 'Peruuta',
                style: 'cancel',
            },
            {text: 'Poista', onPress: () => {
                const updatedGames = gamesState.filter(singleGame => singleGame.id !== id);

                setGamesState(updatedGames);

                AsyncStorage.setItem('games', JSON.stringify(updatedGames));
            }},
        ]);
	}

    return (
        <View style={styles.container}>
            <StatusBar style="dark" />
            <View style={styles.headerContainer}>
                <TouchableOpacity onPress={() => {
						 //go back
            			router.replace('/home');
					}} style={styles.row}>
                    <Image style={{width: 18, height: 17}} source={backArrow} />
                    <Text style={styles.backlink}>Takaisin</Text>
                </TouchableOpacity>
            </View>
            <ScrollView style={styles.content}>
                <View style={{paddingBottom: 80}}>
                    <Text style={styles.heading1}>
                        Pelit
                    </Text>
                    {gamesState.length > 0 ? gamesState.map(game => {
                        return <GameListing deleteGame={handleDeleteGame} id={game.id} key={game.id} title={game.gameName} />
                    }) : <Text style={{fontSize: 20, fontFamily: "Montserrat_400Regular",}}>Ei pelejä luotuna. Luo uusi palaamalla takaisin ja painamalla pelin aloituksen painiketta.</Text>}
                </View>
            </ScrollView>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        backgroundColor: '#C2FFEF',
        flex: 1
    },
    headerContainer: {
        height: 110,
        backgroundColor: '#95F9EF',
        justifyContent: 'flex-end',
        alignItems: 'flex-start'
    },
    backlink: {
        fontFamily: "Montserrat_400Regular",
        fontSize: 20,
        fontStyle: "normal",
        textAlign: "center",
        color: "#111111",
        textDecorationLine: 'underline',
        paddingLeft: 10
    },
    row: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        paddingBottom: 25,
        paddingLeft: 20
    },
    content: {
        paddingTop: 40,
        paddingBottom: 40,
        paddingLeft: 20,
        paddingRight: 20,
        flex: 1
    },
    heading1: {
        fontFamily: "Montserrat_700Bold",
        fontSize: 36,
        fontStyle: "normal",
        color: "#111111",
        paddingBottom: 40
    },
    formField: {
        backgroundColor: '#C2FFEF',
        fontFamily: "Montserrat_400Regular",
    },
    helperText: {
        marginLeft: 15,
        marginTop: 5,
        fontFamily: "Montserrat_400Regular",
        fontSize: 12,
        fontStyle: "normal",
        color: "#49454F"
    },
    heading2: {
        fontFamily: "Montserrat_700Bold",
        fontSize: 24,
        fontStyle: "normal",
        color: "#111111",
        paddingTop: 20
    },
    link: {
        fontFamily: "Montserrat_400Regular",
        fontSize: 20,
        fontStyle: "normal",
        textAlign: "center",
        color: "#111111",
        textDecorationLine: 'underline',
        paddingRight: 10
    },
    linkRow: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        paddingTop: 40
    },
    textBold: {
        fontFamily: "Montserrat_700Bold",
        fontSize: 20,
        fontStyle: "normal",
        textAlign: "center",
        color: "#111111",
        paddingTop: 20,
        paddingBottom: 20,
    },
    btnContainer: {
        height: 72,
        width: 241,
        alignSelf: 'center',
    },
    btnStyles: {
        borderRadius: 100,
        overflow: 'hidden',
        backgroundColor: "#41E2BA",
        alignSelf: 'center',
        width: 241,
        height: 72,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        textAlign: 'center'
    },
    btnTextBig: {
        fontFamily: 'Montserrat_700Bold',
        fontSize: 20,
        fontStyle: "normal",
        color: "#111111",
        width: 241,
        textAlign: 'center',
        textTransform: 'uppercase'
    },
});

export default GameListings;