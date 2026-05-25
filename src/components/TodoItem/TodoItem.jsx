import styles from "./TodoItem.module.css"

function TodoItem({ tarefa, alternarConcluida, removerTarefa }) {
  return (
    <li className={styles.item}>
      <span
        onClick={() => alternarConcluida(tarefa.id)}
        className={tarefa.concluida ? styles.concluida : ""}
      >
        {tarefa.texto}
      </span>

      <button onClick={() => removerTarefa(tarefa.id)}>
        Remover
      </button>
    </li>
  )
}

export default TodoItem