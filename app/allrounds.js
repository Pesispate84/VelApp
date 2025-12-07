//This is the main interaction page when game has started.
//Page should include inserting, counting and clearing scores. Also the gamelog here? so scrollable page?
//Also a button to go back to home page.

import { View, Text, Image, StyleSheet, ScrollView } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFonts, Montserrat_700Bold, Montserrat_400Regular, Montserrat_500Medium } from '@expo-google-fonts/montserrat';
import { DataTable } from 'react-native-paper';
import { useRouter, useLocalSearchParams } from 'expo-router';

import { TouchableOpacity } from 'react-native-gesture-handler';

const AllRounds = () => {

	const params = useLocalSearchParams();

	const [gameDetails, setGameDetails] = useState({
		id: '',
		gameName: '',
		players: [],
		game: []
	});

    const backArrow = require('./pictures/back-arrow.png');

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

	return (
		<View style={styles.container}>
			<StatusBar style="dark" />
			<View style={styles.headerContainer}>
				<TouchableOpacity onPress={() => {
						 //go back
            			router.replace('/game');
					}} style={styles.row}>
					<Image style={{width: 18, height: 17}} source={backArrow} />
					<Text style={styles.backlink}>Takaisin</Text>
				</TouchableOpacity>
			</View>
			<ScrollView style={styles.content}>
				<View style={{paddingBottom: 80}}>
					<Text style={styles.heading1}>
						{gameDetails.gameName}
					</Text>
					<Text style={styles.heading2}>
						Kaikki kierrokset
					</Text>
					<DataTable style={styles.table}>
						<DataTable.Header>
							{gameDetails.players.length > 0 ? gameDetails.players.map(player => {
								return <DataTable.Title key={player.id} textStyle={styles.tableHeading}>{player.playerName}</DataTable.Title>
							}) : <Text>Ei pelaajia</Text>}
						</DataTable.Header>

						{gameDetails.game.length > 0 ? gameDetails.game.map((round, idx) => {
								return <DataTable.Row key={idx} style={styles.tableRow}>
										{ Object.entries(round).map(([key, value]) => {
											return <DataTable.Cell key={key} textStyle={styles.tableCell}>{ value }</DataTable.Cell>
										})}
								</DataTable.Row>
						}) : <Text>Ei vielä kierroksia</Text>}

					</DataTable>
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
		lineHeight: 20,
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
		lineHeight: 36,
		color: "#111111",
		paddingBottom: 40
	},
	heading2: {
		fontFamily: "Montserrat_700Bold",
		fontSize: 24,
		fontStyle: "normal",
		lineHeight: 36,
		color: "#111111",
		paddingBottom: 40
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
		lineHeight: 16,
		textAlign: "center",
		color: "#111111",
		width: '100%'
	},
	tableCell: {
		fontFamily: "Montserrat_500Medium",
		fontSize: 12,
		fontStyle: "normal",
		lineHeight: 12,
		textAlign: "center",
		color: "#111111",
		width: '100%'
	},
	tableRow: {
		borderColor: '#111',
		borderTopWidth: 1
	}
});

export default AllRounds;