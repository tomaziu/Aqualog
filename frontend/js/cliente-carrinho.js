function totalCarrinhoBruto() {
  return carrinho.reduce(function(total, item) {
    return total + Number(item.preco) * Number(item.quantidade);
  }, 0);
}

function descontoCarrinho() {
  if (!cupomAplicado) return 0;
  return totalCarrinhoBruto() * Number(cupomAplicado.percentual || 0) / 100;
}

function totalCarrinho() {
  return Math.max(0, totalCarrinhoBruto() - descontoCarrinho());
}

function produtoPorId(id) {
  return produtos.find(function(p) { return Number(p.id) === Number(id); });
}

function itemCarrinho(id) {
  return carrinho.find(function(item) { return Number(item.produto_id) === Number(id); });
}

function resumoCarrinho() {
  return carrinho.map(function(item) {
    return item.nome + ' x' + item.quantidade;
  }).join(', ');
}
