import ParallaxScrollView from '@/components/ParallaxScrollView';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { Image } from 'expo-image';
import { useEffect, useState } from 'react';
import React, { Alert, StyleSheet } from 'react-native';
import { DropdownProduto, Produto } from '../dropdownProduto';

export default function Produtos() {
  const [pickedProduto, setPickedProduto] = useState<Produto | null>(null); 

  useEffect(() => {
    const buscarProdutos = async () => {
      try {
        const response = await fetch('https://dbhackathon.database.windows.net/produtos', {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
          },
        });
        const listaProdutos = await response.json();
        console.log('Lista de Produtos:', listaProdutos);
      } catch (error) {
        console.error('Erro ao buscar a lista de produtos:', error);
        Alert.alert('Erro ao buscar a lista de produtos')
      }
    };
  });

  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#d0e0e3', dark: '#09161aff' }}
      headerImage={
        <Image
          source={require('@/assets/images/caixa_elemento_cor_chapado_positivo.png')}
          style={styles.caixaLogo}
          contentFit="contain"
        />
      }>
      <ThemedView style={styles.titleContainer}>
        <ThemedText type="title">Produtos</ThemedText>
      </ThemedView>
      <ThemedText>Selecione um produto de empréstimo existente para visualizar suas informações.</ThemedText>
      <DropdownProduto pickedProduto={pickedProduto} setPickedProduto={setPickedProduto} />
      {(pickedProduto?.produto != "" && pickedProduto?.produto != null) &&
      <>
        <ThemedText style={{ fontSize: 18 }}>Taxa de juros anual: 
        </ThemedText>
        <ThemedText style={{ fontSize: 30, fontWeight: 'bold'}}>{pickedProduto?.taxa}</ThemedText>
        <ThemedText style={{ fontSize: 18}}>Prazo máximo: 
        </ThemedText>
        <ThemedText style={{ fontSize: 30, fontWeight: 'bold' }}>{pickedProduto?.przMax} meses</ThemedText> 
      </>
      }
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  headerImage: {
    color: '#808080',
    bottom: -90,
    left: -35,
    position: 'absolute',
  },
  caixaLogo: {
    height: 150,
    width: 320,
    bottom: 0,
    left: 30,
    position: 'absolute',
  },
  titleContainer: {
    flexDirection: 'row',
    gap: 8,
  },
  input: {
    height: 50,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    paddingHorizontal: 15,
    fontSize: 16,
  },
});
