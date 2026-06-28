// App.jsx
import { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Menu from './components/Menu';
import Story from './components/Story';
import OrderForm from './components/OrderForm';
import Footer from './components/Footer';

export default function App() {
  const [cartCount, setCartCount] = useState(0);

  function handleAddToOrder(flavor) {
    setCartCount((c) => c + 1);
    console.log(`${flavor.name} added to order.`);
  }

  return (
    <>
      <Header cartCount={cartCount} />
      <main>
        <Hero />
        <Menu onAddToOrder={handleAddToOrder} />
        <Story />
        <OrderForm />
      </main>
      <Footer />
    </>
  );
}
