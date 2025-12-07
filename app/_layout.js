import React from 'react'
import { Stack } from 'expo-router'

export default function _layout() {
  return (
    <Stack>
      <Stack.Screen name="home" options={{
        title: 'Home',
        header: () => null
      }}/>
      <Stack.Screen name="game" options={{
        title: 'Game',
        header: () => null
      }}/>
      <Stack.Screen name="newgame" options={{
        title: 'New Game',
        header: () => null
      }}/>
      <Stack.Screen name="addplayer" options={{
        title: 'Add a player',
        header: () => null
      }}/>
      <Stack.Screen name="gamelistings" options={{
        title: 'Game Listings',
        header: () => null
      }}/>
      <Stack.Screen name="editplayer" options={{
        title: 'Edit Player',
        header: () => null
      }}/>
      <Stack.Screen name="allrounds" options={{
        title: 'All rounds',
        header: () => null
      }}/>
    </Stack>
  )
}
