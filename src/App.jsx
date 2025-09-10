import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { CartProvider, CartIcon, CartModal } from './lib';
import DemoApp from './demo/DemoApp';
function App() {
  const [count, setCount] = useState(0)

  return (
    <CartProvider>
      <DemoApp />
    </CartProvider>
  )
}

export default App
