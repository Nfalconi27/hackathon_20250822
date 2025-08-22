export function calcularFinanciamento(valorTotal, prazo, taxaAnual) {
  const taxaEfetivaMensal = Math.pow(1 + taxaAnual / 100, 1/12) - 1; // mensal em decimal
  const parcelaMensal = valorTotal * (taxaEfetivaMensal * Math.pow(1 + taxaEfetivaMensal, prazo)) /
                        (Math.pow(1 + taxaEfetivaMensal, prazo) - 1);
  const valorTotalComJuros = parcelaMensal * prazo;


  let saldo = valorTotal;
  const memoria = [];
  
  for (let mes = 1; mes <= prazo; mes++) {
    const juros = saldo * taxaEfetivaMensal;
    const amortizacao = parcelaMensal - juros;
    saldo -= amortizacao;
    memoria.push({
      mes,
      juros: juros.toFixed(2),
      amortizacao: amortizacao.toFixed(2),
      saldo: saldo.toFixed(2)
    });
  }

  return {
    taxaEfetivaMensal: (taxaEfetivaMensal*100).toFixed(2) + '%',
    parcelaMensal: parcelaMensal.toFixed(2),
    valorTotalComJuros: valorTotalComJuros.toFixed(2),
    memoria
  };
}
