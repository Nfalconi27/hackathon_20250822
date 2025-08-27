
import ParallaxScrollView from '@/components/ParallaxScrollView';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { Image } from 'expo-image';
import React, { useState } from 'react';
import { Alert, Button, KeyboardAvoidingView, Platform, StyleSheet, TextInput } from 'react-native';

export default function Cadastro() {
  const [textNomeProd, setTextNomeProd] = useState('');
  const [textTxJurAnual, setTextTxJurAnual] = useState('');
  const [textPrzMax, setTextPrzMax] = useState('');

  const enviarCadastroMock = () => {
    Alert.alert("Novo produto cadastrado! ",
      `Nome do Produto: ${textNomeProd}\nTaxa de Juros Anual: ${textTxJurAnual}% / ano\nPrazo Máximo: ${textPrzMax} meses`
    );
    setTextNomeProd(''); setTextTxJurAnual(''), setTextPrzMax('')
  };

  const enviarCadastro = async () => {
    try {
      const response = await fetch('https://dbhackathon.database.windows.net/produtos', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          nomeProduto: textNomeProd,
          taxaJuros: textTxJurAnual,
          prazoMax: textPrzMax,
        }),
      });
      const data = await response.json();
      console.log('Novo produto cadastrado:', data);
      Alert.alert("Novo produto cadastrado!")
    } catch (error) {
      console.error('Erro ao enviar cadastro de novo produto:', error);
      Alert.alert('Erro ao enviar cadastro de novo produto')
    }
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 60 : 0} // ajuste conforme header
    >
      <ParallaxScrollView
        headerBackgroundColor={{ light: '#d0e0e3', dark: '#09161aff' }}
        headerImage={
          <Image
            source={require('@/assets/images/caixa_elemento_cor_chapado_positivo.png')}
            style={styles.caixaLogo}
            contentFit="contain"
            testID="caixaLogo"
          />
        }>
        <ThemedView style={styles.titleContainer}>
          <ThemedText type="title">Cadastro</ThemedText>
        </ThemedView>
        <ThemedText>Cadastre seu novo produto de empréstimo.</ThemedText>
        <ThemedText type="defaultSemiBold">Nome do produto:</ThemedText>
        <TextInput
          style={styles.input}
          onChangeText={setTextNomeProd}
          value={textNomeProd}
          placeholder="Digite o nome do produto"
        />
        <ThemedText type="defaultSemiBold">Taxa de juros anual (%):</ThemedText>
        <TextInput
          style={styles.input}
          onChangeText={setTextTxJurAnual}
          value={textTxJurAnual}
          placeholder="0,00"
          keyboardType='decimal-pad'
        />
        <ThemedText type="defaultSemiBold">Prazo máximo (em meses):</ThemedText>
        <TextInput
          style={styles.input}
          onChangeText={setTextPrzMax}
          value={textPrzMax}
          placeholder="0"
          keyboardType='numeric'
        />
        <Button
          title="Cadastrar"
          onPress={() => enviarCadastroMock()}
          color={'#0048b3'}
          disabled={textNomeProd == ''  || textPrzMax == '' || textTxJurAnual == ''}
        />          
      </ParallaxScrollView>
    </KeyboardAvoidingView>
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
  }
});
