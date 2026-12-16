import Notificacao from "./Notificacao.jsx"
import SeletorDeTema from "./SeletorDeTema.jsx"
import { rotuloDoStatus } from "../utils/statusPedido.js"

// Página da Aula 04: cada exercício fica no seu cartão,
// na ordem em que a apostila apresentou.
export default function Aula04() {
  const statusTestados = ["entregue", "atrasado", "em_transito", "preparando", "cancelado"]

  return (
    <section id="aula04">
      <h2>Renderização Condicional, Composição e Lifting State Up</h2>

      <div className="exercicio">
        <h3>Exercício 1 — Notificações</h3>
        <Notificacao mensagens={[]} />
        <Notificacao mensagens={["Bem-vindo!"]} />
        <Notificacao mensagens={["Um", "Dois", "Três"]} />
      </div>

      <div className="exercicio">
        <h3>Exercício 2 — Status do pedido</h3>
        <ul>
          {statusTestados.map((status) => (
            <li key={status}>
              {status}: {rotuloDoStatus(status)}
            </li>
          ))}
        </ul>
      </div>

      <div className="exercicio">
        <h3>Exercício 3 — Tema claro e escuro</h3>
        <SeletorDeTema />
      </div>
    </section>
  )
}
