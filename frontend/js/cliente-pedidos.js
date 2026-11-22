function renderCodigoPedido(data) {
  if (!data) return '';
  if (data.codigo_entrega) {
    return '<div class="delivery-code-card">' +
      '<span>Código de entrega liberado</span>' +
      '<strong>' + escapeHtml(data.codigo_entrega) + '</strong>' +
      '<small>Passe este código ao entregador somente quando receber o produto.</small>' +
    '</div>';
  }
  if (data.confirmacao_status === 'aguardando_pagamento') {
    return '<div class="delivery-code-card locked">' +
      '<span>Código bloqueado</span>' +
      '<small>Ele aparece aqui automaticamente depois que o Pix for aprovado.</small>' +
    '</div>';
  }
  return '';
}

function etapaPedido(pedido) {
  var status = String((pedido && pedido.status) || 'recebido').toLowerCase();
  var pagamento = String((pedido && pedido.pagamento_status) || '').toLowerCase();
  var confirmacao = String((pedido && pedido.confirmacao_status) || '').toLowerCase();
  if (status === 'cancelado' || pagamento === 'expirado') return -1;
  if (status === 'entregue') return 4;
  if (status === 'saiu_para_entrega') return 3;
  if (['aguardando_entregador', 'separando', 'em_preparo'].includes(status)) return 2;
  if (pagamento === 'pago' || confirmacao === 'confirmado') return 2;
  if (confirmacao === 'aguardando_pagamento' || pagamento === 'aguardando_pix') return 1;
  return 0;
}

function renderProgressoPedido(pedido) {
  var atual = etapaPedido(pedido || {});
  var cancelado = atual < 0;
  var etapas = ['Recebido', 'Pix', 'Preparo', 'Entrega', 'Entregue'];
  return '<div class="order-progress" aria-label="Progresso do pedido">' + etapas.map(function(nome, idx) {
    var classe = 'todo';
    if (cancelado) {
      classe = idx === 0 ? 'cancelled' : 'todo';
    } else if (idx < atual) {
      classe = 'done';
    } else if (idx === atual) {
      classe = 'active';
    }
    var texto = cancelado && idx === 0 ? 'Cancelado' : nome;
    return '<div class="progress-step ' + classe + '"><span>' + texto + '</span></div>';
  }).join('') + '</div>';
}

function renderResumoPedido(p) {
  var endereco = [p.cep, p.endereco, p.numero_casa, p.complemento, p.bairro, p.cidade, p.uf].filter(Boolean).join(', ');
  var resumoProdutos = p.produto || '-';
  var descontoLinha = Number(p.desconto_valor || 0) > 0
    ? '<div class="summary-item"><span>Cupom</span><b>' + escapeHtml(p.cupom_codigo || '-') + ' - ' + dinheiro(p.desconto_valor) + '</b></div>'
    : '';
  return '<div class="order-summary">' +
    '<strong>Pedido #' + escapeHtml(p.id) + '</strong>' +
    '<div class="summary-grid">' +
      '<div class="summary-item"><span>Pagamento</span><b>' + escapeHtml(pagamentoCurto(p.pagamento_status)) + '</b></div>' +
      '<div class="summary-item"><span>Produtos</span><b>' + escapeHtml(resumoProdutos) + '</b></div>' +
      '<div class="summary-item"><span>Total</span><b>' + dinheiro(p.total) + '</b></div>' +
      descontoLinha +
    '</div>' +
    '<div class="summary-line"><span>Endereço</span><b>' + escapeHtml(endereco || '-') + '</b></div>' +
  '</div>';
}
