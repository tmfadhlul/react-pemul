import React, { useState } from 'react';

/**
 * ========================================
 * TodoInput Component
 * ========================================
 *
 * Demonstrasi:
 * - Controlled Component (input controlled by React state)
 * - Form handling
 * - Props callback untuk komunikasi ke parent
 */

function TodoInput({ onAddTodo }) {
  /**
   * CONTROLLED COMPONENT
   *
   * Input yang value-nya dikontrol oleh React state
   * Setiap perubahan input → update state → re-render dengan value baru
   *
   * Uncontrolled vs Controlled:
   * - Uncontrolled: DOM yang pegang nilai input (seperti vanilla JS)
   * - Controlled: React state yang pegang nilai input (recommended)
   */
  const [inputValue, setInputValue] = useState('');

  /**
   * Handle form submission
   */
  const handleSubmit = (e) => {
    // Prevent default form submission (yang akan reload page)
    e.preventDefault();

    // Call callback function dari props
    onAddTodo(inputValue);

    // Clear input setelah submit
    setInputValue('');
  };

  return (
    <form onSubmit={handleSubmit} className="input-group">
      {/*
        CONTROLLED INPUT:
        - value dikontrol oleh state
        - onChange update state
        - Input akan selalu sync dengan state
      */}
      <input
        type="text"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        placeholder="Tambahkan todo baru..."
        className="input"
      />

      <button type="submit" className="btn btn-primary">
        Tambah
      </button>
    </form>
  );
}

export default TodoInput;
