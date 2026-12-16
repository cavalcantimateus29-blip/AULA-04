import { useState } from "react"
import BotoesDeTema from "./BotoesDeTema.jsx"
import Previa from "./Previa.jsx"

// Exercício 3 — Lifting state up: o estado `tema` mora aqui, no pai
// comum, e desce como props para os dois filhos. Dados descem,
// eventos sobem: BotoesDeTema avisa o pai, o pai atualiza e a
// Previa recebe o valor novo.
export default function SeletorDeTema() {
  const [tema, setTema] = useState("claro")

  return (
    <div>
      <BotoesDeTema tema={tema} aoTrocarTema={setTema} />
      <Previa tema={tema} />
    </div>
  )
}
