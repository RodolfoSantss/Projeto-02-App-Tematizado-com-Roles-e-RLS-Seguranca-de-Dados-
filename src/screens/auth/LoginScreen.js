import { useState } from 'react'
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  Alert,
} from 'react-native'

import CustomButton from '../../components/CustomButton.js'
import { COLORS } from '../../styles/theme'
import { supabase } from '../../services/supabase'

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')
  const [loading, setLoading] = useState(false)

  const handleLogin = async () => {
    if (!email || !senha) {
        Alert.alert('Erro', 'Preencha email e senha')
        return
    }

    setLoading(true)

    const { data, error } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password: senha,
    })

    setLoading(false)

    if (error) {
        Alert.alert('Erro no login', error.message)
        return
    }

    const user = data.session?.user

    if (!user) {
        Alert.alert('Erro', 'Usuário não encontrado')
        return
    }
    
    const { data: profile, error: profileError } = await supabase
        .from('profiles')
        .select('role')
        .eq('id', user.id)
        .single()

    if (profileError) {
        Alert.alert('Erro', profileError.message)
        return
    }

    console.log('USER:', user.id)
    console.log('PROFILE:', profile)
    console.log('ROLE:', profile.role)

    switch (profile.role) {
      case 'mestre':
        navigation.replace('Mestre')
        break

      case 'jogador':
        navigation.replace('Dashboard')
        break

      default:
        Alert.alert('Erro', 'Cargo inválido')
    }
  }

  return (
    <View style={styles.container}>

      <View style={styles.header}>
        <Text style={styles.logo}>
          RPG dos Crias da EP
        </Text>

        <Text style={styles.subtitle}>
          Entre na sua aventura cheio de aura
        </Text>
      </View>

      <View style={styles.card}>

        <Text style={styles.label}>Email</Text>
        <TextInput
          placeholder="Digite seu email"
          placeholderTextColor="#777"
          style={styles.input}
          value={email}
          onChangeText={setEmail}
          autoCapitalize="none"
        />

        <Text style={styles.label}>Senha</Text>
        <TextInput
          placeholder="Digite sua senha"
          placeholderTextColor="#777"
          secureTextEntry
          style={styles.input}
          value={senha}
          onChangeText={setSenha}
        />

        <CustomButton
          title={loading ? "ENTRANDO..." : "ENTRAR"}
          onPress={handleLogin}
        />

        <View style={{ height: 10 }} />

        <CustomButton
          title="CRIAR CONTA"
          color="#2E7D32"
          onPress={() => navigation.navigate('Register')}
        />

      </View>

      <Text style={styles.footer}>
        Sistema RPG com Supabase.Nada de me criticar Samuel Rei do Capa 67
      </Text>

    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0B0F19',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 25,
  },

  header: {
    alignItems: 'center',
    marginBottom: 30,
  },

  logo: {
    color: '#F4C542',
    fontSize: 40,
    fontWeight: '900',
    textAlign: 'center',
    letterSpacing: 1,
    textShadowColor: '#000',
    textShadowOffset: {
      width: 2,
      height: 2,
    },
    textShadowRadius: 8,
  },

  subtitle: {
    color: '#D4AF37',
    marginTop: 8,
    fontSize: 16,
    textAlign: 'center',
    opacity: 0.85,
  },

  card: {
    width: '100%',
    maxWidth: 450,
    backgroundColor: '#161B22',
    borderRadius: 24,
    padding: 25,

    borderWidth: 2,
    borderColor: '#D4AF37',

    shadowColor: '#D4AF37',
    shadowOffset: {
      width: 0,
      height: 0,
    },
    shadowOpacity: 0.3,
    shadowRadius: 15,

    elevation: 10,
  },

  label: {
    color: '#F8E7A1',
    marginBottom: 8,
    marginTop: 10,
    fontSize: 14,
    fontWeight: '600',
  },

  input: {
    backgroundColor: '#222831',
    color: '#FFF',
    borderRadius: 12,
    padding: 16,
    fontSize: 15,
    borderWidth: 1,
    borderColor: '#3A3A3A',
  },

  footer: {
    marginTop: 25,
    color: '#A68A2A',
    fontSize: 12,
    textAlign: 'center',
  },
})