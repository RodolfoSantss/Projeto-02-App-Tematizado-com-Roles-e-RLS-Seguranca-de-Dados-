import { useEffect, useState } from 'react'

import {
  View,
  Text,
  StyleSheet,
  Alert
} from 'react-native'

import { supabase } from '../services/supabase'
import CustomButton from '../components/CustomButton.js'

export default function ProfileScreen({ navigation }) {

  const [profile, setProfile] = useState(null)
  const [email, setEmail] = useState('')

  useEffect(() => {
    carregar()
  }, [])

  async function carregar() {

    const {
      data: { user }
    } = await supabase.auth.getUser()

    if (!user) return

    setEmail(user.email)

    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', user.id)
      .single()

    if (error) {
      console.log(error)
      return
    }

    setProfile(data)
  }

  async function logout() {
    await supabase.auth.signOut()

    Alert.alert(
      'Logout',
      'Sessão encerrada com sucesso.'
    )

    navigation.replace('Login')
  }

  return (
    <View style={styles.container}>

      <Text style={styles.title}>
        Perfil do Aventureiro
      </Text>

      <View style={styles.card}>

        <Text style={styles.label}>
          Nome
        </Text>

        <Text style={styles.value}>
          {profile?.nome}
        </Text>

        <Text style={styles.label}>
          Email
        </Text>

        <Text style={styles.value}>
          {email}
        </Text>

        <Text style={styles.label}>
          Role
        </Text>

        <Text style={styles.value}>
          {profile?.role}
        </Text>

      </View>

      <CustomButton
        title="LOGOUT"
        color="#8B0000"
        onPress={logout}
      />

    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0B0F19',
    padding: 20,
    justifyContent: 'center',
  },

  title: {
    color: '#F4C542',
    fontSize: 30,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 25,
  },

  card: {
    backgroundColor: '#161B22',
    borderWidth: 2,
    borderColor: '#D4AF37',
    borderRadius: 20,
    padding: 20,
    marginBottom: 20,
  },

  label: {
    color: '#D4AF37',
    fontSize: 14,
    marginTop: 10,
  },

  value: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: '600',
  },
})