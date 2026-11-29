import './App.css'
import { Layout } from './components/Layout/Layout'
import { Home } from './pages/Home'
import { ItemPage } from './pages/ItemPage'
import { Routes, Route } from 'react-router-dom';
import { CartPage } from './pages/CartPage';
import { ResumoPage } from './pages/ResumoPage';
import { Cardapio } from './pages/Cardapio';
import { AcompanhamentoPage } from './pages/AcompanhamentoPage';

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/cardapio" element={<Cardapio />} />
        <Route path="/item/:id" element={<ItemPage />} />
        <Route path="/carrinho" element={<CartPage />} />
        <Route path="/resumo/:id" element={<ResumoPage />} />
        <Route path="/pedido/:id/acompanhar" element={<AcompanhamentoPage />} />
        <Route path="/acompanhar" element={<AcompanhamentoPage />} />
      </Route>
    </Routes>
  )
}

export default App