// Exercício 3 — Componente irmão que só dispara a mudança.
// Não guarda estado próprio: recebe o tema e a função de atualização
// por props (lifting state up).
export default function BotoesDeTema({ tema, aoTrocarTema }) {
  return (
    <div>
      <button type="button" onClick={() => aoTrocarTema("claro")} disabled={tema === "claro"}>
        Claro
      </button>{" "}
      <button type="button" onClick={() => aoTrocarTema("escuro")} disabled={tema === "escuro"}>
        Escuro
      </button>
    </div>
  )
}
