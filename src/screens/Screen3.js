import React from 'react';
import { View, Image, StyleSheet } from 'react-native';

export default function Screen3() {
  return (
    <View style={styles.container}>
      {/* O require busca a imagem localmente  */}
      <Image
        source={require('../../assets/images/8c9dd5e8b945aab783ca214e60ae94be.jpg')}
        style={styles.image}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1, // Tela
    justifyContent: 'center', // Centraliza verticalmente
    alignItems: 'center', // Centraliza horizontalmente
    backgroundColor: '#fff',
  },
  image: {
    width: 250,
    height: 250,
    resizeMode: 'contain', // Garante que a imagem caiba no espaço
  },
});