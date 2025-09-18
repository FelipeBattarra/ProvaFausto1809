import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';


export default function HomeScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Felipe Jorge Battarra</Text>
      <View style={styles.buttonContainer}>
        <Button
          title="Ir para a Tela 2 (Imagem da Web)"
          onPress={() => navigation.navigate('Tela2')}
        />
      </View>
      <View style={styles.buttonContainer}>
        <Button
          title="Ir para a Tela 3 (Imagem Local)"
          onPress={() => navigation.navigate('Tela3')}
        />
      </View>
      <View style={styles.buttonContainer}>
        <Button
          title="Ir para a Tela 4 (Ícones)"
          onPress={() => navigation.navigate('Tela4')}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 30,
  },
  buttonContainer: {
    marginVertical: 10, // Espaçamento vertical entre botão
    width: '80%', // Largura Botão
  },
});