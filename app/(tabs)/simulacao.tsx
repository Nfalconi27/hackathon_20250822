import ParallaxScrollView from '@/components/ParallaxScrollView';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { Image } from 'expo-image';
import { useRef, useState } from 'react';
import { Alert, Button, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, TextInput, View } from 'react-native';
import { calcularFinanciamento } from "../../scripts/calculoFinanciamento";
import { DropdownProduto, Produto } from '../dropdownProduto';

export default function Simulacao() {
  const [textVlr, setVlr] = useState('');
  const [textPrz, setTextPrz] = useState('');
  const [pickedProduto, setPickedProduto] = useState<Produto | null>(null);
  const scrollRef = useRef<ScrollView>(null);

  const scrollToY = (position: number) => {
    scrollRef.current?.scrollTo({ y: position, animated: true });
  };

  type DadosFinanciamento = ReturnType<typeof calcularFinanciamento>;
  const [dadosFinanciamento, setDadosFinanciamento] = useState<DadosFinanciamento | null>(null);

  const fazerSimulacaoMock = (valorTotal: number, prazo: number, taxaAnual: number) => {
    const res = calcularFinanciamento(valorTotal, prazo, taxaAnual);
    setDadosFinanciamento(res);
  };

  const fazerSimulacao = async () => {
    try {
      const response = await fetch('https://dbhackathon.database.windows.net/produtos', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          nomeProduto: pickedProduto?.produto,
          valor: textVlr,
          prazo: textPrz,
        }),
      });
      const data = await response.json();
      console.log('Dados da simulação:', data);
    } catch (error) {
      console.error('Erro ao simular empréstimo:', error);
      Alert.alert('Erro ao simular empréstimo')
    }
  };
  
  return (
    <KeyboardAvoidingView
          style={{ flex: 1 }}
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          keyboardVerticalOffset={Platform.OS === 'ios' ? 60 : 0}
        >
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
          <ThemedText type="title">Simulação</ThemedText>
        </ThemedView>
        <ThemedText>Faça aqui sua simulação de empréstimo.</ThemedText>
        <DropdownProduto pickedProduto={pickedProduto} setPickedProduto={setPickedProduto} />
        {(pickedProduto?.produto != "" && pickedProduto?.produto != null) && 
          <>
            <ThemedText style={{ fontWeight: 'bold'}}>Taxa anual: {pickedProduto?.taxa} | Prazo Máximo: {pickedProduto?.przMax}</ThemedText>
            <ThemedText style={{ fontSize: 30, fontWeight: 'bold'}}>Valor:</ThemedText>
            <TextInput
                style={styles.input}
                onChangeText={setVlr}
                value={textVlr}
                placeholder="R$ 0,00"
                keyboardType='numeric'
              />
            
            <ThemedText style={{ fontSize: 30, fontWeight: 'bold'}}>
              Prazo (meses):
            </ThemedText> 
            <TextInput
                style={styles.input}
                onChangeText={setTextPrz}
                value={textPrz}
                placeholder="0"
                keyboardType='numeric'
              />        
            <Button
              title="Simular"
              onPress={() => {fazerSimulacaoMock(parseFloat(textVlr), parseInt(textPrz, 10), parseFloat(pickedProduto?.taxa)); scrollToY(100)}}
              disabled={textVlr == ''  || textPrz == ''}
            />  
            {dadosFinanciamento && (
            <>
              <View style={{ height: 1, backgroundColor: '#ccc', marginVertical: 10 }} />
              <ThemedText>Parcela mensal: <ThemedText style={{fontWeight: 'bold'}}>R$ {dadosFinanciamento.parcelaMensal}</ThemedText></ThemedText>
              <ThemedText>Total com juros: <ThemedText style={{fontWeight: 'bold'}}>R$ {dadosFinanciamento.valorTotalComJuros}</ThemedText></ThemedText>
              <View style={{ height: 1, backgroundColor: '#ccc', marginVertical: 10 }} />
              <ThemedText style={{ fontSize: 24, fontWeight: 'bold'}}>Memória de Cálculo</ThemedText>
              {dadosFinanciamento.memoria.map(item => (
                <ThemedText key={item.mes}>
                  <ThemedText style={{fontWeight: 'bold'}}>Mês {item.mes}:</ThemedText> Juros R$ {item.juros} | Amortização R$ {item.amortizacao} | Saldo R$ {item.saldo}
                </ThemedText>
              ))}
            </>
          )}         
          </>
          
        }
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
  },
  dropdown: {
      margin: 16,
      height: 50,
      borderBottomColor: 'gray',
      borderBottomWidth: 0.5,
    },
    icon: {
      marginRight: 5,
    },
    placeholderStyle: {
      fontSize: 16,
    },
    selectedTextStyle: {
      fontSize: 16,
    },
    iconStyle: {
      width: 20,
      height: 20,
    },
    inputSearchStyle: {
      height: 40,
      fontSize: 16,
    }
});
