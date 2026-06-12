import { TouchableOpacity, Text, StyleSheet } from 'react-native'
import { COLORS } from '../styles/theme'

export default function CustomButton({
  title,
  onPress,
  color = COLORS.blue,
}) {
  return (
    <TouchableOpacity
      style={[styles.button, { backgroundColor: color }]}
      onPress={onPress}
    >
      <Text style={styles.text}>{title}</Text>
    </TouchableOpacity>
  )
}

const styles = StyleSheet.create({
  button: {
    padding: 15,
    borderRadius: 12,
    marginTop: 10,
    alignItems: 'center',
  },

  text: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
})