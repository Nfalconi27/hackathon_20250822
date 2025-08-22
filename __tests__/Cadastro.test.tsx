import Cadastro from '@/app/(tabs)/cadastro';
import { render } from '@testing-library/react-native';
import React from 'react';

test('renderiza título Cadastro', () => {
  const { getByText } = render(<Cadastro />);
  expect(getByText('Cadastro')).toBeTruthy();
});
