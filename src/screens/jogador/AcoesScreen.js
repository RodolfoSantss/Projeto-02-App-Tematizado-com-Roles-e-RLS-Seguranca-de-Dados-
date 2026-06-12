import { useEffect, useState } from 'react'
import {
  View,
  Text,
  FlatList,
  TextInput,
  StyleSheet,
  Alert
} from 'react-native'

import CustomButton from '../../components/CustomButton.js'
import { supabase } from '../../services/supabase'

export default function AcoesScreen() {
  const [acoes, setAcoes] = useState([])
  const [descricao, setDescricao] = useState('')

  useEffect(() => {
    carregarAcoes()
  }, [])

  async function carregarAcoes() {
    const { data, error } = await supabase
      .from('acoes')
      .select('*')
      .order('created_at', { ascending: false })

    if (error) {
      console.log(error)
      return
    }

    setAcoes(data || [])
  }

  async function registrarAcao() {
    if (!descricao.trim()) {
      Alert.alert('Erro', 'Digite uma ação')
      return
    }

    const {
      data: { user }
    } = await supabase.auth.getUser()

    if (!user) {
      Alert.alert('Erro', 'Usuário não encontrado')
      return
    }

    const { error } = await supabase
      .from('acoes')
      .insert({
        jogador_id: user.id,
        descricao: descricao.trim()
      })

    if (error) {
      Alert.alert('Erro', error.message)
      return
    }

    setDescricao('')
    carregarAcoes()

    Alert.alert('Sucesso', 'Ação registrada!')
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        Histórico de Ações
      </Text>

      <TextInput
        style={styles.input}
        placeholder="Ex: Ataquei um Goblin"
        placeholderTextColor="#777"
        value={descricao}
        onChangeText={setDescricao}
      />

      <CustomButton
        title="REGISTRAR AÇÃO"
        onPress={registrarAcao}
      />

      <View style={{ height: 20 }} />

      <FlatList
        data={acoes}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.descricao}>
              {item.descricao}
            </Text>

            <Text style={styles.data}>
              {item.created_at}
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

  title: {
    color: '#F4C542',
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },

  input: {
    backgroundColor: '#161B22',
    color: '#FFF',
    borderWidth: 1,
    borderColor: '#D4AF37',
    borderRadius: 12,
    padding: 15,
    marginBottom: 15,
  },

  card: {
    backgroundColor: '#161B22',
    borderWidth: 1,
    borderColor: '#D4AF37',
    borderRadius: 12,
    padding: 15,
    marginBottom: 10,
  },

  descricao: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '600',
  },

  data: {
    color: '#AAA',
    marginTop: 5,
    fontSize: 12,
  },
})