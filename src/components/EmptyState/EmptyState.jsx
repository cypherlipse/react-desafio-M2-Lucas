import styles from "./EmptyState.module.css"

function EmptyState() {
  return (
    <p className={styles.empty}>
      Nenhuma tarefa cadastrada ainda.
    </p>
  )
}

export default EmptyState