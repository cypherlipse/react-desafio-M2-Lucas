import TodoItem from "../TodoItem/TodoItem"
import styles from "./TodoList.module.css"

function TodoList({ tarefas, alternarConcluida, removerTarefa }) {
  return (
    <ul className={styles.lista}>
      {tarefas.map((tarefa) => (
        <TodoItem
          key={tarefa.id}
          tarefa={tarefa}
          alternarConcluida={alternarConcluida}
          removerTarefa={removerTarefa}
        />
      ))}
    </ul>
  )
}

export default TodoList