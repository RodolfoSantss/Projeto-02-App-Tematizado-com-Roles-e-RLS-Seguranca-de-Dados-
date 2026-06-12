import {
  View,
  Text,
  StyleSheet
} from 'react-native'

import { useEffect, useState } from 'react'
import { supabase } from '../../services/supabase'
import ScreenContainer from '../../components/ScreenContainer.js'
import CustomButton from '../../components/CustomButton.js'
import { COLORS } from '../../styles/theme'

export default function JogadorDashboard({ navigation }) {
  const [personagem, setPersonagem] = useState(null)

  useEffect(() => {
    carregarPersonagem()
  }, [])

  async function carregarPersonagem() {
    const {
      data: { user }
    } = await supabase.auth.getUser()

    const { data, error } = await supabase
      .from('personagens')
      .select('*')
      .eq('jogador_id', user.id)
      .single()

    if (!error) {
      setPersonagem(data)
    }
  }
  return (
    <ScreenContainer>

      <Text style={styles.title}>
        Painel do Jogador
      </Text>

      <View style={styles.card}>
        <Text style={styles.nome}>
          {personagem?.nome || 'Sem personagem'}
        </Text>

        <Text style={styles.info}>
          Classe: {personagem?.classe || '-'}
        </Text>

        <Text style={styles.info}>
          HP: {personagem?.hp ?? 0}
        </Text>

        <Text style={styles.info}>
          Mana: {personagem?.mana ?? 0}
        </Text>

        <Text style={styles.info}>
          XP: {personagem?.xp ?? 0}
        </Text>
      </View>

      <CustomButton
        title="VER PERSONAGEM"
        onPress={() => navigation.navigate('Personagem')}
      />

      <View style={styles.space} />

      <CustomButton
        title="AÇÕES"
        onPress={() => navigation.navigate('Acoes')}
      />

      <View style={styles.space} />

      <CustomButton
        title="Voltar"
        color="#8B0000"
        onPress={() => navigation.navigate('Profile')}
      />

    </ScreenContainer>
  )
}

const styles = StyleSheet.create({
  title: {
    color: '#F4C542',
    fontSize: 30,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
  },

  card: {
    backgroundColor: '#161B22',
    borderWidth: 2,
    borderColor: '#D4AF37',
    borderRadius: 20,
    padding: 20,
    marginBottom: 20,
  },

  nome: {
    color: '#FFF',
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
  },

  info: {
    color: '#F8E7A1',
    fontSize: 16,
    marginBottom: 5,
  },

  space: {
    height: 10,
  },
})