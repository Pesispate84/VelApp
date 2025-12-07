//This is the main interaction page when game has started.
//Page should include inserting, counting and clearing scores. Also the gamelog here? so scrollable page?
//Also a button to go back to home page.

import { View, Text, StyleSheet, Image, ScrollView, Alert} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFonts, Montserrat_700Bold, Montserrat_400Regular, Montserrat_500Medium } from '@expo-google-fonts/montserrat';
import { TextInput, DataTable } from 'react-native-paper';
import { useRouter, useLocalSearchParams } from 'expo-router';
import AddPlayer from './buttons/add';
import { Link } from 'expo-router';

import StartGameButton from './buttons/startgame';
import Player from './components/Player';
import { TouchableOpacity } from 'react-native-gesture-handler';

const Game = () => {

	const params = useLocalSearchParams();

	const [gameDetails, setGameDetails] = useState({
		id: '',
		gameName: '',
		players: [],
		game: []
	});

	const [activeRound, setActiveRound] = useState({})
    const backArrow = require('./pictures/back-arrow.png');
    const forwardArrow = require('./pictures/forward-arrow.png');

	useEffect(() => {

		AsyncStorage.getItem('games').then(value => {
			const games = JSON.parse(value);

			const latestGame = games.length - 1;

			const activeGame = params.game ? JSON.parse(params.game) : games[latestGame];

			setGameDetails({
					...gameDetails,
					id: activeGame.id,
					gameName: activeGame.gameName,
					players: activeGame.players,
					game: activeGame.game ? activeGame.game : []
				})
			});

    }, [])

    let [fontsLoaded, fontError] = useFonts({
      Montserrat_700Bold,
      Montserrat_400Regular,
	  Montserrat_500Medium
    });

    if (!fontsLoaded && !fontError) {
      return null;
    }

	const router = useRouter();
	const handleBackButtonPress = () => {
		//go to screen home
		router.replace('/home')
	}

	const handleSaveResultsTap = () => {
		const gameDetailsCopy = { ...gameDetails };
		const activeRoundCopy = { ...activeRound };

		gameDetailsCopy.players.forEach((player, idx) => {
			if (!activeRoundCopy.hasOwnProperty(idx) || activeRoundCopy[idx] == '' || activeRoundCopy[idx] == '-0' || typeof activeRoundCopy[idx] == 'undefined') {
				activeRoundCopy[idx] = '0';
				player.activeRound = '0';
			}

			player.initialBalance = Number(player.initialBalance) + Number(player.activeRound);
			player.initialBalance = player.initialBalance.toString();

			player.activeRound = '0';
			player.isNegative = false;
		});

		gameDetailsCopy.game.push(activeRoundCopy);

		setGameDetails(gameDetailsCopy);

		AsyncStorage.getItem('games').then(games => {
			const oldGames = JSON.parse(games);

			const newGames = oldGames.map(game => {
				if (game.id == gameDetails.id) {
					game = gameDetailsCopy;
				}

				return game;
			});

			AsyncStorage.setItem('games', JSON.stringify(newGames));
		});

		setActiveRound({});

	}

	const handleResetPlayerBalance = (id) => {
		const updatedPlayers = gameDetails.players.map(singlePlayer => {
			if (singlePlayer.id == id) {
				return {
					...singlePlayer,
					initialBalance: '0'
				};
			}

			return singlePlayer
		});

		const updatedGameDetails = {
			...gameDetails,
			players: updatedPlayers
		};

		AsyncStorage.getItem('games').then(games => {
			const oldGames = JSON.parse(games);

			const newGames = oldGames.map(game => {
				if (game.id == gameDetails.id) {
					game = updatedGameDetails;
				}

				return game;
			});

			AsyncStorage.setItem('games', JSON.stringify(newGames));
		});

		setGameDetails(updatedGameDetails);
	}

	const setPelaajaSaldo = (id, newVal) => {
		const updatedPlayers = gameDetails.players.map(singlePlayer => {
			if (singlePlayer.id == id) {
				return {
					...singlePlayer,
					initialBalance: newVal
				};
			}

			return singlePlayer
		});

		const updatedGameDetails = {
			...gameDetails,
			players: updatedPlayers
		};

		AsyncStorage.getItem('games').then(games => {
			const oldGames = JSON.parse(games);

			const newGames = oldGames.map(game => {
				if (game.id == gameDetails.id) {
					game = updatedGameDetails;
				}

				return game;
			});

			AsyncStorage.setItem('games', JSON.stringify(newGames));
		});

		setGameDetails(updatedGameDetails);
	}


	return (
		<View style={styles.container}>
			<StatusBar style="dark" />
			<View style={styles.headerContainer}>
				<TouchableOpacity onPress={() => {
						 //go back
            			router.replace('/gamelistings');
					}} style={styles.row}>
					<Image style={{width: 18, height: 17}} source={backArrow} />
					<Text style={styles.backlink}>Takaisin</Text>
				</TouchableOpacity>
			</View>
			<ScrollView style={styles.content} automaticallyAdjustKeyboardInsets={true}>
				<View style={{paddingBottom: 80}}>
					<Text style={styles.heading1}>
						{gameDetails.gameName}
					</Text>
					<Text style={styles.heading2}>
						Syötä tuloksia
					</Text>
					{gameDetails.players.length > 0 ? gameDetails.players.map((player, idx) => {
						return <View key={player.id} style={styles.inputRow}>
							<TextInput
								label={player.playerName}
								placeholder="Kierroksen tulos"
								mode="outlined"
								value={player.activeRound}
								onChangeText={activeRoundPoints => {

									let gameDetailsCopy = {...gameDetails};
									const numericValue = activeRoundPoints.replace(/[^0-9.]/g, '');

									if ((numericValue.match(/\./g) || []).length > 1) {
										Alert.alert('Virhe', 'Syötä kierroksen tulos muodossa 0.0');
										return;
									} else {
										activeRoundPoints = numericValue;
									}


									if (activeRoundPoints != '0') {
										activeRoundPoints = activeRoundPoints.replace(/^0+/, '');
									}

									if (gameDetailsCopy.players[idx].isNegative && gameDetailsCopy.players[idx].activeRound != '0') {
										if (!activeRoundPoints.startsWith('-')) {
											activeRoundPoints = '-' + activeRoundPoints;
										}
									} else {
										if (activeRoundPoints.startsWith('-')) {
											activeRoundPoints = activeRoundPoints.substring(1);
										}

										if (gameDetailsCopy.players[idx].isNegative) {
											activeRoundPoints = '-' + activeRoundPoints;
										}
									}

									gameDetailsCopy.players[idx].activeRound = activeRoundPoints;

									setGameDetails(gameDetailsCopy);

									setActiveRound((prevRound) => ({
										...prevRound,
										[idx]: activeRoundPoints
									}));
								}}
								keyboardType="number-pad"
								style={styles.formField}
								outlineColor='rgba(17, 17, 17, 1.0)'
								activeOutlineColor='rgba(17, 17, 17, 1.0)'
							/>
							<TouchableOpacity onPress={() => {
								let gameDetailsCopy = {...gameDetails};
								gameDetailsCopy.players[idx].isNegative = !gameDetailsCopy.players[idx].isNegative;

								if (gameDetailsCopy.players[idx].isNegative && gameDetailsCopy.players[idx].activeRound != '0') {
									if (gameDetailsCopy.players[idx].activeRound && !gameDetailsCopy.players[idx].activeRound.startsWith('-')) {
										gameDetailsCopy.players[idx].activeRound = '-' + gameDetailsCopy.players[idx].activeRound;
									}

								} else {
									if (gameDetailsCopy.players[idx].activeRound && gameDetailsCopy.players[idx].activeRound.startsWith('-')) {
										gameDetailsCopy.players[idx].activeRound = gameDetailsCopy.players[idx].activeRound.substring(1);
									}
								}

								if (gameDetailsCopy.players[idx].activeRound && gameDetailsCopy.players[idx].activeRound != '0') {
									gameDetailsCopy.players[idx].activeRound = gameDetailsCopy.players[idx].activeRound.replace(/^0+/, '');
								}

								setGameDetails(gameDetailsCopy);

								setActiveRound((prevRound) => ({
									...prevRound,
									[idx]: gameDetailsCopy.players[idx].activeRound
								}));
							}} style={styles.label(player.isNegative)}>
								<Text style={styles.negativeText}>-</Text>
							</TouchableOpacity>
						</View>
					}) : <Text>Ei pelaajia</Text>}
					<StartGameButton
					style={styles.saveBtnContainer}
					onPress={() => {
						handleSaveResultsTap();
					}}
					>
						<View style={styles.saveBtnStyles}>
						<Text style={styles.btnTextBig}>Tallenna tulokset</Text>
						</View>
					</StartGameButton>
					<Text style={styles.heading2}>
						Sijoitukset
					</Text>
					{gameDetails.players.length > 0 ? gameDetails.players.map((player, idx) => {
						return <Player
								title={player.playerName}
								key={player.id + player.initialBalance}
								id={player.id}
								saldoText="Saldo"
								img={player.imgUrl}
								resetBalance={handleResetPlayerBalance}
								pelaajanSaldo={player.initialBalance}
								onSaldoChange={(newSaldo) => setPelaajaSaldo(player.id, newSaldo)}
								>
									{player.initialBalance}
								</Player>
					}) : <Text>Ei pelaajia</Text>}
					<Text style={styles.lapHeading}>
						Viimeisimmät kierrokset
					</Text>
					<DataTable style={styles.table}>
						<DataTable.Header>
							{gameDetails.players.length > 0 ? gameDetails.players.map(player => {
								return <DataTable.Title key={player.id} textStyle={styles.tableHeading}>{player.playerName}</DataTable.Title>
							}) : <Text>Ei pelaajia</Text>}
						</DataTable.Header>

						{gameDetails.game.length > 0 ? gameDetails.game.filter((item, idx) => (idx + 1) > (gameDetails.game.length - 5)).map((round, idx) => {
								return <DataTable.Row key={idx} style={styles.tableRow}>
										{ Object.entries(round).map(([key, value]) => {
											return <DataTable.Cell key={key} textStyle={styles.tableCell}>{ value }</DataTable.Cell>
										})}
								</DataTable.Row>
						}) : <Text>Ei kierroksia</Text>}

					</DataTable>
					<Link style={{alignSelf: 'center'}} href="/allrounds">
						<View style={styles.linkRow}>
							<Text style={styles.link}>Näytä kaikki</Text>
							<Image
							source={forwardArrow}
							style={{width: 16, height: 15}}
							/>
						</View>
					</Link>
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
		marginBottom: 10,
		flex: 1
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
		paddingBottom: 20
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
	saveBtnContainer: {
		height: 72,
		width: 280,
		marginTop: 35,
		marginBottom: 35,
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
	saveBtnStyles: {
		borderRadius: 100,
		overflow: 'hidden',
		backgroundColor: "#41E2BA",
		alignSelf: 'center',
		width: 280,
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
	lapHeading: {
		fontFamily: "Montserrat_700Bold",
		fontSize: 24,
		fontStyle: "normal",
		color: "#111111",
		paddingBottom: 40,
		paddingTop: 40
	},
	table: {
		backgroundColor: '#fff',
		borderRadius: 7,
		shadowColor: "rgba(0, 0, 0, 0.1)",
		shadowOffset: {
			width: 0,
			height: 0
		},
		shadowRadius: 4,
		shadowOpacity: 1
	},
	tableHeading: {
		fontFamily: "Montserrat_700Bold",
		fontSize: 16,
		fontStyle: "normal",
		textAlign: "center",
		color: "#111111",
		width: '100%'
	},
	tableCell: {
		fontFamily: "Montserrat_500Medium",
		fontSize: 12,
		fontStyle: "normal",
		textAlign: "center",
		color: "#111111",
		width: '100%'
	},
	tableRow: {
		borderColor: '#111',
		borderTopWidth: 1
	},
	inputRow: {
		flexDirection: 'row',
	},
	negativeBtn: {
		marginTop: 15,
		marginLeft: 10,
		paddingLeft: 10,
		paddingRight: 10,
		borderRadius: 100,
		overflow: 'hidden',
		backgroundColor: "#41E2BA",
		alignSelf: 'center',
		display: 'flex',
		justifyContent: 'center',
		alignItems: 'center',
		textAlign: 'center',
		zIndex: 99
	},
	negativeText: {
		fontSize: 25
	},
	label: (isNegative) => {
		const bgColor = isNegative ? '#41E2BA' : '#C9EAE2';

		return {
			marginTop: 15,
			marginLeft: 10,
			paddingLeft: 10,
			paddingRight: 10,
			borderRadius: 100,
			overflow: 'hidden',
			backgroundColor: bgColor,
			alignSelf: 'center',
			display: 'flex',
			justifyContent: 'center',
			alignItems: 'center',
			textAlign: 'center',
			zIndex: 99
		}
	}
});

export default Game;