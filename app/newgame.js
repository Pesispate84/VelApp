//This is the main interaction page when game has started.
//Page should include inserting, counting and clearing scores. Also the gamelog here? so scrollable page?
//Also a button to go back to home page.

import { View, Text, StyleSheet, Image, ScrollView, Alert } from 'react-native';
import { useState, useEffect } from 'react';
import { StatusBar } from 'expo-status-bar';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFonts, Montserrat_700Bold, Montserrat_400Regular } from '@expo-google-fonts/montserrat';
import { TextInput } from 'react-native-paper';
import BackButton from './buttons/back'; //back arrow button
import ForwardButton from './buttons/forward'; //forward arrow button
import { useRouter, useLocalSearchParams } from 'expo-router';
import AddPlayer from './buttons/add';
import { Link } from 'expo-router';
import 'react-native-get-random-values';
import { v4 as uuid } from 'uuid';

import StartGameButton from './buttons/startgame';
import PlayerListing from './components/PlayerListing';
import { TouchableOpacity } from 'react-native-gesture-handler';

const NewGamePage = () => {

	const params = useLocalSearchParams();

	const [gameDetails, setGameDetails] = useState({
		id: uuid(),
		gameName: '',
		players: []
	});

    const backArrow = require('./pictures/back-arrow.png');
    const forwardArrow = require('./pictures/forward-arrow.png');

	useEffect(() => {

		AsyncStorage.getItem('games').then(value => {
			const games = JSON.parse(value);

			if (!games) {
				AsyncStorage.setItem('games', JSON.stringify([]));
			}
		});

		AsyncStorage.getItem('tempGame').then(value => {
			const tempGame = JSON.parse(value);

			if (tempGame) {
				setGameDetails({
					...gameDetails,
					id: tempGame.id,
					gameName: tempGame.gameName,
					players: tempGame.players
				})
			}
		});
    }, [])

    let [fontsLoaded, fontError] = useFonts({
      Montserrat_700Bold,
      Montserrat_400Regular
    });

    if (!fontsLoaded && !fontError) {
      return null;
    }

	const router = useRouter();

	const handleBackButtonPress = () => {
		//go to screen home
		router.replace('/home')
	}

	const handleNewPlayerTap = () => {
		AsyncStorage.setItem('tempGame', JSON.stringify(gameDetails));
	}

	const handleStartGamePressed = () => {

		if (gameDetails.gameName != '' && gameDetails.players.length > 1) {
			AsyncStorage.getItem('games').then(value => {
				const games = JSON.parse(value);

				AsyncStorage.getItem('tempGame').then(tempValue => {
					games.push(JSON.parse(tempValue));
					AsyncStorage.setItem('games', JSON.stringify(games));

					setGameDetails({
						id: uuid(),
						gameName: '',
						players: []
					});

					AsyncStorage.removeItem('tempGame');

					// navigate to active game screen
					router.replace('/game');
				});
			});
		} else {
			Alert.alert('Täytä kaikki tiedot', 'Syötä pelille nimi ja vähintään 2 pelaajaa.', [
				{text: 'OK'}
			]);
		}
	}

	const handleDeletePlayer = (id) => {
		Alert.alert('Haluatko varmasti poistaa pelaajan?', 'Pelaajaa ei voi palauttaa.', [
            {
                text: 'Peruuta',
                style: 'cancel',
            },
            {text: 'Poista', onPress: () => {
                const updatedPlayers = gameDetails.players.filter(singlePlayer => singlePlayer.id !== id);

				setGameDetails({
					...gameDetails,
					players: updatedPlayers
				});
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
			<ScrollView style={styles.content} automaticallyAdjustKeyboardInsets={true}>
				<View style={{paddingBottom: 80}}>
					<Text style={styles.heading1}>
						Aloita uusi peli
					</Text>
					<TextInput
						label="Pelin nimi"
						mode="outlined"
						value={gameDetails.gameName}
						onChangeText={nimi => {
							setGameDetails({
								...gameDetails,
								gameName: nimi
							});
						}}
						style={styles.formField}
						outlineColor='rgba(17, 17, 17, 1.0)'
						activeOutlineColor='rgba(17, 17, 17, 1.0)'
					/>
					<Text style={styles.helperText}>
						Aseta pelillesi nimi
					</Text>
					<Text style={styles.heading2}>
						Pelaajat
					</Text>
					{gameDetails.players.length > 0 ? gameDetails.players.map(player => {

						return <PlayerListing deletePlayer={handleDeletePlayer} key={player.id} id={player.id} title={player.playerName} saldoText="Alkusaldo" saldo={player.initialBalance} img={player.imgUrl} />
					}) : <Text>Ei pelaajia</Text>}
					<Link onPress={() => handleNewPlayerTap()} style={{alignSelf: 'center'}} href="/addplayer">
						<View style={styles.linkRow}>
							<Text style={styles.link}>Lisää uusi pelaaja</Text>
							<Image
							source={forwardArrow}
							style={{width: 16, height: 15}}
							/>
						</View>
					</Link>
					<Text style={styles.textBold}>TAI</Text>
					<StartGameButton
					style={styles.btnContainer}
					onPress={() => {
						handleStartGamePressed();
					}}
					>
						<View style={styles.btnStyles}>
						<Text style={styles.btnTextBig}>Aloita peli</Text>
						</View>
					</StartGameButton>
				</View>
			</ScrollView>
		</View>
	);



};

const styles=StyleSheet.create({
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

export default NewGamePage;