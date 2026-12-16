import Aula04 from "./aula04/Aula04.jsx"

// App só monta a tela da Aula 04 de PTAC2.
export default function App() {
  return (
    <div className="pagina">
      <header className="topo">
        <h1>PTAC2 — Aula 04</h1>
        <p>Renderização Condicional, Composição e Lifting State Up</p>
      </header>
      <main>
        <Aula04 />
      </main>
      <footer className="rodape">
        <p>PTAC2 — Programação e Tecnologias para Aplicações Cliente 2</p>
      </footer>
    </div>
  )
}
