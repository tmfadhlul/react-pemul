import React from 'react';

/**
 * ========================================
 * KONSEP: CLASS COMPONENT vs FUNCTIONAL COMPONENT
 * ========================================
 *
 * SEJARAH:
 * - Sebelum React 16.8: Class Component adalah satu-satunya cara untuk membuat stateful component
 * - React 16.8: Hooks diperkenalkan → Functional Component bisa punya state
 * - Sekarang: Functional Component + Hooks adalah pattern yang direkomendasikan
 *
 * MENGAPA MASIH PERLU TAHU CLASS COMPONENT?
 * 1. Legacy codebase masih banyak menggunakan Class Component
 * 2. Understanding fundamental React concepts
 * 3. Interview preparation
 * 4. Library/framework tertentu mungkin masih require Class Component
 *
 * PERBEDAAN UTAMA:
 *
 * Class Component:
 * - Menggunakan class syntax
 * - State di-manage melalui this.state dan this.setState()
 * - Lifecycle methods (componentDidMount, componentDidUpdate, dll)
 * - Must extend React.Component
 * - Must have render() method
 *
 * Functional Component + Hooks:
 * - Menggunakan function syntax
 * - State di-manage dengan useState Hook
 * - useEffect untuk lifecycle behavior
 * - Lebih concise dan easier to read
 * - Easier to test dan reuse logic (custom hooks)
 */

/**
 * Counter sebagai Class Component
 * Bandingkan dengan Counter.jsx (Functional Component)
 */
class CounterClass extends React.Component {
  /**
   * CONSTRUCTOR
   * - Dipanggil ketika component pertama kali dibuat
   * - Tempat untuk initialize state
   * - super(props) HARUS dipanggil untuk access this.props
   */
  constructor(props) {
    super(props);

    /**
     * INISIALISASI STATE
     * Semua state disimpan dalam satu object
     */
    this.state = {
      count: 0,
    };

    /**
     * BINDING THIS
     * Arrow function tidak perlu binding, tapi function biasa perlu
     * Ada beberapa cara untuk handle this binding:
     *
     * Cara 1: Bind di constructor (ini contohnya)
     * Cara 2: Arrow function di class property
     * Cara 3: Arrow function di render (tidak direkomendasikan - performance)
     */
    // this.onIncrease = this.onIncrease.bind(this);
    // this.onDecrease = this.onDecrease.bind(this);
  }

  /**
   * EVENT HANDLERS menggunakan ARROW FUNCTION
   * Arrow function otomatis bind this ke class instance
   */
  onIncrease = () => {
    /**
     * setState() - Method untuk update state
     *
     * PENTING:
     * - JANGAN mutate state langsung: this.state.count++ ❌
     * - SELALU gunakan this.setState() ✅
     *
     * setState bisa menerima:
     * 1. Object: this.setState({ count: newValue })
     * 2. Function: this.setState((prevState) => ({ count: prevState.count + 1 }))
     */

    // Cara 1: Menggunakan object (tidak aman jika state update async)
    // this.setState({ count: this.state.count + 1 });

    // Cara 2: Menggunakan function (RECOMMENDED - lebih aman)
    this.setState((prevState) => {
      return { count: prevState.count + 1 };
    });
  };

  onDecrease = () => {
    this.setState((prevState) => ({
      count: prevState.count - 1,
    }));
  };

  onReset = () => {
    this.setState({ count: 0 });
  };

  /**
   * LIFECYCLE METHOD
   * Method yang dipanggil di berbagai tahap component lifecycle
   */

  /**
   * componentDidMount()
   * Dipanggil setelah component pertama kali di-render ke DOM
   * Cocok untuk: API calls, subscriptions, timers
   *
   * Equivalent dengan useEffect(() => {}, []) di Functional Component
   */
  componentDidMount() {
    console.log('CounterClass: Component did mount');
  }

  /**
   * componentDidUpdate(prevProps, prevState)
   * Dipanggil setelah component di-update (re-render)
   * Cocok untuk: Side effects based on state/props changes
   *
   * Equivalent dengan useEffect(() => {}, [dependencies]) di Functional Component
   */
  componentDidUpdate(prevProps, prevState) {
    if (prevState.count !== this.state.count) {
      console.log(`CounterClass: Count changed from ${prevState.count} to ${this.state.count}`);
    }
  }

  /**
   * componentWillUnmount()
   * Dipanggil sebelum component dihapus dari DOM
   * Cocok untuk: Cleanup (clear timers, cancel subscriptions, dll)
   *
   * Equivalent dengan return function di useEffect di Functional Component
   */
  componentWillUnmount() {
    console.log('CounterClass: Component will unmount');
  }

  /**
   * render() - REQUIRED METHOD
   * Method yang HARUS ada di Class Component
   * Return React Element yang akan di-render
   */
  render() {
    /**
     * ACCESSING STATE: this.state
     * ACCESSING PROPS: this.props
     */
    const { count } = this.state;

    return (
      <div>
        <div className="counter-display">{count}</div>

        <div className="counter-buttons">
          <button
            className="btn btn-danger"
            onClick={this.onDecrease}
            disabled={count <= 0}
          >
            - Decrease
          </button>

          <button className="btn btn-primary" onClick={this.onReset}>
            Reset
          </button>

          <button className="btn btn-success" onClick={this.onIncrease}>
            + Increase
          </button>
        </div>

        <div className="highlight" style={{ marginTop: '20px' }}>
          <p>
            <strong>Class Component Pattern:</strong> Menggunakan{' '}
            <code>this.state</code> dan <code>this.setState()</code>
          </p>
        </div>
      </div>
    );
  }
}

export default CounterClass;

/**
 * COMPARISON CHEAT SHEET:
 *
 * ┌─────────────────────────┬────────────────────────┬──────────────────────────┐
 * │ Feature                 │ Class Component        │ Functional Component     │
 * ├─────────────────────────┼────────────────────────┼──────────────────────────┤
 * │ State                   │ this.state             │ useState()               │
 * │ Update State            │ this.setState()        │ setState function        │
 * │ Lifecycle (mount)       │ componentDidMount()    │ useEffect(() => {}, [])  │
 * │ Lifecycle (update)      │ componentDidUpdate()   │ useEffect(() => {})      │
 * │ Lifecycle (unmount)     │ componentWillUnmount() │ useEffect return cleanup │
 * │ Props access            │ this.props             │ props parameter          │
 * │ Syntax                  │ ES6 Class              │ Function                 │
 * │ Line of code            │ More verbose           │ More concise             │
 * │ Learning curve          │ Higher                 │ Lower                    │
 * │ Reusability             │ HOC, Render Props      │ Custom Hooks (easier)    │
 * │ Performance             │ Similar                │ Similar                  │
 * │ Current recommendation  │ Legacy                 │ Preferred ✅             │
 * └─────────────────────────┴────────────────────────┴──────────────────────────┘
 */
