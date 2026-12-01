// Leitura e escrita no localStorage com try/catch (modo privado, cota cheia, bloqueio).
const PREFIXO = 'fapguia:'

export function ler(chave, padrao) {
  try {
    const bruto = window.localStorage.getItem(PREFIXO + chave)
    return bruto === null ? padrao : JSON.parse(bruto)
  } catch {
    return padrao
  }
}

export function gravar(chave, valor) {
  try {
    window.localStorage.setItem(PREFIXO + chave, JSON.stringify(valor))
  } catch {
    // Sem armazenamento: o guia funciona, só não lembra a escolha.
  }
}

export function apagar(chave) {
  try {
    window.localStorage.removeItem(PREFIXO + chave)
  } catch {
    // ignorado
  }
}
