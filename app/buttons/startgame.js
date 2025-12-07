import { TouchableOpacity, Text } from 'react-native'

function StartGameButton({ children,style, onPress }) {
  return (
    <TouchableOpacity onPress={onPress}>
      <Text
      style={style}>{children}</Text>
    </TouchableOpacity>
  );
}
export default StartGameButton;