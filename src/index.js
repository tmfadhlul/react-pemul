/**
 * ========================================
 * INDEX.JS - ENTRY POINT APLIKASI REACT
 * ========================================
 *
 * File ini adalah entry point dari aplikasi React
 * Di sini kita:
 * 1. Import React dan ReactDOM
 * 2. Import root component (App)
 * 3. Render App ke DOM
 */

import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';

/**
 * REACT 18 RENDERING API
 *
 * React 18 memperkenalkan createRoot API yang baru
 * Menggantikan ReactDOM.render() yang lama
 *
 * Manfaat:
 * - Concurrent rendering (rendering bisa di-interrupt)
 * - Automatic batching (multiple state updates di-batch)
 * - Transitions untuk distinguish urgent vs non-urgent updates
 * - Suspense for data fetching
 */

/**
 * 1. Get DOM element dengan id="root"
 * Ini adalah target container untuk React app kita
 */
const rootElement = document.getElementById('root');

/**
 * 2. Create React root
 * createRoot membuat "root" untuk concurrent rendering
 */
const root = ReactDOM.createRoot(rootElement);

/**
 * 3. Render App component ke root
 *
 * React.StrictMode:
 * - Development-only tool untuk highlight potential problems
 * - Activate additional checks dan warnings
 * - Tidak affect production build
 * - Helps with:
 *   - Identifying unsafe lifecycles
 *   - Warning about legacy string ref API
 *   - Detecting unexpected side effects
 *   - Detecting legacy context API
 */
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

/**
 * CARA LAMA (React < 18):
 *
 * import ReactDOM from 'react-dom';
 *
 * ReactDOM.render(
 *   <React.StrictMode>
 *     <App />
 *   </React.StrictMode>,
 *   document.getElementById('root')
 * );
 *
 * Masih bisa digunakan, tapi createRoot adalah cara yang direkomendasikan
 * untuk React 18 dan seterusnya.
 */

/**
 * WHAT HAPPENS NEXT?
 *
 * 1. React create Virtual DOM dari <App /> component
 * 2. React compare Virtual DOM dengan real DOM
 * 3. React update real DOM hanya di bagian yang berubah (efficient!)
 * 4. Browser re-paint yang diperlukan
 *
 * Process ini disebut "Reconciliation"
 */

/**
 * DEBUGGING TIPS:
 *
 * 1. React Developer Tools (Browser Extension)
 *    - Inspect component tree
 *    - View props dan state
 *    - Profile performance
 *
 * 2. Console.log di component
 *    - console.log akan tampil setiap component render
 *    - Useful untuk debug re-render issues
 *
 * 3. React.StrictMode warnings
 *    - Pay attention to console warnings
 *    - They help identify potential issues
 */
