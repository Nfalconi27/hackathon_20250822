import { DropdownProduto } from '@/app/dropdownProduto';
import { ThemedText } from '@/components/ThemedText';
import { render } from '@testing-library/react-native';
import { Image } from 'expo-image';
import React from 'react';
import { View } from 'react-native';

describe("ThemedText", () => {
  it("renderiza o texto 'Produtos'", () => {
    const { getByText } = render(<ThemedText type="title">Produtos</ThemedText>);
    expect(getByText("Produtos")).toBeTruthy();
  });
  it("renderiza o subtítulo com a instrução", () => {
    const { getByText } = render(
      <ThemedText>Selecione um produto de empréstimo existente para visualizar suas informações.</ThemedText>
    );
    expect(
      getByText("Selecione um produto de empréstimo existente para visualizar suas informações.")).toBeTruthy();
  });
  it("renderiza o subtítulo com a instrução", () => {
    const { getByText } = render(
      <ThemedText type="defaultSemiBold">Taxa de juros anual:</ThemedText>
    );
    expect(
      getByText("Taxa de juros anual:")).toBeTruthy();
  });
  it("renderiza o subtítulo com a instrução", () => {
    const { getByText } = render(
      <ThemedText type="defaultSemiBold">Prazo máximo:</ThemedText>
    );
    expect(
      getByText("Prazo máximo:")).toBeTruthy();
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
const produtoMock = {
  produto: "Empréstimo Pessoal",
  taxa: "12,5%",
  przMax: 36,
};

const FormScreen = () => {
  const [pickedProduto, setPickedProduto] = React.useState(produtoMock);

  return (
    <View>
      <DropdownProduto pickedProduto={pickedProduto} setPickedProduto={setPickedProduto} />
      {pickedProduto?.produto && (
        <>
          <ThemedText>Taxa de juros anual:</ThemedText>
          <ThemedText>{pickedProduto.taxa}</ThemedText>
          <ThemedText>Prazo máximo:</ThemedText>
          <ThemedText>{pickedProduto.przMax} meses</ThemedText>
        </>
      )}
    </View>
  );
};

describe("DropdownProduto com efeito", () => {
  it("mostra taxa e prazo quando um produto está selecionado", () => {
    const { getByText } = render(<FormScreen />);

    expect(getByText("Taxa de juros anual:")).toBeTruthy();
    expect(getByText("12,5%")).toBeTruthy();
    expect(getByText("Prazo máximo:")).toBeTruthy();
    expect(getByText("36 meses")).toBeTruthy();
  });
});

