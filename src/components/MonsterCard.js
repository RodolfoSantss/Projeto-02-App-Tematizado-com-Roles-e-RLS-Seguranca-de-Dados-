import { View, Text, StyleSheet } from 'react-native'

export default function MonsterCard({ monster }) {
  return (
    <View style={styles.card}>
      <Text style={styles.nome}>
        👹 {monster.nome}
      </Text>

      <View style={styles.infoContainer}>
        <Text style={styles.info}>
          ❤️ HP: {monster.hp}
        </Text>

        <Text style={styles.info}>
          ⚔️ Ataque: {monster.ataque}
        </Text>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#1f2937',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#374151',
  },

  nome: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
  },

  infoContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  info: {
    color: '#d1d5db',
    fontSize: 15,
  },
})