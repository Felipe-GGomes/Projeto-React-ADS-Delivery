import './App.css'
import { Layout } from './components/Layout/Layout'
import { Home } from './pages/Home'
import { ItemPage } from './pages/ItemPage'
import { Routes, Route } from 'react-router-dom';


function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/item/:id" element={<ItemPage />} />
        <Route path="/" element={<Home />} />
      </Route>
    </Routes>
  )
}

export default App