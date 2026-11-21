function dinheiro(v) {
  return Number(v || 0).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

function confirmacaoTexto(status) {
  var mapa = {
    confirmado: 'Confirmado',
    aguardando_confirmacao: 'Aguardando confirmação da loja',
    aguardando_pagamento: 'Aguardando pagamento Pix'
  };
  return mapa[status] || status || 'Confirmado';
}

function formatarDataHora(valor) {
  if (!valor) return '-';
  var data = new Date(valor);
  if (Number.isNaN(data.getTime())) return '-';
  return data.toLocaleString('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' });
}

function escapeHtml(v) {
  return String(v ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');
}

function limparTelefone(t) {
  return String(t || '').replace(/\D/g, '');
}

function statusCurto(status) {
  var mapa = {
    recebido: 'Recebido',
    aguardando_entregador: 'Aguardando entregador',
    separando: 'Separando',
    em_preparo: 'Em preparo',
    saiu_para_entrega: 'A caminho',
    entregue: 'Entregue',
    cancelado: 'Cancelado'
  };
  return mapa[status] || String(status || '-').replaceAll('_', ' ');
}

function pagamentoCurto(status) {
  var mapa = {
    pago: 'Pago',
    aguardando_pix: 'Aguardando Pix',
    recusado: 'Recusado',
    expirado: 'Expirado'
  };
  return mapa[status] || String(status || 'Pix').replaceAll('_', ' ');
}

function pedidoFinalizado(status) {
  return ['entregue', 'cancelado'].includes(String(status || '').toLowerCase());
}

function limparPedidosAntigos(pedidos) {
  return (pedidos || []).filter(function(p) {
    return !pedidoFinalizado(p.status);
  }).slice(0, 8);
}
