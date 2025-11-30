# 📘 Konsep-Konsep Dasar React

> Ringkasan konsep dari "Membuat Aplikasi React Pertama" - Dicoding

## 🎯 Tujuan Pembelajaran

1. ✅ Mengidentifikasi konsep-konsep dasar yang ada di React
2. ✅ Menjelaskan cara membentuk UI dengan React
3. ✅ Menjelaskan pengelolaan component state dengan React Hooks dan Class Component

---

## 1. Apa Itu React?

> "A JavaScript library for building user interfaces"

### Mengapa Perlu Library untuk UI?

Tanpa library seperti React, membuat aplikasi web interaktif dengan vanilla JavaScript:

| Masalah | Dampak |
|---------|--------|
| **Imperatif** | Harus tahu detail bagaimana manipulasi DOM |
| **Tidak ada panduan** | Setiap developer punya cara sendiri |
| **Sulit dipahami** | Kode jadi panjang dan kompleks |

### Mengapa React?

- ⭐ **Popular** - Library paling banyak digunakan
- ♾️ **Sustain** - Didukung Meta, berkembang terus
- 💼 **Peluang Karier** - Banyak lowongan kerja
- 👥 **Komunitas Besar** - Mudah cari bantuan

---

## 2. Konsep Dasar React

### 🔄 Diagram Konsep React

```
                    Declarative Code
                            ↑
                            |
    Composition ← ────── [REACT] ────── → Unidirectional
                            |              Data Flow
                            |
                            ↓
                       JavaScript
```

### A. Composition (Komposisi)

**Definisi Umum:**
Proses menggabungkan banyak fungsi untuk menciptakan data yang lebih kompleks.

**Di React:**
Proses menggabungkan banyak **komponen** untuk menciptakan **UI** yang lebih kompleks.

#### Contoh Sederhana:

```javascript
// Fungsi kecil
function getProfilePicture(userId) {
  return `https://avatars.github.com/u/${userId}`;
}

function getProfileLink(username) {
  return `https://github.com/${username}`;
}

// Komposisi: Menggabungkan fungsi-fungsi kecil
function getGithubInfo(username, userId) {
  return {
    profilePicture: getProfilePicture(userId),
    profileLink: getProfileLink(username),
  };
}
```

#### Contoh di React:

```jsx
// Component kecil
function ProfilePicture({ userId }) {
  return <img src={`https://avatars.github.com/u/${userId}`} />;
}

function ProfileLink({ username }) {
  return <a href={`https://github.com/${username}`} />;
}

// Komposisi: Menggabungkan components
function GithubInfo({ username, userId }) {
  return (
    <div className="github-info">
      <ProfilePicture userId={userId} />
      <ProfileLink username={username} />
    </div>
  );
}
```

**Manfaat Composition:**
- ✅ **Reusable** - Component bisa dipakai berulang kali
- ✅ **Maintainable** - Mudah di-maintain
- ✅ **Testable** - Mudah di-test
- ✅ **Clear Responsibility** - Setiap component punya tugas jelas

---

### B. Declarative Code (Kode Deklaratif)

#### ❌ Imperative (DOM Manipulation)

Kita harus tahu **HOW** (bagaimana):

```javascript
// Banyak langkah manual
const app = document.getElementById('app');
const header = document.createElement('h1');
const text = 'Develop. Preview. Ship.';
const headerContent = document.createTextNode(text);
header.appendChild(headerContent);
app.appendChild(header);
```

#### ✅ Declarative (React)

Kita cukup tahu **WHAT** (apa):

```jsx
// Langsung deklarasikan apa yang diinginkan
function App() {
  return <h1>Develop. Preview. Ship.</h1>;
}
```

**Manfaat Declarative:**
- 📖 **Lebih mudah dibaca** - Code lebih jelas maksudnya
- 🎯 **Fokus pada hasil** - Bukan detail implementasi
- 🔧 **Lebih mudah di-maintain** - Perubahan lebih simple

---

### C. Unidirectional Data Flow (Aliran Data Satu Arah)

#### Two-Way Data Flow (Angular)

```
     ┌────────┐
     │ Model  │ ←──┐
     └────────┘    │
         ↓         │
     ┌────────┐    │
     │  View  │ ───┘
     └────────┘
