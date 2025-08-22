import { AntDesign } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet } from 'react-native';
import { Dropdown } from 'react-native-element-dropdown';

export type Produto = {
  produto: string;
  taxa: string;
  przMax: number | null;
};

type Props = {
  pickedProduto: Produto | null;
  setPickedProduto: (produto: Produto | null) => void;
};

const itensMock: Produto[] = [
  { produto: 'Produto 1', taxa: '11,1%', przMax: 10 },
  { produto: 'Produto 2', taxa: '17,2%', przMax: 20 },
  { produto: 'Produto 3', taxa: '21,3%', przMax: 30 },
  { produto: 'Produto 4', taxa: '14,4%', przMax: 40 },
  { produto: 'Produto 5', taxa: '31,5%', przMax: 50 },
  { produto: 'Produto 6', taxa: '12,6%', przMax: 60 },
  { produto: 'Produto 7', taxa: '21,7%', przMax: 70 },
  { produto: 'Produto 8', taxa: '11,8%', przMax: 80 },
];

export const DropdownProduto: React.FC<Props> = ({ pickedProduto, setPickedProduto }) => {
  return (
    <Dropdown
      style={styles.dropdown}
      placeholderStyle={styles.placeholderStyle}
      selectedTextStyle={styles.selectedTextStyle}
      inputSearchStyle={styles.inputSearchStyle}
      iconStyle={styles.iconStyle}
      data={itensMock}
      search
      maxHeight={300}
      labelField="produto"
      valueField="produto"
      placeholder="Selecione o tipo de empréstimo"
      searchPlaceholder="Buscar..."
      value={pickedProduto?.produto}
      onChange={item => setPickedProduto(item as Produto)}
      renderLeftIcon={() => (
        <AntDesign name="exclamationcircle" size={24} color="#0048b3" style={styles.icon}/>
      )}
    />
  );
};

const styles = StyleSheet.create({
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
