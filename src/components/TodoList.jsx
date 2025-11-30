import React, { useState } from 'react';
import TodoItem from './TodoItem';
import TodoInput from './TodoInput';

/**
 * ========================================
 * KONSEP: COMPOSITION (Komposisi Component)
 * ========================================
 *
 * Composition adalah proses menggabungkan banyak komponen
 * untuk menciptakan UI yang lebih kompleks.
 *
 * TodoList = TodoInput + Multiple TodoItem
 *
 * Manfaat Composition:
 * 1. Reusability: Component bisa digunakan ulang
 * 2. Maintainability: Mudah di-maintain karena terpisah
 * 3. Testability: Mudah di-test secara independent
 * 4. Separation of Concerns: Setiap component punya tanggung jawab sendiri
 */

/**
 * TodoList Component
 * Demonstrasi: Composition + State Management + List Rendering
 */
function TodoList() {
  /**
   * STATE MANAGEMENT
   * Mengelola array of todos
   * Setiap todo memiliki: id, text, completed
   */
  const [todos, setTodos] = useState([
    { id: 1, text: 'Belajar React Basics', completed: true },
    { id: 2, text: 'Pahami Konsep Component', completed: true },
    { id: 3, text: 'Praktik useState Hook', completed: false },
    { id: 4, text: 'Buat Aplikasi Todo List', completed: false },
  ]);

  /**
   * Function untuk menambah todo baru
   * Demonstrasi: Immutable state update
   *
   * PENTING: Jangan mutate state langsung!
   * ❌ SALAH: todos.push(newTodo)
   * ✅ BENAR: setTodos([...todos, newTodo])
   */
  const addTodo = (todoText) => {
    // Validasi: jangan tambah jika text kosong
    if (todoText.trim() === '') return;

    const newTodo = {
      id: Date.now(), // Simple unique ID generator
      text: todoText,
      completed: false,
    };

    // Spread operator untuk create new array (immutable)
    setTodos([...todos, newTodo]);
  };

  /**
   * Toggle completed status
   * Demonstrasi: Update specific item in array
   */
  const toggleTodo = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id
          ? { ...todo, completed: !todo.completed }
          : todo
      )
    );
  };

  /**
   * Delete todo
   * Demonstrasi: Remove item from array
   */
  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  /**
   * Derived State (Computed Values)
   * Nilai yang di-calculate dari state, bukan disimpan di state
   */
  const totalTodos = todos.length;
  const completedTodos = todos.filter((todo) => todo.completed).length;
  const activeTodos = totalTodos - completedTodos;

  return (
    <div>
      {/* COMPOSITION: Menggunakan TodoInput component */}
      <TodoInput onAddTodo={addTodo} />

      {/*
        CONDITIONAL RENDERING
        Tampilkan empty state jika tidak ada todos
      */}
      {todos.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">📝</div>
          <p>Belum ada todo. Mulai tambahkan todo pertama Anda!</p>
        </div>
      ) : (
        <>
          {/*
            LIST RENDERING dengan .map()

            PENTING: Setiap item dalam list harus punya unique "key" prop
            Key membantu React identify mana item yang berubah/ditambah/dihapus

            ❌ SALAH: Menggunakan index sebagai key (jika list bisa berubah order)
            ✅ BENAR: Menggunakan unique ID
          */}
          {todos.map((todo) => (
            <TodoItem
              key={todo.id}
              todo={todo}
              onToggle={toggleTodo}
              onDelete={deleteTodo}
            />
          ))}

          {/* Statistics */}
          <div className="stats">
            <div className="stat-card">
              <span className="stat-number">{totalTodos}</span>
              <span className="stat-label">Total</span>
            </div>
            <div className="stat-card">
              <span className="stat-number">{activeTodos}</span>
              <span className="stat-label">Active</span>
            </div>
            <div className="stat-card">
              <span className="stat-number">{completedTodos}</span>
              <span className="stat-label">Completed</span>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export default TodoList;