```

Perubahan di View → Update Model
Perubahan di Model → Update View

#### Unidirectional Data Flow (React)

```
  Parent Component
         │
         │ (1) Data dikirim via Props
         ↓
  Child Component
         │
         │ (2) Child trigger event
         ↓
  Callback Function
         │
         │ (3) Parent update state
         ↓
  Parent Re-render
         │
         │ (4) Props baru dikirim
         ↓
  Child Re-render
```

**Manfaat Unidirectional:**
- 🔍 **Predictable** - Data flow jelas, mudah di-trace
- 🐛 **Easier to Debug** - Tau persis dari mana data berubah
- 📊 **Better State Management** - Kontrol penuh atas data

---

### D. React Hanyalah JavaScript

**Tidak ada syntax khusus**, hanya JavaScript:

#### List Rendering

**React:**
```jsx
<ul>
  {contacts.map((contact) => (
    <li>{contact}</li>
  ))}
</ul>
```

**Angular:**
```html
<ul>
  <li *ngFor="let contact of contacts">
    {{contact}}
  </li>
</ul>
```

**Vue:**
```html
<ul>
  <li v-for="contact in contacts">
    {{contact}}
  </li>
</ul>
```

#### Conditional Rendering

**React:**
```jsx
function SayHello({ lang }) {
  if (lang === 'en') {
    return <p>Hello, World!</p>;
  }
  return <p>Halo, Dunia!</p>;
}
```

**Angular:**
```html
<div>
  <p *ngIf="lang === 'en'">Hello, World!</p>
  <p *ngIf="lang === 'id'">Halo, Dunia!</p>
</div>
```

---

## 3. Building Blocks React

### React Element

**Definisi:**
Bagian terkecil yang membangun UI. JavaScript object yang merepresentasikan DOM Node.

```javascript
// Membuat React Element
const element = React.createElement(
  'p',                           // type
  { className: 'p-blue' },       // props
  'Content of paragraph.'        // children
);

// Hasilnya: JavaScript Object
{
  type: 'p',
  props: {
    className: 'p-blue',
    children: 'Content of paragraph.',
  },
}
```

**React Element → DOM:**
```
React Element (JS Object)
        ↓
   react-dom
        ↓
     DOM Node
```

---

### JSX (JavaScript XML)

**Tanpa JSX** (verbose):
```javascript
const heading = React.createElement('h1', null, 'React');
const strong = React.createElement('strong', null, 'best tool');
const paragraph = React.createElement('p', null, [
  'The ',
  strong,
  ' for building UI'
]);
const divContainer = React.createElement(
  'div',
  { className: 'container' },
  [heading, paragraph]
);
```

**Dengan JSX** (clean):
```jsx
const divContainer = (
  <div className="container">
    <h1>React</h1>
    <p>The <strong>best tool</strong> for building UI</p>
  </div>
);
```

**Aturan JSX:**
- `className` bukan `class`
- `{}` untuk JavaScript expression
- Self-closing tags: `<img />`, `<br />`
- Must have one root element

---

### React Component

**Definisi:**
Fungsi yang mengembalikan React Element dan dipanggil dengan cara khusus.

```jsx
// Membuat Component
function User() {
  return (
    <div>
      <img src="/dicoding.png" alt="dicoding" />
      <h1>Dicoding</h1>
    </div>
  );
}

