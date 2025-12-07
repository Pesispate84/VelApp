import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import {AntDesign} from '@expo/vector-icons';

function ForwardButton({ onPress, style }) {
  return (
    <TouchableOpacity onPress={onPress} style={style}>
      <AntDesign name="rightcircle" size={50} color="black"/>
    </TouchableOpacity>
  );
};

  export default ForwardButton;