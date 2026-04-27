import React, { useRef } from 'react';
import { Todo } from '../App';

interface Props {
  todo: string;
  settodo: React.Dispatch<React.SetStateAction<string>>;
  todos: Todo[];
  settodos: React.Dispatch<React.SetStateAction<Todo[]>>;
}

const InputField = ({ todo, settodo, todos, settodos }: Props) => {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleAdd = () => {
    const trimmed = todo.trim();
    if (!trimmed) return;

    settodos([
      ...todos,
      {
        id: crypto.randomUUID(),
        todo: trimmed,
        done: false,
      },
    ]);

    settodo('');
    inputRef.current?.focus();
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') handleAdd();
  };

  return (
    <div className="input">
      <input
        ref={inputRef}
        type="text"
        placeholder="Add a new task…"
        value={todo}
        onChange={(e) => settodo(e.target.value)}
        onKeyDown={handleKeyDown}
      />
      <button onClick={handleAdd}>Add</button>
    </div>
  );
};

export default InputField;