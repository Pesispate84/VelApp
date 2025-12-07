import { useState, useEffect } from 'react';
import { StyleSheet, Image, Text, View } from 'react-native';
import { useFonts, Montserrat_700Bold, Montserrat_400Regular } from '@expo-google-fonts/montserrat';
import { TextInput } from 'react-native-paper';


import StartGameButton from '../buttons/startgame';

function Player(props) {

    const [editSaldo, setEditSaldo] = useState(false);
    const [pelaajanSaldo, setPelaajanSaldo] = useState(props.children);

    const avatar = require('../pictures/avatar.png');

    let [fontsLoaded, fontError] = useFonts({
      Montserrat_700Bold,
      Montserrat_400Regular
    });

    if (!fontsLoaded && !fontError) {
      return null;
    }

    const handleSaldoChange = (newSaldo) => {
        setEditSaldo(true);
        setPelaajanSaldo(newSaldo)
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
        <View style={styles.contentCol}>
            <Text style={styles.title}>{props.title}</Text>
            <TextInput
                label="Saldo"
                placeholder="Kierroksen tulos"
                mode="outlined"
                value={pelaajanSaldo}
                onChangeText={saldo => {
                  const numericValue = saldo.replace(/[^0-9.]/g, '');

                  if ((numericValue.match(/\./g) || []).length > 1) {
                    Alert.alert('Virhe', 'Syötä kierroksen tulos muodossa 0.0');
                    return;
                  } else {
                    saldo = numericValue;
                  }

                  if (saldo != '0') {
                    saldo = saldo.replace(/^0+/, '');
                  }

                  handleSaldoChange(saldo)
                }}
                keyboardType="number-pad"
                style={styles.formField}
                outlineColor='rgba(17, 17, 17, 1.0)'
                activeOutlineColor='rgba(17, 17, 17, 1.0)'
			      />
        </View>
        <View style={styles.btnsCol}>
          <StartGameButton
            style={styles.btnContainer}
            onPress={() => {
                props.resetBalance(props.id);
            }}
            >
                <View style={styles.btnStyles}>
                <Text style={styles.btnTextSmall}>Nollaa</Text>
                </View>
            </StartGameButton>
            {editSaldo ? <StartGameButton
            style={styles.btnContainer}
            onPress={() => {
                setEditSaldo(false);
                props.onSaldoChange(pelaajanSaldo);
            }}
            >
                <View style={styles.btnStyles}>
                <Text style={styles.btnTextSmall}>Tallenna</Text>
                </View>
            </StartGameButton> : ''}
        </View>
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
    padding: 20
  },
  rightCol: {
    flex: 1,
    flexDirection: 'row',
    paddingTop: 10,
    paddingRight: 20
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
  },
  btnContainer: {
    height: 24,
    width: 73,
    alignSelf: 'center',
    marginBottom: 10
  },
  btnStyles: {
    borderRadius: 100,
    overflow: 'hidden',
    backgroundColor: "#41E2BA",
    alignSelf: 'center',
    width: 73,
    height: 24,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    textAlign: 'center'
  },
  btnTextSmall: {
    fontFamily: 'Montserrat_700Bold',
    fontSize: 10,
    fontStyle: "normal",
    color: "#111111",
    width: 73,
    textAlign: 'center',
    textTransform: 'uppercase'
  },
  contentCol: {
    justifyContent: 'center'
  },
  btnsCol: {
    alignItems: 'flex-end',
    flex: 1
  },
  formField: {
    height: 35,
    width: 80
  },
  img: {
    width: 80,
    height: 80,
    overflow: 'hidden',
    borderRadius: 100
  }
});

export default Player;
