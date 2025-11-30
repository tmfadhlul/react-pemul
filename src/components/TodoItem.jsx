import React from 'react';

/**
 * ========================================
 * TodoItem Component
 * ========================================
 *
 * Component untuk menampilkan satu todo item
 * Demonstrasi:
 * - Menerima props dari parent (TodoList)
 * - Event handling dengan callback props
 * - Conditional styling
 */

/**
 * @param {Object} props
 * @param {Object} props.todo - Todo object
 * @param {Function} props.onToggle - Callback untuk toggle completed
 * @param {Function} props.onDelete - Callback untuk delete todo
 */
function TodoItem({ todo, onToggle, onDelete }) {
  /**
   * UNIDIRECTIONAL DATA FLOW:
   *
   * 1. Parent (TodoList) kirim data via props → Child (TodoItem)
   * 2. Child trigger event → Call callback function dari props
   * 3. Callback function update state di Parent
   * 4. Parent re-render → Props baru dikirim ke Child
   * 5. Child re-render dengan data terbaru
   *
   * Data HANYA mengalir dari Parent → Child
   * Child TIDAK bisa langsung ubah data Parent
   */

  return (
    <div className={`todo-item ${todo.completed ? 'completed' : ''}`}>
      {/* Checkbox untuk toggle completed */}
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => onToggle(todo.id)}
        className="todo-checkbox"
      />

      {/* Todo text */}
      <span className="todo-text">{todo.text}</span>

      {/* Delete button */}
      <button
        onClick={() => onDelete(todo.id)}
        className="btn btn-danger todo-delete"
      >
        Delete
      </button>
    </div>
  );
}

export default TodoItem;
