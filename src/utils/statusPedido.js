// Exercício 2 — Padrão Module: função utilitária fora do componente.
// O objeto funciona como tabela de tradução: a chave entra, o texto sai.
// Chave que não existe devolve undefined, e o ?? entra com o texto
// de segurança. Sem cadeia de if/else if.
export function rotuloDoStatus(status) {
  const rotulos = {
    entregue: "Entregue ✅",
    atrasado: "Atrasado ⚠️",
    em_transito: "Em trânsito 🚚",
    preparando: "Preparando 📦",
  }
  return rotulos[status] ?? "Status desconhecido"
}
