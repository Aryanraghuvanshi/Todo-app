import { useState } from 'react'

const TodoItem = ({ todo, onDelete, onToggleComplete, onUpdate }) => {
  const [isEditing, setIsEditing] = useState(false)
  const [editText, setEditText] = useState(todo.text)

  const handleEdit = () => {
    if (isEditing) {
      onUpdate(todo.id, editText)
    }
    setIsEditing(!isEditing)
  }

  const handleCancel = () => {
    setEditText(todo.text)
    setIsEditing(false)
  }

  return (
    <li className="px-6 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center">
          <input
            type="checkbox"
            checked={todo.completed}
            onChange={() => onToggleComplete(todo.id)}
            className="h-5 w-5 text-blue-600 rounded focus:ring-blue-500"
          />
          
          <div className="ml-3">
            {isEditing ? (
              <input
                type="text"
                value={editText}
                onChange={(e) => setEditText(e.target.value)}
                className="px-2 py-1 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                autoFocus
              />
            ) : (
              <p className={`text-sm font-medium ${todo.completed ? 'line-through text-gray-400' : 'text-gray-900'}`}>
                {todo.text}
              </p>
            )}
            <p className="text-xs text-gray-500">Added: {todo.date}</p>
          </div>
        </div>
        
        <div className="flex space-x-2">
          {isEditing ? (
            <>
              <button
                onClick={handleEdit}
                className="text-sm bg-blue-500 hover:bg-blue-600 text-white px-2 py-1 rounded"
              >
                Save
              </button>
              <button
                onClick={handleCancel}
                className="text-sm bg-gray-500 hover:bg-gray-600 text-white px-2 py-1 rounded"
              >
                Cancel
              </button>
            </>
          ) : (
            <>
              <button
                onClick={handleEdit}
                className="text-sm bg-blue-100 hover:bg-blue-200 text-blue-800 px-2 py-1 rounded"
              >
                Edit
              </button>
              <button
                onClick={() => onDelete(todo.id)}
                className="text-sm bg-red-100 hover:bg-red-200 text-red-800 px-2 py-1 rounded"
              >
                Delete
              </button>
            </>
          )}
        </div>
      </div>
    </li>
  )
}

export default TodoItem