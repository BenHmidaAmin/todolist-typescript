import React, { useState } from 'react';
import './App.css';
import InputField from './components/InputField';
import Todolist from './components/Todolist';

export interface Todo {
  id: string;
  todo: string;
  done: boolean;
}

function App() {
  const [todo, setTodo] = useState<string>('');
  const [todos, setTodos] = useState<Todo[]>([]);

  const pendingCount = todos.filter((t) => !t.done).length;

  return (
    <div className="App">
      <header className="app-header">
        <div className="app-header-left">
          <h1>My <em>Tasks</em></h1>
        </div>
        <div className="app-header-right">
          {new Date().toLocaleDateString('en-US', { weekday: 'long' })}<br />
          {new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
        </div>
      </header>

      <div className="task-count">
        {pendingCount === 0 ? 'All done' : `${pendingCount} task${pendingCount !== 1 ? 's' : ''} remaining`}
      </div>

      <InputField todo={todo} settodo={setTodo} todos={todos} settodos={setTodos} />
      <Todolist todos={todos} settodos={setTodos} />
    </div>
  );
}

export default App;