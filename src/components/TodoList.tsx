
import { useState } from 'react';
import type { FormEvent, ChangeEvent } from 'react';

interface Todo {
  id: number;
  text: string;
  completed: boolean;
}

function TodoList() {
  const [todos, setTodos] = useState<Todo[]>([
    { id: 1, text: 'Belajar React Hooks', completed: false },
    { id: 2, text: 'Membangun Aplikasi Todo', completed: false },
  ]);

  const [newTodoText, setNewTodoText] = useState('');

  const addTodo = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (newTodoText.trim() === '') return;

    const newTodo: Todo = {
      id:
        todos.length > 0
          ? Math.max(...todos.map((todo) => todo.id)) + 1
          : 1,
      text: newTodoText.trim(),
      completed: false,
    };

    setTodos((prevTodos) => [...prevTodos, newTodo]);
    setNewTodoText('');
  };

  const toggleTodo = (id: number) => {
    setTodos((prevTodos) =>
      prevTodos.map((todo) =>
        todo.id === id
          ? { ...todo, completed: !todo.completed }
          : todo
      )
    );
  };

  const deleteTodo = (id: number) => {
    setTodos((prevTodos) =>
      prevTodos.filter((todo) => todo.id !== id)
    );
  };

  const handleTextChange = (e: ChangeEvent<HTMLInputElement>) => {
    setNewTodoText(e.target.value);
  };

  return (
    <div>
      <h2>Daftar Tugas</h2>

      <form onSubmit={addTodo}>
        <input
          type="text"
          value={newTodoText}
          onChange={handleTextChange}
          placeholder="Tambahkan tugas baru..."
        />

        <button type="submit">Tambah</button>
      </form>

      <ul>
        {todos.map((todo) => (
          <li
            key={todo.id}
            style={{
              textDecoration: todo.completed ? 'line-through' : 'none',
            }}
          >
            <span
              onClick={() => toggleTodo(todo.id)}
              style={{ cursor: 'pointer' }}
            >
              {todo.text}
            </span>

            <button
              type="button"
              onClick={() => deleteTodo(todo.id)}
              style={{ marginLeft: '10px' }}
            >
              Hapus
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TodoList;
