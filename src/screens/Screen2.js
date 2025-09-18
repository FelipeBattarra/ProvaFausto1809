import React from 'react';
import { View, Image, Button, StyleSheet } from 'react-native';

export default function Screen2({ navigation }) {
  return (
    <View style={styles.container}>
      <Image
        style={styles.image}
        source={{ uri: 'https://i.pinimg.com/originals/dc/37/0e/dc370e073a8a3abb4c5a774d8022cb73.jpg' }} // URL de uma imagem 
      />
      <Button title="Voltar para a Página Inicial" onPress={() => navigation.goBack()} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#add8e6', // Cor de fundo 
  },
  image: {
    width: 300,
    height: 300,
    marginBottom: 20,
    borderRadius: 10,
  },
});