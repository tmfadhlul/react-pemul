# ⚡ Quick Start Guide

## Langkah Cepat Memulai

### 1. Install Dependencies
```bash
npm install
```

### 2. Jalankan Aplikasi
```bash
npm start
```

Aplikasi akan otomatis terbuka di browser pada `http://localhost:3000`

## 📁 File-File Penting untuk Dipelajari

### Untuk Pemula - Mulai dari sini:

1. **`src/components/UserCard.jsx`**
   - ✅ Konsep: Props
   - ✅ Level: Beginner
   - ✅ Waktu: 10 menit

2. **`src/components/Counter.jsx`**
   - ✅ Konsep: useState, Event Handling
   - ✅ Level: Beginner
   - ✅ Waktu: 15 menit

3. **`src/components/TodoInput.jsx`**
   - ✅ Konsep: Controlled Components, Forms
   - ✅ Level: Intermediate
   - ✅ Waktu: 10 menit

4. **`src/components/TodoItem.jsx`**
   - ✅ Konsep: Props Callbacks
   - ✅ Level: Intermediate
   - ✅ Waktu: 10 menit

5. **`src/components/TodoList.jsx`**
   - ✅ Konsep: Composition, State Management
   - ✅ Level: Intermediate
   - ✅ Waktu: 20 menit

### Untuk yang Sudah Paham Basics:

6. **`src/components/CounterClass.jsx`**
   - ✅ Konsep: Class Component, Lifecycle
   - ✅ Level: Advanced
   - ✅ Waktu: 15 menit

7. **`src/App.jsx`**
   - ✅ Konsep: High-level Composition
   - ✅ Level: Advanced
   - ✅ Waktu: 15 menit

## 🎯 Konsep-Konsep React yang Akan Dipelajari

| Konsep | File | Deskripsi |
|--------|------|-----------|
| **Props** | `UserCard.jsx` | Cara passing data ke component |
| **State** | `Counter.jsx` | Data yang bisa berubah di component |
| **Hooks** | `Counter.jsx` | useState untuk state management |
| **Event Handling** | `Counter.jsx` | Cara handle user interactions |
| **Composition** | `TodoList.jsx` | Menggabungkan components |
| **List Rendering** | `TodoList.jsx` | Render array of data |
| **Controlled Components** | `TodoInput.jsx` | Form handling dengan React |
| **Callbacks** | `TodoItem.jsx` | Child-to-parent communication |
| **Class Components** | `CounterClass.jsx` | Legacy pattern (untuk referensi) |

## 💡 Tips Belajar

### 1. **Baca Komentar di Kode**
Setiap file punya **komentar edukatif lengkap** yang menjelaskan:
- Apa yang dilakukan kode
- Mengapa dilakukan dengan cara tertentu
- Best practices
- Common mistakes

### 2. **Eksperimen!**
Coba modify kode:
- Ubah props di UserCard
- Tambah tombol baru di Counter
- Tambah fitur di TodoList
- Break things dan perbaiki!

### 3. **Lihat di Browser**
- Buka React DevTools
- Inspect component tree
- Lihat props dan state real-time

### 4. **Ikuti Alur**
```
index.html → index.js → App.jsx → Individual Components
```

## 🔧 Troubleshooting

### Error: "Module not found"
```bash
npm install
```

### Port 3000 sudah digunakan?
```bash
# Linux/Mac
PORT=3001 npm start

# Windows (cmd)
set PORT=3001 && npm start

# Windows (PowerShell)
$env:PORT=3001; npm start
```

### Aplikasi tidak auto-reload?
- Cek apakah ada error di console
- Restart development server (Ctrl+C lalu npm start lagi)

## 📚 Setelah Selesai Belajar Proyek Ini

### Level Selanjutnya:
1. **React Router** - Multi-page applications
2. **useEffect Hook** - Side effects dan API calls
3. **Custom Hooks** - Reusable logic
4. **Context API** - Global state
5. **Next.js** - React framework untuk production

### Resources:
- [React Official Docs](https://react.dev)
- [Dicoding Learning Path](https://www.dicoding.com)

---

**Selamat Belajar! 🚀**

> Jika ada pertanyaan, baca dulu komentar di kode. Jawaban biasanya sudah ada di sana! 😊
