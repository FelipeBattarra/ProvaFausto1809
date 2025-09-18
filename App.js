import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

// Importando todas as telas com os caminhos corretos
import HomeScreen from './src/screens/HomeScreen';
import Screen2 from './src/screens/Screen2';
import Screen3 from './src/screens/Screen3';
import Screen4 from './src/screens/Screen4';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home">
        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={{ title: 'Página Inicial' }}
        />
        <Stack.Screen
          name="Tela2"
          component={Screen2}
          options={{ title: 'Imagem da Web' }}
        />
        <Stack.Screen
          name="Tela3"
          component={Screen3}
          options={{ title: 'Imagem Local' }}
        />
        <Stack.Screen
          name="Tela4"
          component={Screen4}
          options={{ title: 'Ícones' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}