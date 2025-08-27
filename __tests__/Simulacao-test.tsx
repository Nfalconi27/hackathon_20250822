import { ThemedText } from '@/components/ThemedText';
import { render } from '@testing-library/react-native';
import { Image } from 'expo-image';
import React from 'react';

describe("ThemedText", () => {
  it("renderiza o texto 'Simulação'", () => {
    const { getByText } = render(<ThemedText type="title">Simulação</ThemedText>);
    expect(getByText("Simulação")).toBeTruthy();
  });
  it("renderiza o subtítulo com a instrução", () => {
    const { getByText } = render(
      <ThemedText>Faça aqui sua simulação de empréstimo.</ThemedText>
    );
    expect(
      getByText("Faça aqui sua simulação de empréstimo.")).toBeTruthy();
  });
  it("renderiza o subtítulo com a instrução", () => {
    const { getByText } = render(
      <ThemedText type="defaultSemiBold">Prazo (meses):</ThemedText>
    );
    expect(
      getByText("Prazo (meses):")).toBeTruthy();
  });
  it("renderiza o subtítulo com a instrução", () => {
    const { getByText } = render(
      <ThemedText type="defaultSemiBold">Parcela mensal:</ThemedText>
    );
    expect(
      getByText("Parcela mensal:")).toBeTruthy();
  });
  it("renderiza o subtítulo com a instrução", () => {
    const { getByText } = render(
      <ThemedText type="defaultSemiBold">Total com juros:</ThemedText>
    );
    expect(
      getByText("Total com juros:")).toBeTruthy();
  });
});

describe("Image", () => {
  it("renderiza imagem caixaLogo", () => {
    const { getByTestId } = render(
      <Image
        testID="caixaLogo"
        source={require('@/assets/images/caixa_elemento_cor_chapado_positivo.png')}
      />
    );
    expect(getByTestId("caixaLogo")).toBeTruthy();
  });
})


