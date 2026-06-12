import { View, Text, StyleSheet } from 'react-native'

import ScreenContainer from '../../components/ScreenContainer.js'
import CustomButton from '../../components/CustomButton.js'
import { COLORS } from '../../styles/theme'

export default function MestreScreen({ navigation }) {
  return (
    <ScreenContainer>
      <Text style={styles.title}>Painel do Mestre</Text>

      <Text style={styles.subtitle}>
        Controle total da campanha
      </Text>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Jogadores</Text>

        <Text style={styles.cardText}>
          Visualize e gerencie todos os personagens.
        </Text>

        <CustomButton
          title="Ver Jogadores"
          onPress={() => navigation.navigate('Jogadores')}
        />
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Monstros</Text>

        <Text style={styles.cardText}>
          Crie, edite e remova monstros da campanha.
        </Text>

        <CustomButton
          title="Gerenciar Monstros"
          onPress={() => navigation.navigate('Monstros')}
        />
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Ações dos Jogadores</Text>

        <Text style={styles.cardText}>
          Veja tudo que os jogadores registraram.
        </Text>

        <CustomButton
          title="Ver Ações"
          onPress={() => navigation.navigate('Acoes')}
        />
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Perfil</Text>

        <Text style={styles.cardText}>
          Informações da conta e logout.
        </Text>

        <CustomButton
          title="Meu Perfil"
          onPress={() => navigation.navigate('Profile')}
        />
      </View>
    </ScreenContainer>
  )
}

const styles = StyleSheet.create({
  title: {
    fontSize: 30,
    fontWeight: '900',
    color: '#F4C542',
    textAlign: 'center',
    marginBottom: 8,
  },

  subtitle: {
    fontSize: 16,
    color: '#D4AF37',
    textAlign: 'center',
    marginBottom: 25,
    opacity: 0.8,
  },

  card: {
    backgroundColor: '#161B22',
    borderWidth: 2,
    borderColor: '#D4AF37',
    borderRadius: 20,
    padding: 18,
    marginBottom: 18,

    shadowColor: '#D4AF37',
    shadowOpacity: 0.25,
    shadowRadius: 10,
    elevation: 8,
  },

  cardTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#F4C542',
    marginBottom: 8,
  },

  cardText: {
    color: '#E0E0E0',
    lineHeight: 22,
    marginBottom: 15,
  }
})