import { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Image, ScrollView, Modal, TouchableOpacity, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFonts, Montserrat_700Bold, Montserrat_400Regular } from '@expo-google-fonts/montserrat';
import { TextInput } from 'react-native-paper';
import * as ImagePicker from 'expo-image-picker';
import { useRouter, useLocalSearchParams } from 'expo-router';
import BackButton from './buttons/back';

import StartGameButton from './buttons/startgame';
import KeyboardAvoiding from './components/KeyboardAvoiding';

const EditPlayer = (props) => {

    const params = useLocalSearchParams();

    const [player, setPlayer] = useState({
      playerName: params.title,
      initialBalance: params.saldo,
      imgUrl: params.img
    });

    const [modalVisible, setModalVisible] = useState(false);
    const [successVisible, setSuccessVisible] = useState(false);
    const [formError, setFormError] = useState(false);

    const backArrow = require('./pictures/back-arrow.png');
    const avatar = require('./pictures/avatar-big.png');
    const circlePen = require('./pictures/Circle-pen.png');
    const checkmark = require('./pictures/checkmark.png');
    const closeIcon = require('./pictures/close.png');
    const cameraIcon = require('./pictures/camera.png');
    const galleryIcon = require('./pictures/gallery.png');


    let [fontsLoaded, fontError] = useFonts({
      Montserrat_700Bold,
      Montserrat_400Regular
    });

    if (!fontsLoaded && !fontError) {
      return null;
    }

    const pickImage = async () => {
        let result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ImagePicker.MediaTypeOptions.Images,
            allowsEditing: true,
            aspect: [1, 1],
            quality: 1
        });

        if (!result.canceled) {
            setPlayer({
              ...player,
              imgUrl: result.assets[0].uri
            });
            setModalVisible(false);
        }
    };

    const openCamera = async () => {
        const permissionResult = await ImagePicker.requestCameraPermissionsAsync();

        if (permissionResult.granted === false) {
            alert("You've refused to allow this app to access your camera!");
            return;
        }

        const result = await ImagePicker.launchCameraAsync();

        if (!result.canceled) {
            setPlayer({
              ...player,
              imgUrl: result.assets[0].uri
            });
            setModalVisible(false);
        }
    };

    const router = useRouter();
	const handleBackButtonPress = () => {
		router.replace('/newgame')
	}

  const handleUpdate = () => {

    if (player.playerName && player.initialBalance) {
      AsyncStorage.getItem('tempGame').then(value => {
        let tempGame = JSON.parse(value);

        const updatedPlayers = tempGame.players.map(singlePlayer => {
          if (singlePlayer.id == params.id) {
            return {
              ...singlePlayer,
              playerName: player.playerName,
              initialBalance: player.initialBalance,
              imgUrl: player.imgUrl
            };
          }

          return singlePlayer
        });

        tempGame.players = updatedPlayers;

        AsyncStorage.setItem('tempGame', JSON.stringify(tempGame));

        //go to screen new game
        router.replace('/newgame')
      });
    } else {
      Alert.alert('Täytä kaikki tiedot', 'Varmista pelaajalla olevan nimi ja alkusaldo.', [
        {text: 'OK'}
      ]);
    }

  }

    return (
      <KeyboardAvoiding>
        <StatusBar style="dark" />
        <View style={styles.container}>
          <View style={styles.headerContainer}>
              <TouchableOpacity onPress={() => {
                  router.replace('/newgame');
              }} style={styles.row}>
                  <Image style={{width: 18, height: 17}} source={backArrow} />
                  <Text style={styles.backlink}>Takaisin</Text>
              </TouchableOpacity>
          </View>
          <Modal
              animationType="none"
              transparent={false}
              visible={successVisible}
              style={styles.success}
              onRequestClose={() => {
              setSuccessVisible(!successVisible);
              }}
          >
              <View style={styles.successContainer}>
              <Image
                  source={checkmark}
                  style={{ width: 60, height: 60 }}
              />
              <Text style={styles.successText}>Muutokset tallennettu!</Text>
              </View>
          </Modal>
          <ScrollView style={styles.content}>
              <View style={{paddingBottom: 80}}>
                  <Text style={styles.heading1}>
                      Muokkaa pelaajaa
                  </Text>
                  <View style={styles.imgContainer}>
                      {player.imgUrl ? (
                          <Image
                          source={{ uri: player.imgUrl }}
                          style={{ width: 200, height: 200 }}
                          />
                      ) : (
                          <Image
                          source={avatar}
                          style={{width: 150, height: 150}}
                          />
                      )}
                      <TouchableOpacity
                          style={styles.editImgContainer}
                          title="Pick an image from camera roll"
                          onPress={() => setModalVisible(true)}
                      >
                          <Image
                          source={circlePen}
                          style={{ width: 64, height: 60 }}
                          />
                      </TouchableOpacity>
                  </View>
                  <TextInput
                      label="Pelaajan nimi"
                      mode="outlined"
                      value={player.playerName}
                      onChangeText={name => {
                        setPlayer({
                          ...player,
                          playerName: name
                        })
                      }}
                      style={styles.formField}
                      outlineColor='rgba(17, 17, 17, 1.0)'
                      activeOutlineColor='rgba(17, 17, 17, 1.0)'
                  />
                  <Text style={styles.helperText}>
                      Aseta pelaajalle nimi
                  </Text>
                  <TextInput
                      label="Alkusaldo"
                      mode="outlined"
                      value={player.initialBalance}
                      onChangeText={balance => {
                        const numericValue = balance.replace(/[^0-9.]/g, '');

                        if ((numericValue.match(/\./g) || []).length > 1) {
                          Alert.alert('Virhe', 'Syötä kierroksen tulos muodossa 0.0');
                          return;
                        } else {
                          balance = numericValue;
                        }

                        if (balance != '0') {
                          balance = balance.replace(/^0+/, '');
                        }

                        setPlayer({
                          ...player,
                          initialBalance: balance
                        })
                      }}
                      keyboardType="number-pad"
                      style={styles.formField}
                      outlineColor='rgba(17, 17, 17, 1.0)'
                      activeOutlineColor='rgba(17, 17, 17, 1.0)'
                  />
                  <Text style={styles.helperText}>
                      Aseta pelaajalle alkusaldo peliin
                  </Text>
                  <StartGameButton
                  style={styles.btnContainer}
                  onPress={() => {
                    handleUpdate();
                  }}
                  >
                      <View style={styles.btnStyles}>
                      <Text style={styles.btnTextBig}>Päivitä pelaaja</Text>
                      </View>
                  </StartGameButton>
              </View>
          </ScrollView>
          <Modal
          animationType="slide"
          transparent={true}
          visible={modalVisible}
          onRequestClose={() => {
            setModalVisible(!modalVisible);
          }}
          >
              <TouchableOpacity
              style={styles.modalView}
              onPress={() => setModalVisible(!modalVisible)}
              >
              <View style={styles.modalContainer}>
                  <TouchableOpacity
                  onPress={() => setModalVisible(!modalVisible)}
                  style={[styles.modalRow, styles.modalRowAlignRight]}
                  >
                  <Text style={styles.rowText}>Sulje</Text>
                  <Image
                      source={closeIcon}
                      style={{ width: 25, height: 25 }}
                  />
                  </TouchableOpacity>
                  <TouchableOpacity onPress={openCamera} style={styles.modalRow}>
                  <Image
                      source={cameraIcon}
                      style={{ width: 25, height: 25 }}
                  />
                  <Text style={styles.rowText}>Kamera</Text>
                  </TouchableOpacity>
                  <TouchableOpacity onPress={pickImage} style={styles.modalRow}>
                  <Image
                      source={galleryIcon}
                      style={{ width: 25, height: 25 }}
                  />
                  <Text style={styles.rowText}>Lisää galleriasta</Text>
                  </TouchableOpacity>
              </View>
              </TouchableOpacity>
          </Modal>
          <Modal
              animationType="slide"
              transparent={true}
              visible={formError}
              onRequestClose={() => {
              setFormError(!formError);
              }}
          >
              <View style={styles.error}>
              <View style={styles.errorContainer}>
                  <Text style={styles.errorText}>Tarkasta kaikki kentät!</Text>
              </View>
              </View>
          </Modal>
        </View>
      </KeyboardAvoiding>
  );
}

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
    fontSize: 34,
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
    paddingBottom: 20,
    marginTop: 5,
    fontFamily: "Montserrat_400Regular",
    fontSize: 12,
    fontStyle: "normal",
    color: "#49454F"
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
    marginTop: 20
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
  imgContainer: {
    width: 150,
    height: 150,
    alignSelf: 'center',
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
    backgroundColor: 'red',
    borderRadius: 100,
    marginBottom: 40
  },
  editImgContainer: {
    position: 'absolute',
    bottom: -5,
    right: '10%',
  },
  successContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    height: '100%'
  },
  successText: {
    fontSize: 25
  },
  modalView: {
    height: '100%',
    backgroundColor: 'rgba(69, 69, 69, 0.8)',
    justifyContent: 'flex-end'
  },
  modalContainer: {
    backgroundColor: '#f2f2f2',
    padding: 20
  },
  modalRow: {
    flexDirection: 'row',
    paddingTop: 10,
    paddingBottom: 10
  },
  modalRowAlignRight: {
    justifyContent: 'flex-end'
  },
  rowText: {
    fontSize: 18,
    paddingLeft: 10,
    paddingRight: 10
  },
  errorContainer: {
    backgroundColor: 'red',
    paddingBottom: 40,
    padding: 15,
    width: '100%'
  },
  error: {
    height: '100%',
    justifyContent: 'flex-end'
  },
  errorText: {
    color: '#fff',
    fontSize: 20
  },
  rowContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%'
  },
  deleteBtn: {
    color: '#fff',
    padding: 10,
    fontSize: 12,
    backgroundColor: 'red'
  }
});
export default EditPlayer;