import React from 'react';
import Counter from './components/Counter';
import CounterClass from './components/CounterClass';
import TodoList from './components/TodoList';
import UserCard from './components/UserCard';

/**
 * ========================================
 * APP COMPONENT - ROOT COMPONENT
 * ========================================
 *
 * Ini adalah root component yang mengorganisir semua component lainnya
 * Demonstrasi COMPOSITION di level tertinggi
 */

function App() {
  /**
   * Data untuk UserCard demo
   * Dalam aplikasi nyata, ini bisa datang dari API
   */
  const users = [
    {
      id: 1,
      name: 'Dicoding',
      role: 'Platform Belajar Coding',
      image: 'https://avatars.githubusercontent.com/u/22091590?s=200&v=4',
    },
    {
      id: 2,
      name: 'React',
      role: 'JavaScript Library',
      image: 'https://cdn4.iconfinder.com/data/icons/logos-3/600/React.js_logo-512.png',
    },
    {
      id: 3,
      name: 'JavaScript',
      role: 'Programming Language',
      image: 'https://cdn-icons-png.flaticon.com/512/5968/5968292.png',
    },
  ];

  return (
    <div className="app-container">
      {/* HEADER */}
      <header className="header">
        <h1>🎓 Aplikasi React Pertama</h1>
        <p>Pembelajaran Interaktif Konsep-Konsep Dasar React</p>
        <div>
          <span className="concept-badge">Composition</span>
          <span className="concept-badge">Declarative</span>
          <span className="concept-badge">Unidirectional Data Flow</span>
          <span className="concept-badge">JavaScript</span>
        </div>
      </header>

      {/* SECTION 1: PROPS & COMPOSITION */}
      <section className="section">
        <h2 className="section-title">
          📦 1. Props & Component Composition
        </h2>
        <div className="section-description">
          <strong>Konsep:</strong> Props memungkinkan kita menggunakan satu
          component dengan data yang berbeda. Composition adalah menggabungkan
          banyak component untuk membuat UI yang kompleks.
          <br />
          <br />
          Di bawah ini adalah 3 <code>UserCard</code> component yang sama,
          tetapi dengan props yang berbeda.
        </div>

        <div className="demo-grid">
          {/*
            LIST RENDERING dengan .map()
            Mengubah array data menjadi array React Elements
          */}
          {users.map((user) => (
            <UserCard
              key={user.id}
              name={user.name}
              role={user.role}
              image={user.image}
            />
          ))}
        </div>

        <div className="highlight">
          💡 <strong>Key Takeaway:</strong> Dengan props, satu component bisa
          di-reuse berkali-kali dengan data yang berbeda. Ini membuat kode
          lebih DRY (Don't Repeat Yourself).
        </div>
      </section>

      {/* SECTION 2: STATE & HOOKS */}
      <section className="section">
        <h2 className="section-title">
          🔄 2. Component State dengan useState Hook
        </h2>
        <div className="section-description">
          <strong>Konsep:</strong> State adalah data yang bila berubah akan
          membuat component re-render. useState adalah React Hook untuk
          mengelola state di Functional Component.
          <br />
          <br />
          Coba klik tombol-tombol di bawah dan lihat bagaimana UI berubah
          secara otomatis (Declarative!).
        </div>

        <Counter />

        <div className="highlight">
          💡 <strong>Key Takeaway:</strong> Dengan state, UI bisa merefleksikan
          perubahan data secara otomatis. Kita tidak perlu manual manipulasi
          DOM seperti <code>document.getElementById()</code>.
        </div>
      </section>

      {/* SECTION 3: TODO LIST - COMPREHENSIVE EXAMPLE */}
      <section className="section">
        <h2 className="section-title">
          ✅ 3. Todo List - Semua Konsep Digabung
        </h2>
        <div className="section-description">
          <strong>Konsep:</strong> Todo List ini menggabungkan semua konsep:
          <ul style={{ marginLeft: '20px', marginTop: '10px' }}>
            <li>
              <strong>Composition:</strong> TodoList → TodoInput + TodoItem
            </li>
            <li>
              <strong>State:</strong> Array of todos, input value
            </li>
            <li>
              <strong>Props:</strong> Data dan callbacks dikirim ke child
              components
            </li>
            <li>
              <strong>Unidirectional Data Flow:</strong> Parent manage state,
              child trigger events
            </li>
            <li>
              <strong>List Rendering:</strong> map() array to components
            </li>
            <li>
              <strong>Conditional Rendering:</strong> Empty state, completed
              styling
            </li>
            <li>
              <strong>Event Handling:</strong> onClick, onChange, onSubmit
            </li>
          </ul>
        </div>

        <TodoList />
      </section>

      {/* SECTION 4: CLASS VS FUNCTIONAL COMPONENT */}
      <section className="section">
        <h2 className="section-title">
          🆚 4. Class Component vs Functional Component
        </h2>
        <div className="section-description">
          <strong>Konsep:</strong> Sebelum React Hooks, hanya Class Component
          yang bisa punya state. Sekarang, Functional Component + Hooks adalah
          pattern yang direkomendasikan.
          <br />
          <br />
          Berikut perbandingan Counter yang sama, dibuat dengan 2 cara berbeda.
        </div>

        <div className="comparison-grid">
          <div>
            <h3 style={{ marginBottom: '15px', color: 'var(--primary-color)' }}>
              Functional Component + Hooks ✅
            </h3>
            <Counter />
          </div>

          <div>
            <h3 style={{ marginBottom: '15px', color: 'var(--primary-color)' }}>
              Class Component
            </h3>
            <CounterClass />
          </div>
        </div>

        <div className="highlight">
          💡 <strong>Key Takeaway:</strong> Kedua cara bisa menghasilkan hasil
          yang sama. Functional Component + Hooks lebih modern, concise, dan
          mudah di-reuse logic-nya (custom hooks). Class Component masih
          digunakan di legacy codebase.
        </div>
      </section>

      {/* SECTION 5: DECLARATIVE VS IMPERATIVE */}
      <section className="section">
        <h2 className="section-title">
          🎨 5. Declarative vs Imperative Code
        </h2>
        <div className="section-description">
          <strong>Konsep:</strong> React menggunakan paradigma Declarative.
        </div>

        <div className="comparison-grid">
          <div>
            <h3
              style={{
                marginBottom: '10px',
                color: 'var(--danger-color)',
              }}
            >
              ❌ Imperative (Vanilla JS)
            </h3>
            <div className="code-block">
              {`// Kita harus tahu HOW (bagaimana)
const app = document.getElementById('app');
const header = document.createElement('h1');
const text = 'Hello, React!';
const headerContent =
  document.createTextNode(text);
header.appendChild(headerContent);
app.appendChild(header);

// Panjang, verbose, sulit dibaca`}
            </div>
          </div>

          <div>
            <h3
              style={{
                marginBottom: '10px',
                color: 'var(--success-color)',
              }}
            >
              ✅ Declarative (React)
            </h3>
            <div className="code-block">
              {`// Kita hanya perlu tahu WHAT (apa)
function App() {
  return <h1>Hello, React!</h1>;
}

// Singkat, jelas, mudah dibaca
// React yang handle bagaimana
// me-render ke DOM`}
            </div>
          </div>
        </div>

        <div className="highlight">
          💡 <strong>Key Takeaway:</strong> Dengan pendekatan Declarative, kita
          fokus pada "apa yang ingin ditampilkan" bukan "bagaimana cara
          menampilkannya". Kode jadi lebih mudah dibaca dan di-maintain.
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ textAlign: 'center', padding: '30px', color: 'var(--text-secondary)' }}>
        <p>
          📚 Dibuat sebagai materi pembelajaran berdasarkan{' '}
          <strong>"Membuat Aplikasi React Pertama"</strong> - Dicoding
        </p>
        <p style={{ marginTop: '10px' }}>
          🚀 Terus belajar dan praktik untuk menguasai React!
        </p>
      </footer>
    </div>
  );
}

export default App;
