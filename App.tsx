import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { CitasProvider } from './src/context/CitasContext';
import HomeScreen from './src/screens/HomeScreen';
import ProfesionalesScreen from './src/screens/ProfesionalesScreen';
import ReservaScreen from './src/screens/ReservaScreen';
import MisHorasScreen from './src/screens/MisHorasScreen';
import { RootStackParamList } from './src/types';
import { colors } from './src/theme';

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <SafeAreaProvider>
      <CitasProvider>
        <NavigationContainer>
          <StatusBar style="dark" />
          <Stack.Navigator
            screenOptions={{
              headerStyle: { backgroundColor: colors.primary },
              headerTintColor: '#fff',
              headerTitleStyle: { fontWeight: '800' },
              contentStyle: { backgroundColor: colors.bg },
            }}
          >
            <Stack.Screen name="Inicio" component={HomeScreen} options={{ headerShown: false }} />
            <Stack.Screen name="Profesionales" component={ProfesionalesScreen} options={{ title: 'Profesionales' }} />
            <Stack.Screen name="Reserva" component={ReservaScreen} options={{ title: 'Reservar hora' }} />
            <Stack.Screen name="MisHoras" component={MisHorasScreen} options={{ title: 'Mis horas médicas' }} />
          </Stack.Navigator>
        </NavigationContainer>
      </CitasProvider>
    </SafeAreaProvider>
  );
}
