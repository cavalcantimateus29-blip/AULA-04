// Exercício 3 — Componente irmão que só exibe.
// Recebe o tema por prop e reflete a mudança feita no outro componente,
// sem ter useState próprio para esse dado.
export default function Previa({ tema }) {
  const escuro = tema === "escuro"
  return (
    <div
      style={{
        background: escuro ? "#0f172a" : "#f8fafc",
        color: escuro ? "#f8fafc" : "#0f172a",
        border: "1px solid #94a3b8",
        borderRadius: 8,
        padding: 16,
        marginTop: 12,
      }}
    >
      <p>Tema atual: {tema}</p>
      <p>Esta prévia muda junto com os botões, porque os dois irmãos leem o mesmo estado que mora no pai.</p>
    </div>
  )
}
