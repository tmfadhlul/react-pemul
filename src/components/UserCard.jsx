import React from 'react';

/**
 * ========================================
 * KONSEP: REACT PROPS (Properties)
 * ========================================
 *
 * Props memungkinkan kita untuk menggunakan satu komponen
 * dengan varian data yang berbeda setiap penggunaannya.
 *
 * Analogi: Props seperti parameter function dalam JavaScript
 *
 * UNIDIRECTIONAL DATA FLOW:
 * Data mengalir dari Parent → Child melalui props
 * Child component tidak bisa mengubah props (read-only)
 */

/**
 * UserCard Component
 * Demonstrasi penggunaan Props untuk membuat component yang reusable
 *
 * @param {Object} props - Properties yang diterima dari parent component
 * @param {string} props.image - URL gambar user
 * @param {string} props.name - Nama user
 * @param {string} props.role - Peran/posisi user
 */
function UserCard(props) {
  // DESTRUCTURING: Cara modern untuk extract properties dari object
  const { image, name, role } = props;

  /**
   * JSX: HTML-like syntax in JavaScript
   * Perhatikan:
   * 1. className (bukan class)
   * 2. Curly braces {} untuk JavaScript expression
   * 3. Self-closing tags seperti <img />
   */
  return (
    <div className="user-card">
      {/* Menggunakan props untuk dynamic content */}
      <img
        src={image}
        alt={name}
        className="user-avatar"
      />
      <h3 className="user-name">{name}</h3>
      <p className="user-role">{role}</p>
    </div>
  );
}

/**
 * ALTERNATIVE SYNTAX: Destructuring langsung di parameter
 * Ini adalah pattern yang lebih modern dan umum digunakan
 */
// function UserCard({ image, name, role }) {
//   return (
//     <div className="user-card">
//       <img src={image} alt={name} className="user-avatar" />
//       <h3 className="user-name">{name}</h3>
//       <p className="user-role">{role}</p>
//     </div>
//   );
// }

export default UserCard;
