import { useState } from "react"
import styles from "./TodoForm.module.css"

function TodoForm({ adicionarTarefa }) {
  const [texto, setTexto] = useState("")

  function enviarFormulario(event) {
    event.preventDefault()

    if (texto === "") {
      alert("Digite uma tarefa!")
      return
    }

    adicionarTarefa(texto)
    setTexto("")
  }

  return (
    <form onSubmit={enviarFormulario} className={styles.form}>
      <input
        type="text"
        placeholder="Digite uma tarefa..."
        value={texto}
        onChange={(event) => setTexto(event.target.value)}
      />

      <button type="submit">Adicionar</button>
    </form>
  )
}

export default TodoForm