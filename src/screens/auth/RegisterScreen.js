import { useState } from 'react'
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  Alert,
  TouchableOpacity
} from 'react-native'

import { supabase } from '../../services/supabase'
import CustomButton from '../../components/CustomButton.js'
import { COLORS } from '../../styles/theme'

export default function RegisterScreen({ navigation }) {
  const [nome, setNome] = useState('')
  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')
  const [role, setRole] = useState('jogador')

  async function cadastrar() {
    const { data, error } =
      await supabase.auth.signUp({
        email,
        password: senha
      })

    if (error) {
      Alert.alert('Erro', error.message)
      return
    }

    await supabase
      .from('profiles')
      .insert({
        id: data.user.id,
        nome,
        role
      })

    Alert.alert(
      'Cadastro realizado!',
      'Sua ficha foi criada com sucesso.'
    )

    navigation.navigate('Login')
  }

  return (
    <View style={styles.container}>
      <View style={styles.card}>

        <Text style={styles.title}>
          Criação de Personagem
        </Text>

        <Text style={styles.subtitle}>
          Escolha seu destino e entre para o RPG dos Crias da EP
        </Text>

        <TextInput
          placeholder="Nome do aventureiro"
          placeholderTextColor="#888"
          value={nome}
          onChangeText={setNome}
          style={styles.input}
        />

        <TextInput
          placeholder="Email"
          placeholderTextColor="#888"
          value={email}
          onChangeText={setEmail}
          style={styles.input}
        />

        <TextInput
          placeholder="Senha"
          placeholderTextColor="#888"
          secureTextEntry
          value={senha}
          onChangeText={setSenha}
          style={styles.input}
        />

        <Text style={styles.roleTitle}>
          Escolha sua classe
        </Text>

        <View style={styles.roleContainer}>
          <TouchableOpacity
            style={[
              styles.roleButton,
              role === 'jogador' && styles.roleSelected
            ]}
            onPress={() => setRole('jogador')}
          >
            <Text style={styles.roleText}>
              Jogador
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.roleButton,
              role === 'mestre' && styles.roleSelected
            ]}
            onPress={() => setRole('mestre')}
          >
            <Text style={styles.roleText}>
              Mestre
            </Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.selectedRole}>
          Cargo selecionado: {role.toUpperCase()}
        </Text>

        <CustomButton
          title="CRIAR PERSONAGEM"
          onPress={cadastrar}
        />

        <TouchableOpacity
          onPress={() => navigation.navigate('Login')}
        >
          <Text style={styles.loginText}>
            Já possui uma conta? Entrar agora
          </Text>
        </TouchableOpacity>

      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },

  card: {
    width: '100%',
    maxWidth: 500,
    backgroundColor: COLORS.card,
    borderRadius: 25,
    padding: 30,
    borderWidth: 2,
    borderColor: COLORS.gold,
    shadowColor: '#000',
    shadowOpacity: 0.4,
    shadowRadius: 15,
    elevation: 10,
  },

  title: {
    fontSize: 30,
    fontWeight: 'bold',
    color: COLORS.gold,
    textAlign: 'center',
  },

  subtitle: {
    color: '#A0A0A0',
    textAlign: 'center',
    marginTop: 10,
    marginBottom: 25,
    lineHeight: 22,
  },

  input: {
    backgroundColor: '#2A2A2A',
    color: '#FFF',
    padding: 15,
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#444',
  },

  roleTitle: {
    color: COLORS.gold,
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 15,
    marginBottom: 12,
    textAlign: 'center',
  },

  roleContainer: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 15,
  },

  roleButton: {
    flex: 1,
    padding: 15,
    backgroundColor: '#2A2A2A',
    borderRadius: 12,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#444',
  },

  roleSelected: {
    borderColor: COLORS.gold,
    backgroundColor: '#3A2A00',
  },

  roleText: {
    color: '#FFF',
    fontWeight: 'bold',
  },

  selectedRole: {
    color: COLORS.gold,
    textAlign: 'center',
    marginBottom: 20,
    fontWeight: 'bold',
  },

  loginText: {
    color: COLORS.gold,
    textAlign: 'center',
    marginTop: 15,
    textDecorationLine: 'underline',
  },
})