// Menggunakan Component
<User />  // Seperti HTML tag
```

**Manfaat Component:**
- 📦 **Reusable** - Pakai berulang kali
- 🎯 **Modular** - Pisahkan concerns
- 🧪 **Testable** - Easy to test

---

### Props (Properties)

**Definisi:**
Input ke component berupa object, memungkinkan satu component digunakan dengan data berbeda.

```jsx
function User(props) {
  const { image, name } = props;
  return (
    <div>
      <img src={image} alt={name} />
      <h1>{name}</h1>
    </div>
  );
}

// Gunakan dengan props berbeda
<User name="Dicoding" image="./dicoding.jpg" />
<User name="Facebook" image="./facebook.jpg" />
```

**Karakteristik Props:**
- ✅ Read-only (tidak bisa diubah oleh child)
- ✅ Flow dari parent ke child
- ✅ Bisa berisi any value (string, number, object, function)

---

## 4. Component State

**Definisi:**
Data di dalam component yang bila nilainya berubah, component akan me-render ulang.

### State dengan useState Hook

```jsx
function Counter() {
  // Declare state
  const [count, setCount] = useState(0);

  // Event handler
  const onIncrease = () => {
    setCount(prevCount => prevCount + 1);
  };

  // Render UI based on state
  return (
    <div>
      <h1>{count}</h1>
      <button onClick={onIncrease}>Increase</button>
    </div>
  );
}
```

**Anatomy useState:**
```javascript
const [stateValue, setStateFunction] = useState(initialValue);
//     │           │                              │
//     │           │                              └─ Nilai awal
//     │           └─ Function untuk update state
//     └─ Nilai state saat ini
```

**Kapan Menggunakan State:**
- ❓ Data yang berubah karena interaksi user?
- ❓ Perubahan data harus trigger UI update?
- ✅ Jika ya → Gunakan State!

---

### State dengan Class Component

```jsx
class Counter extends React.Component {
  constructor(props) {
    super(props);
    // Inisialisasi state
    this.state = { count: 0 };
  }

  onIncrease = () => {
    // Update state
    this.setState((prevState) => ({
      count: prevState.count + 1
    }));
  };

  render() {
    return (
      <div>
        <h1>{this.state.count}</h1>
        <button onClick={this.onIncrease}>
          Increase
        </button>
      </div>
    );
  }
}
```

---

## 5. Perbandingan: Functional vs Class Component

| Aspek | Functional + Hooks | Class Component |
|-------|-------------------|-----------------|
| **Syntax** | Function | ES6 Class |
| **State** | `useState()` | `this.state` |
| **Update State** | `setState function` | `this.setState()` |
| **Lifecycle** | `useEffect()` | `componentDidMount()`, etc |
| **Props Access** | Parameter | `this.props` |
| **Kode** | Lebih concise | Lebih verbose |
| **Learning Curve** | Lebih mudah | Lebih kompleks |
| **Reusability** | Custom Hooks | HOC, Render Props |
| **Recommended** | ✅ Yes | Legacy only |

---

## 🎓 Kesimpulan

### Konsep Utama React:

1. **Composition** → Build complex UI dari small components
2. **Declarative** → Deklarasikan WHAT, bukan HOW
3. **Unidirectional** → Data flow parent → child
4. **JavaScript** → No special syntax, just JavaScript

### Building Blocks:

1. **Element** → Smallest building block (JS Object)
2. **JSX** → HTML-like syntax untuk buat elements
3. **Component** → Function yang return elements
4. **Props** → Input to components (read-only)
5. **State** → Data yang bisa berubah (trigger re-render)

### Best Practices:

- ✅ Gunakan Functional Components + Hooks (modern)
- ✅ Keep components small dan focused
- ✅ Props flow one way (parent → child)
- ✅ State di level yang tepat (co-location)
- ✅ Immutable state updates

---

## 📚 Next Steps

Setelah menguasai basics, lanjut ke:

1. **useEffect** - Side effects & lifecycle
2. **Custom Hooks** - Reusable logic
3. **Context API** - Global state
4. **React Router** - Multi-page apps
5. **Advanced Patterns** - Compound components, render props, HOC

---

**Happy Learning! 🚀**
