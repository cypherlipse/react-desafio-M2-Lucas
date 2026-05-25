import { useState } from "react"
import styles from "./App.module.css"

import TodoForm from "./components/TodoForm/TodoForm"
import TodoList from "./components/TodoList/TodoList"
import EmptyState from "./components/EmptyState/EmptyState"

function App() {
  const [tarefas, setTarefas] = useState([])

  function adicionarTarefa(texto) {
    const novaTarefa = {
      id: Date.now(),
      texto: texto,
      concluida: false
    }

    setTarefas([...tarefas, novaTarefa])
  }

  function alternarConcluida(id) {
    const tarefasAtualizadas = tarefas.map((tarefa) => {
      if (tarefa.id === id) {
        return {
          ...tarefa,
          concluida: !tarefa.concluida
        }
      }

      return tarefa
    })

    setTarefas(tarefasAtualizadas)
  }

  function removerTarefa(id) {
    const tarefasFiltradas = tarefas.filter((tarefa) => tarefa.id !== id)

    setTarefas(tarefasFiltradas)
  }

  const totalConcluidas = tarefas.filter((tarefa) => tarefa.concluida).length

  return (
    <div className={styles.app}>
      <h1>Minha To-do List</h1>

      <TodoForm adicionarTarefa={adicionarTarefa} />

      <p className={styles.contador}>
        {tarefas.length} tarefas, {totalConcluidas} concluídas
      </p>

      {tarefas.length === 0 ? (
        <EmptyState />
      ) : (
        <TodoList
          tarefas={tarefas}
          alternarConcluida={alternarConcluida}
          removerTarefa={removerTarefa}
        />
      )}
    </div>
  )
}

export default App