import { useEffect, useState } from 'react'
import {
  View,
  Text,
  StyleSheet,
  FlatList,
} from 'react-native'

import ScreenContainer from '../../components/ScreenContainer.js'
import CustomButton from '../../components/CustomButton.js'
import { supabase } from '../../services/supabase'

export default function JogadorScreen() {
  const [personagens, setPersonagens] = useState([])

  useEffect(() => {
    carregarPersonagens()
  }, [])

  async function carregarPersonagens() {
    const { data, error } = await supabase
      .from('personagens')
      .select('*')
      .order('id')

    if (!error) {
      setPersonagens(data || [])
    }
  }

  async function adicionarXP(personagem) {
    await supabase
      .from('personagens')
      .update({
        xp: personagem.xp + 50,
      })
      .eq('id', personagem.id)

    carregarPersonagens()
  }

  async function causarDano(personagem) {
    await supabase
      .from('personagens')
      .update({
        hp: Math.max(0, personagem.hp - 10),
      })
      .eq('id', personagem.id)

    carregarPersonagens()
  }

  async function recuperarVida(personagem) {
    await supabase
      .from('personagens')
      .update({
        hp: personagem.hp + 10,
      })
      .eq('id', personagem.id)

    carregarPersonagens()
  }

  async function recuperarMana(personagem) {
    await supabase
      .from('personagens')
      .update({
        mana: personagem.mana + 20,
      })
      .eq('id', personagem.id)

    carregarPersonagens()
  }

  return (
    <ScreenContainer>
      <Text style={styles.title}>
        Gerenciamento de Jogadores
      </Text>

      <Text style={styles.subtitle}>
        Controle atributos dos aventureiros
      </Text>

      <FlatList
        data={personagens}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.nome}>
              {item.nome}
            </Text>

            <Text style={styles.info}>
              Classe: {item.classe}
            </Text>

            <Text style={styles.info}>
              HP: {item.hp}
            </Text>

            <Text style={styles.info}>
              Mana: {item.mana}
            </Text>

            <Text style={styles.info}>
              XP: {item.xp}
            </Text>

            <View style={styles.buttons}>
              <CustomButton
                title="+50 XP"
                onPress={() => adicionarXP(item)}
              />

              <CustomButton
                title="-10 HP"
                onPress={() => causarDano(item)}
              />

              <CustomButton
                title="+10 HP"
                onPress={() => recuperarVida(item)}
              />

              <CustomButton
                title="+20 Mana"
                onPress={() => recuperarMana(item)}
              />
            </View>
          </View>
        )}
      />
    </ScreenContainer>
  )
}

const styles = StyleSheet.create({
  title: {
    fontSize: 28,
    fontWeight: '900',
    color: '#F4C542',
    textAlign: 'center',
    marginBottom: 5,
  },

  subtitle: {
    fontSize: 15,
    color: '#D4AF37',
    textAlign: 'center',
    marginBottom: 25,
  },

  card: {
    backgroundColor: '#161B22',
    borderRadius: 20,
    padding: 18,
    marginBottom: 18,
    borderWidth: 2,
    borderColor: '#D4AF37',
  },

  nome: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#F4C542',
    marginBottom: 10,
  },

  info: {
    color: '#E0E0E0',
    fontSize: 16,
    marginBottom: 4,
  },

  buttons: {
    marginTop: 15,
    gap: 10,
  },
})