import { useEffect, useState } from 'react'
import {
  View,
  Text,
  StyleSheet,
  TextInput
} from 'react-native'

import ScreenContainer from '../../components/ScreenContainer.js'
import CustomButton from '../../components/CustomButton.js'
import { supabase } from '../../services/supabase'
import { COLORS } from '../../styles/theme'

export default function MonstrosScreen() {
  const [monstros, setMonstros] = useState([])

  const [nome, setNome] = useState('')
  const [hp, setHp] = useState('')
  const [ataque, setAtaque] = useState('')

  useEffect(() => {
    carregarMonstros()
  }, [])

  async function carregarMonstros() {
    const { data, error } = await supabase
      .from('monstros')
      .select('*')
      .order('id')

    if (!error) {
      setMonstros(data)
    }
  }

  async function criarMonstro() {
    if (!nome || !hp || !ataque) return

    const { error } = await supabase
      .from('monstros')
      .insert({
        nome,
        hp: Number(hp),
        ataque: Number(ataque)
      })

    if (!error) {
      setNome('')
      setHp('')
      setAtaque('')
      carregarMonstros()
    }
  }

  async function excluirMonstro(id) {
    const { error } = await supabase
      .from('monstros')
      .delete()
      .eq('id', id)

    if (!error) {
      carregarMonstros()
    }
  }

  return (
    <ScreenContainer>
      <Text style={styles.title}>
        Monstros da Campanha
      </Text>

      <TextInput
        style={styles.input}
        placeholder="Nome"
        value={nome}
        onChangeText={setNome}
      />

      <TextInput
        style={styles.input}
        placeholder="HP"
        keyboardType="numeric"
        value={hp}
        onChangeText={setHp}
      />

      <TextInput
        style={styles.input}
        placeholder="Ataque"
        keyboardType="numeric"
        value={ataque}
        onChangeText={setAtaque}
      />

      <CustomButton
        title="Criar Monstro"
        onPress={criarMonstro}
      />

      {monstros.map((monstro) => (
        <View key={monstro.id} style={styles.card}>
          <Text style={styles.nome}>
            {monstro.nome}
          </Text>

          <Text style={styles.info}>
            HP: {monstro.hp}
          </Text>

          <Text style={styles.info}>
            Ataque: {monstro.ataque}
          </Text>

          <CustomButton
            title="Excluir"
            onPress={() => excluirMonstro(monstro.id)}
          />
        </View>
      ))}
    </ScreenContainer>
  )
}

const styles = StyleSheet.create({
  title: {
    color: COLORS.gold,
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 20,
  },

  input: {
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 10,
    marginBottom: 10,
  },

  card: {
    backgroundColor: COLORS.card,
    borderRadius: 15,
    padding: 20,
    borderWidth: 1,
    borderColor: COLORS.gold,
    marginBottom: 10,
    marginTop: 10
  },

  nome: {
    color: '#fff',
    fontSize: 22,
    fontWeight: 'bold',
  },

  info: {
    color: '#ddd',
    marginTop: 10,
    fontSize: 16,
  },
})