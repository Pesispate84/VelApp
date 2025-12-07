import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import {AntDesign} from '@expo/vector-icons';

function BackButton({ onPress, style }) {
  return (
    <TouchableOpacity onPress={onPress} style={style}>
      <AntDesign name="leftcircle" size={50} color="black"/>
    </TouchableOpacity>
  );
};

  export default BackButton;