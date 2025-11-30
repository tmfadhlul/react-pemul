import React, { useState } from 'react';

/**
 * ========================================
 * KONSEP: COMPONENT STATE dengan HOOKS
 * ========================================
 *
 * State adalah data di dalam component yang bila nilainya berubah,
 * component akan me-render ulang (re-render).
 *
 * useState adalah React Hook yang memungkinkan functional component
 * untuk memiliki state.
 *
 * Sebelum Hooks (React < 16.8):
 * - Hanya Class Component yang bisa punya state
 * - Functional Component = "Stateless Component"
 *
 * Setelah Hooks (React >= 16.8):
 * - Functional Component bisa punya state dengan useState
 * - Pattern yang lebih modern dan direkomendasikan
 */

/**
 * Counter Component
 * Demonstrasi penggunaan useState Hook untuk mengelola state
 */
function Counter() {
  /**
   * ANATOMY of useState:
   *
   * const [stateValue, setStateFunction] = useState(initialValue);
   *
   * - stateValue: nilai state saat ini
   * - setStateFunction: function untuk mengubah state
   * - initialValue: nilai awal state
   *
   * NAMING CONVENTION:
   * - State variable: descriptive name (count, isActive, user)
   * - Setter function: set + StateName (setCount, setIsActive, setUser)
   */
  const [count, setCount] = useState(0);

  /**
   * EVENT HANDLERS
   * Function yang dipanggil ketika terjadi interaksi user
   */

  // Cara 1: Mengubah state dengan nilai baru langsung
  const onIncrease = () => {
    setCount(count + 1);
  };

  // Cara 2: Mengubah state dengan function (RECOMMENDED)
  // Menggunakan prevState untuk memastikan nilai yang digunakan adalah yang terbaru
  const onDecrease = () => {
    setCount((prevCount) => prevCount - 1);
  };

  const onReset = () => {
    setCount(0);
  };

  const onIncreaseBy5 = () => {
    // Demonstrasi: Mengapa functional update penting
    // Jika kita panggil setCount beberapa kali berturut-turut:
    setCount((prev) => prev + 5);
  };

  /**
   * DECLARATIVE RENDERING
   *
   * Kita hanya perlu mendeklarasikan WHAT (apa) yang ingin ditampilkan
   * berdasarkan state, bukan HOW (bagaimana) cara mengupdate DOM.
   *
   * React akan otomatis:
   * 1. Detect perubahan state
   * 2. Re-render component
   * 3. Update DOM secara efisien (Virtual DOM)
   */
  return (
    <div>
      {/* Display current state */}
      <div className="counter-display">{count}</div>

      {/*
        EVENT HANDLING in React:
        - Menggunakan camelCase (onClick, onChange, onSubmit)
        - Menerima function reference (bukan function call)
        - Perhatikan: onClick={onIncrease} BUKAN onClick={onIncrease()}
      */}
      <div className="counter-buttons">
        <button
          className="btn btn-danger"
          onClick={onDecrease}
          disabled={count <= 0}
        >
          - Decrease
        </button>

        <button
          className="btn btn-primary"
          onClick={onReset}
        >
          Reset
        </button>

        <button
          className="btn btn-success"
          onClick={onIncrease}
        >
          + Increase
        </button>

        <button
          className="btn btn-primary"
          onClick={onIncreaseBy5}
        >
          +5
        </button>
      </div>

      {/* CONDITIONAL RENDERING: Menampilkan UI berdasarkan kondisi */}
      <div className="highlight" style={{ marginTop: '20px' }}>
        {count === 0 && <p>Counter is at zero! Start counting!</p>}
        {count > 0 && count < 10 && <p>Keep going! You're doing great!</p>}
        {count >= 10 && <p>Wow! You've reached {count}! 🎉</p>}
        {count < 0 && <p>Negative numbers? Interesting choice! 🤔</p>}
      </div>
    </div>
  );
}

export default Counter;
