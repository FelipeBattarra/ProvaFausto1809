import React from 'react';
import { View, StyleSheet } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons'; // Importando a biblioteca de ícones

export default function Screen4() {
  return (
    <View style={styles.container}>
      <MaterialIcons name="favorite" size={50} color="red" />
      <MaterialIcons name="grade" size={50} color="orange" />
      <MaterialIcons name="build" size={50} color="blue" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'row', // Alinhar em linha
    justifyContent: 'space-around', // Espaçamento Igual entre os ícones
    alignItems: 'center', // Centraliza verticalmente
  },
});