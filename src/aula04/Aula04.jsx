import Notificacao from "./Notificacao.jsx"
import SeletorDeTema from "./SeletorDeTema.jsx"
import { rotuloDoStatus } from "../utils/statusPedido.js"

// Aula 04 — Renderização Condicional, Composição e Lifting State Up.
export default function Aula04() {
  const statusTestados = ["entregue", "atrasado", "em_transito", "preparando", "cancelado"]

  return (
    <section id="aula04">
      <h2>Aula 04 — Renderização Condicional, Composição e Lifting State Up</h2>

      <h3>Exercício 1 — Notificacao (early return + ternário)</h3>
      <Notificacao mensagens={[]} />
      <Notificacao mensagens={["Bem-vindo!"]} />
      <Notificacao mensagens={["Um", "Dois", "Três"]} />

      <h3>Exercício 2 — rotuloDoStatus (objeto de tradução + ??)</h3>
      <ul>
        {statusTestados.map((status) => (
          <li key={status}>
            {status}: {rotuloDoStatus(status)}
          </li>
        ))}
      </ul>

      <h3>Exercício 3 — Lifting state up (BotoesDeTema + Previa)</h3>
      <SeletorDeTema />
    </section>
  )
}
