//Pelin aloitussivu, josta pääsee aloittamaan uuden pelin

import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { View, StyleSheet, Text, ImageBackground, Image } from 'react-native';
import { useRouter, Link } from 'expo-router';
import { useFonts, Montserrat_700Bold, Montserrat_400Regular } from '@expo-google-fonts/montserrat';
import StartGameButton from './buttons/startgame';


function HomePage() {
  const router = useRouter();
  const bgImg = require('./pictures/bg_img.jpg');
  const forwardArrow = require('./pictures/forward-arrow.png');

  let [fontsLoaded, fontError] = useFonts({
    Montserrat_700Bold,
    Montserrat_400Regular,
  });

  if (!fontsLoaded && !fontError) {
    return null;
  }

  const handleNewGamePress = () => {
    router.replace('/gamelistings');
};

  return (
    <ImageBackground source={bgImg} resizeMode="cover" style={styles.bgImgStyles}>
        <StatusBar style="dark" />
         <View>
          <Text style={styles.heading}>VelApp</Text>
          <Text style={styles.text}>Seuraa golfporukkasi velkasaldoja kätevällä tavalla.</Text>
          <StartGameButton
          style={styles.btnContainer}
          onPress={() => {
            //go to screen newgame
            router.replace('/newgame')
          }}
        >
          <View style={styles.btnStyles}>
            <Text style={styles.btnTextBig}>Aloita uusi peli</Text>
            <Text style={styles.btnTextSmall}>(se on helppoa!)</Text>
          </View>
        </StartGameButton>
        <Text style={styles.textBold}>TAI</Text>
        <Link style={{alignSelf: 'center'}} href="/gamelistings">
          <View style={styles.row}>
            <Text style={styles.link}>Valitse aikaisempi</Text>
            <Image
              source={forwardArrow}
              style={{width: 16, height: 15}}
            />
          </View>
        </Link>
      </View>
    </ImageBackground>
  );
}
const styles = StyleSheet.create({
  heading: {
    fontFamily: 'Montserrat_700Bold',
    fontSize: 60,
    fontStyle: "normal",
    textAlign: "center",
    color: "#111111"
  },
  text: {
    fontFamily: 'Montserrat_400Regular',
    fontSize: 20,
    fontStyle: "normal",
    textAlign: "center",
    color: "#111111",
    width: 299,
    paddingTop: 10,
    paddingBottom: 10
  },
  btnContainer: {
    height: 72,
    width: 241,
    alignSelf: 'center',
    marginTop: 20,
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
  btnTextSmall: {
    fontFamily: 'Montserrat_400Regular',
    fontSize: 10,
    fontStyle: "normal",
    textAlign: "center",
    color: "#111111",
    width: 241
  },
  bgImgStyles: {
      flex: 1,
      width: '100%',
      height: '100%',
      justifyContent: 'center',
      alignItems: 'center',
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
  link: {
    fontFamily: "Montserrat_400Regular",
    fontSize: 20,
    fontStyle: "normal",
    textAlign: "center",
    color: "#111111",
    textDecorationLine: 'underline',
    marginRight: 10
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    width: 241
  }
});

export default HomePage;