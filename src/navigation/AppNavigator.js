import { NavigationContainer } from '@react-navigation/native'
import { createNativeStackNavigator } from '@react-navigation/native-stack'

import LoginScreen from '../screens/auth/LoginScreen'
import RegisterScreen from '../screens/auth/RegisterScreen'

import MestreScreen from '../screens/mestre/MestreScreen'
import JogadorScreen from '../screens/mestre/JogadorScreen'
import MonstrosScreen from '../screens/mestre/MonstrosScreen'

import JogadorDashboard from '../screens/jogador/JogadorDashboard'
import PersonagemScreen from '../screens/jogador/PersonagemScreen'
import AcoesScreen from '../screens/jogador/AcoesScreen'
import ProfileScreen from '../screens/ProfileScreen'

const Stack = createNativeStackNavigator()

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator>

        <Stack.Screen
          name="Login"
          component={LoginScreen}
        />

        <Stack.Screen
          name="Register"
          component={RegisterScreen}
        />

        <Stack.Screen
          name="Mestre"
          component={MestreScreen}
        />

        <Stack.Screen
          name="Jogadores"
          component={JogadorScreen}
        />

        <Stack.Screen
          name="Monstros"
          component={MonstrosScreen}
        />

        <Stack.Screen
          name="Dashboard"
          component={JogadorDashboard}
        />

        <Stack.Screen
          name="Personagem"
          component={PersonagemScreen}
        />

        <Stack.Screen
          name="Acoes"
          component={AcoesScreen}
        />

        <Stack.Screen
          name="Profile"
          component={ProfileScreen}
        />

      </Stack.Navigator>
    </NavigationContainer>
  )
}