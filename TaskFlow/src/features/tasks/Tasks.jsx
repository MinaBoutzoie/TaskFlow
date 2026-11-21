
import { useSelector, useDispatch } from 'react-redux'
import { useState } from 'react'
import { addTask, deleteTask, toggleTask } from './tasksSlice'

function Tasks() {
  const tasks = useSelector(state => state.tasks)
  const dispatch = useDispatch()
  const [title, setTitle] = useState('')

  const handleAdd = () => {
    if (title.trim()) {
      dispatch(addTask({
        id: Date.now(),
        title: title,
        completed: false,
      }))
      setTitle('')
    }
  }

  return (
    <div>
      <h1>Gestion des tâches</h1>

      <input
        value={title}
        onChange={e => setTitle(e.target.value)}
        placeholder="Nouvelle tâche"
      />

      <button onClick={handleAdd}>Ajouter</button>

      {tasks.map(task => (
        <div key={task.id}>
          <span>{task.title}</span>

          <button onClick={() => dispatch(toggleTask(task.id))}>
            {task.completed ? 'Terminée' : 'En cours'}
          </button>

          <button onClick={() => dispatch(deleteTask(task.id))}>
            Supprimer
          </button>
        </div>
      ))}
    </div>
  )
}

export default Tasks
