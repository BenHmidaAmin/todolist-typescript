import React from 'react';
import { Todo } from '../App';

interface Props {
  todos: Todo[];
  settodos: React.Dispatch<React.SetStateAction<Todo[]>>;
}

const Todolist = ({ todos, settodos }: Props) => {
  const toggleDone = (id: string) => {
    settodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t))
    );
  };

  const handleDelete = (id: string) => {
    settodos((prev) => prev.filter((t) => t.id !== id));
  };

  if (todos.length === 0) {
    return (
      <div className="empty-state">
        <p>Nothing here yet — add your first task.</p>
      </div>
    );
  }

  return (
    <div className="todolist">
      {todos.map((el, index) => (
        <div key={el.id} className={`todo${el.done ? ' done' : ''}`}>
          <span className="todo-number">{String(index + 1).padStart(2, '0')}</span>
          <div
            className="todo-checkbox"
            onClick={() => toggleDone(el.id)}
            role="checkbox"
            aria-checked={el.done}
            tabIndex={0}
            onKeyDown={(e) => e.key === 'Enter' && toggleDone(el.id)}
          />
          <h3>{el.todo}</h3>
          <button
            className="todo-delete"
            onClick={() => handleDelete(el.id)}
            aria-label="Delete task"
          >
            ×
          </button>
        </div>
      ))}
    </div>
  );
};

export default Todolist;