import { useEffect, useState } from 'react'
import {
  View,
  Text,
  TextInput,
  FlatList,
  StyleSheet,
  Alert,
} from 'react-native'

import CustomButton from '../../components/CustomButton.js'
import { supabase } from '../../services/supabase'

export default function PersonagemScreen() {
  const [nome, setNome] = useState('')
  const [classe, setClasse] = useState('')
  const [hp, setHp] = useState('')
  const [mana, setMana] = useState('')
  const [xp, setXp] = useState('')

  const [personagens, setPersonagens] = useState([])

  useEffect(() => {
    carregarPersonagens()
  }, [])

  async function carregarPersonagens() {
    const {
      data: { user }
    } = await supabase.auth.getUser()

    const { data, error } = await supabase
      .from('personagens')
      .select('*')
      .eq('jogador_id', user.id)
      .order('id', { ascending: false })

    if (error) {
      console.log(error)
      return
    }

    setPersonagens(data || [])
  }

  async function criarPersonagem() {
    if (
      !nome.trim() ||
      !classe.trim() ||
      !hp ||
      !mana ||
      !xp
    ) {
      Alert.alert('Erro', 'Preencha todos os campos')
      return
    }

    const {
      data: { user }
    } = await supabase.auth.getUser()

    const { error } = await supabase
      .from('personagens')
      .insert({
        jogador_id: user.id,
        nome: nome.trim(),
        classe: classe.trim(),
        hp: Number(hp),
        mana: Number(mana),
        xp: Number(xp),
      })

    if (error) {
      console.log(error)
      Alert.alert('Erro', error.message)
      return
    }

    setNome('')
    setClasse('')
    setHp('')
    setMana('')
    setXp('')

    carregarPersonagens()

    Alert.alert('Sucesso', 'Personagem criado!')
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>
        Meus Personagens
      </Text>

      <TextInput
        placeholder="Nome do personagem"
        placeholderTextColor="#777"
        value={nome}
        onChangeText={setNome}
        style={styles.input}
      />

      <TextInput
        placeholder="Classe"
        placeholderTextColor="#777"
        value={classe}
        onChangeText={setClasse}
        style={styles.input}
      />

      <TextInput
        placeholder="HP"
        placeholderTextColor="#777"
        keyboardType="numeric"
        value={hp}
        onChangeText={setHp}
        style={styles.input}
      />

      <TextInput
        placeholder="Mana"
        placeholderTextColor="#777"
        keyboardType="numeric"
        value={mana}
        onChangeText={setMana}
        style={styles.input}
      />

      <TextInput
        placeholder="XP"
        placeholderTextColor="#777"
        keyboardType="numeric"
        value={xp}
        onChangeText={setXp}
        style={styles.input}
      />

      <CustomButton
        title="CRIAR PERSONAGEM"
        onPress={criarPersonagem}
      />

      <FlatList
        style={{ marginTop: 20 }}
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
          </View>
        )}
      />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0B0F19',
    padding: 20,
  },

  titulo: {
    color: '#F4C542',
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
  },

  input: {
    backgroundColor: '#161B22',
    color: '#FFF',
    borderColor: '#D4AF37',
    borderWidth: 1,
    borderRadius: 12,
    padding: 15,
    marginBottom: 10,
  },

  card: {
    backgroundColor: '#161B22',
    borderWidth: 1,
    borderColor: '#D4AF37',
    borderRadius: 12,
    padding: 15,
    marginBottom: 10,
  },

  nome: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 5,
  },

  info: {
    color: '#F8E7A1',
  },
})