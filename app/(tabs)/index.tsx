import ParallaxScrollView from '@/components/ParallaxScrollView';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { Image } from 'expo-image';
import { useNavigation } from 'expo-router';
import { Pressable, StyleSheet } from 'react-native';

export default function HomeScreen() {
  const navigation = useNavigation();
  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#d0e0e3', dark: '#09161aff' }}
      headerImage={
        <Image
          source={require('@/assets/images/caixa_2cores_positiva.png')}
          style={styles.caixaLogo}
          contentFit="contain"
        />
      }>
      <ThemedView style={styles.titleContainer}>
        <ThemedText type="title">Simula Crédito CAIXA</ThemedText>
      </ThemedView>
      <ThemedView style={styles.stepContainer}>
        <Pressable onPress={()=>navigation.navigate("cadastro")}
          style={({ pressed }) => [
            {
              backgroundColor: pressed ? '#ddd' : '#eee',
              paddingVertical: 12,
              paddingHorizontal: 20,
              borderRadius: 8,
            }
          ]}>
          <ThemedText type="subtitle">Cadastro</ThemedText>
          <ThemedText>
            Cadastro de <ThemedText type="defaultSemiBold">novos</ThemedText> produtos de empréstimo.          
          </ThemedText>
        </Pressable>
      </ThemedView>
      <ThemedView style={styles.stepContainer}>
        <Pressable onPress={()=>navigation.navigate("produtos")}
          style={({ pressed }) => [
            {
              backgroundColor: pressed ? '#ddd' : '#eee',
              paddingVertical: 12,
              paddingHorizontal: 20,
              borderRadius: 8,
            }
          ]}>
          <ThemedText type="subtitle">Produtos</ThemedText>
          <ThemedText>
            Visualização dos <ThemedText type="defaultSemiBold">produtos</ThemedText> existentes.          
          </ThemedText>
        </Pressable>
      </ThemedView>
      <ThemedView style={styles.stepContainer}>
        <Pressable onPress={()=>navigation.navigate("simulacao")}
          style={({ pressed }) => [
            {
              backgroundColor: pressed ? '#ddd' : '#eee',
              paddingVertical: 12,
              paddingHorizontal: 20,
              borderRadius: 8,
            }
          ]}>
          <ThemedText type="subtitle">Simulação</ThemedText>
          <ThemedText>
            <ThemedText type="defaultSemiBold">Simulador</ThemedText> de empréstimos com base nos dados cadastrados.          
          </ThemedText>
        </Pressable>
      </ThemedView>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  stepContainer: {
    gap: 8,
    marginBottom: 8,
  },
  caixaLogo: {
    height: 120,
    width: 320,
    bottom: 0,
    left: 30,
    position: 'absolute',
  },
});
