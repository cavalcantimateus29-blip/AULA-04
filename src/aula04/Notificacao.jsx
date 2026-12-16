// Exercício 1 — Renderização condicional com early return e ternário.
// Recebe a prop `mensagens` (array). O early return cuida do caso 0;
// o ternário decide entre singular e plural.
export default function Notificacao({ mensagens }) {
  if (mensagens.length === 0) {
    return <p>Nenhuma notificação nova.</p>
  }

  const quantidade = mensagens.length
  return (
    <p>
      Você tem {quantidade}{" "}
      {quantidade === 1 ? "notificação nova" : "notificações novas"}.
    </p>
  )
}
