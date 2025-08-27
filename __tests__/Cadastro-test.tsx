import { ThemedText } from '@/components/ThemedText';
import { fireEvent, render } from '@testing-library/react-native';
import { Image } from 'expo-image';
import React from 'react';
import { TextInput, View } from 'react-native';

describe("ThemedText", () => {
  it("renderiza o texto 'Cadastro'", () => {
    const { getByText } = render(<ThemedText type="title">Cadastro</ThemedText>);
    expect(getByText("Cadastro")).toBeTruthy();
  });
  it("renderiza o subtítulo com a instrução", () => {
    const { getByText } = render(
      <ThemedText>Cadastre seu novo produto de empréstimo.</ThemedText>
    );
    expect(
      getByText("Cadastre seu novo produto de empréstimo.")).toBeTruthy();
  });
  it("renderiza o subtítulo com a instrução", () => {
    const { getByText } = render(
      <ThemedText type="defaultSemiBold">Nome do produto:</ThemedText>
    );
    expect(
      getByText("Nome do produto:")).toBeTruthy();
  });
  it("renderiza o subtítulo com a instrução", () => {
    const { getByText } = render(
      <ThemedText type="defaultSemiBold">Taxa de juros anual (%):</ThemedText>
    );
    expect(
      getByText("Taxa de juros anual (%):")).toBeTruthy();
  });
  it("renderiza o subtítulo com a instrução", () => {
    const { getByText } = render(
      <ThemedText type="defaultSemiBold">Prazo máximo (em meses):</ThemedText>
    );
    expect(
      getByText("Prazo máximo (em meses):")).toBeTruthy();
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

const FormScreen = () => {
  const [textNomeProd, setTextNomeProd] = React.useState("");
  const [textTxJurAnual, setTextTxJurAnual] = React.useState("");
  const [textPrzMax, setTextPrzMax] = React.useState("");

  return (
    <View>
      <TextInput
        testID="input-nome-produto"
        style={{ borderWidth: 1 }}
        onChangeText={setTextNomeProd}
        value={textNomeProd}
        placeholder="Digite o nome do produto"
      />

      <TextInput
        testID="input-tx-jur-anual"
        style={{ borderWidth: 1 }}
        onChangeText={setTextTxJurAnual}
        value={textTxJurAnual}
        placeholder="0,00"
        keyboardType="decimal-pad"
      />

      <TextInput
        testID="input-prz-max"
        style={{ borderWidth: 1 }}
        onChangeText={setTextPrzMax}
        value={textPrzMax}
        placeholder="0"
        keyboardType="numeric"
      />
    </View>
  );
};

describe("FormScreen", () => {
  it("permite preencher todos os campos", () => {
    const { getByPlaceholderText } = render(<FormScreen />);

    const inputNome = getByPlaceholderText("Digite o nome do produto");
    const inputTxJur = getByPlaceholderText("0,00");
    const inputPrzMax = getByPlaceholderText("0");

    fireEvent.changeText(inputNome, "ProdutoTeste");
    fireEvent.changeText(inputTxJur, "12,5");
    fireEvent.changeText(inputPrzMax, "36");

    expect(inputNome.props.value).toBe("ProdutoTeste");
    expect(inputTxJur.props.value).toBe("12,5");
    expect(inputTxJur.props.keyboardType).toBe("decimal-pad");
    expect(inputPrzMax.props.value).toBe("36");
    expect(inputPrzMax.props.keyboardType).toBe("numeric");
  });
});

