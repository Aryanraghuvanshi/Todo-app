import TodoItem from './TodoItem'

const TodoList = ({ todos, onDelete, onToggleComplete, onUpdate }) => {
  if (todos.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-gray-400 text-6xl mb-4">📝</div>
        <h3 className="text-lg font-medium text-gray-900">No tasks yet</h3>
        <p className="text-gray-500">Get started by adding a new task above</p>
      </div>
    )
  }

  return (
    <div className="bg-white shadow overflow-hidden sm:rounded-md">
      <ul className="divide-y divide-gray-200">
        {todos.map(todo => (
          <TodoItem
            key={todo.id}
            todo={todo}
            onDelete={onDelete}
            onToggleComplete={onToggleComplete}
            onUpdate={onUpdate}
          />
        ))}
      </ul>
    </div>
  )
}

export default TodoList