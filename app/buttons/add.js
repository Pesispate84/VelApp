import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import {AntDesign} from '@expo/vector-icons';

function AddPlayer({ onPress, style }) {
  return (
    <TouchableOpacity onPress={onPress} style={style}>
      <AntDesign name="pluscircle" size={50} color="black"/>
    </TouchableOpacity>
  );
};

  export default AddPlayer;