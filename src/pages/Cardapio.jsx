import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Card } from '../components/Card'
import { useCardapio } from '../hooks/useCardapio'
import "./Cardapio.css"

export function Cardapio() {
    const { itens, carregando, erro } = useCardapio()
    const [categoria, setCategoria] = useState('Todos')
    const [param] = useSearchParams()

    const termoBusca = (param.get('busca') ?? '').toLowerCase()

    const categorias = ['Todos', ...new Set(itens.map((i) => i.categoria))]
    const filtrados = itens.filter(
        (i) =>(categoria === 'Todos' || i.categoria === categoria) &&
            i.nome.toLowerCase().includes(termoBusca)
    )

    if (carregando) return <p>Carregando...</p>
    if (erro) return <p>{erro}</p>
    
    return (
  
        <section className="cardapio">
           <h1 className="cardapio-titulo">Cardápio Artesanal</h1>

            <div className="cardapio-abas">
                    {categorias.map((tipo) => (
                        <button
                            key={tipo}
                            type="button"
                            aria-pressed={tipo === categoria}
                            className={tipo === categoria ? 'aba aba-ativa' : 'aba'}
                            onClick={() => setCategoria(tipo)}>
                            {tipo}
                        </button>
                    ))}
                </div>
    

            {filtrados.length === 0 && (
                <p className="cardapio-vazio">Nenhum prato encontrado.</p>
            )}

            <div className="cardapio-grid">
                {filtrados.map((prato) => (<Card key={prato.id} prato={prato} />))}
             </div>
        </section>                

    );
}


