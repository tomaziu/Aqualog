function lerJson(chave, padrao) {
  try {
    return JSON.parse(localStorage.getItem(chave)) || padrao;
  } catch (e) {
    return padrao;
  }
}
