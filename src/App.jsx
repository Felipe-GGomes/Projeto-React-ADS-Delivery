import './App.css'
import { Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout/Layout'
import { Home } from './pages/Home'
import { CartPage } from './pages/CartPage';
import { ResumoPage } from './pages/ResumoPage';
import { LoginPage } from './pages/LoginPage';

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/carrinho" element={<CartPage />} />
        <Route path="/resumo" element={<ResumoPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="*" element={<main style={{ padding: 48 }}><h1>Página não encontrada</h1></main>} />
      </Route>
    </Routes>
  )
}

export default App