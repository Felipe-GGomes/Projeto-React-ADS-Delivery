import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useCardapio } from '../hooks/useCardapio'
import { useCart } from '../hooks/useCart'
import { formatarPreco } from '../utils/formatadores'
import { calcularPrecoUnitario } from '../utils/precos'
import { QuantidadeInput } from '../components/QuantidadeInput'
import { Link } from 'react-router-dom';

import './ItemPage.css'

export function ItemPage(){
    const { id } = useParams()
    const navigate = useNavigate()
    const { adicionar } = useCart()
    const { itens, carregando } = useCardapio()
    
    const [tamanho, setTamanho] = useState(null)
    const [adicionaisSelecionados, setAdicionaisSelecionados] = useState([])
    const [observacao, setObservacao] = useState('')
    const [quantidade, setQuantidade] = useState(1)


    const item = itens.find((i) => i.id === Number(id))

    if (carregando) return <p className="item-aviso">Carregando...</p>
    if (!item) return <p className="item-aviso">Prato não encontrado.</p>

    const tamanhoAtual = tamanho ?? item.tamanhos[0]


    const precoUnitario = calcularPrecoUnitario(item, tamanhoAtual, adicionaisSelecionados) 
    const precoTotal = precoUnitario * quantidade
    const temDesconto = (item.desconto ?? 0) > 0

    function alterarAdicional(adicional) {
        setAdicionaisSelecionados((listaAtual) => {
        const jaMarcado = listaAtual.some((a) => a.nome === adicional.nome)
           
            if(jaMarcado) {
                return listaAtual.filter((a) => a.nome !== adicional.nome)
            }

            return[...listaAtual, adicional]
        })
    }

    function handleAdicionar() {
        const nomesAdicionais = adicionaisSelecionados
        .map((a) => a.nome)
        .sort()
        .join(',')
        const linhaId = `${item.id}-${tamanhoAtual.nome}-${nomesAdicionais}-${observacao.trim()}`

        adicionar({
            linhaId,
            itemId: item.id,
            nome: item.nome,
            imagem: item.imagem,
            tamanho: tamanhoAtual.nome,
            adicionais: adicionaisSelecionados,
            observacao: observacao.trim(),
            precoUnitario,
            quantidade,
        })

        navigate('/carrinho')
    }


    return (
        <div className="item-page">
            <section
             className="item-imagem" style={{ backgroundImage: `url("${item.imagem}")` }}>
                <h1>{item.nome}</h1>
                    <div className="item-preco">
                    <span>Preço</span>

                    {temDesconto && <s>{formatarPreco(item.precoBase)}</s>}
                        <strong>{formatarPreco(precoUnitario)}</strong>
                    {temDesconto && <em>-{item.desconto}%</em>}
                </div>
            </section>

        <div className="item-container">
            <section className="item-body">
                <h2>Ingredientes</h2>
                <ul>
                    {item.ingredientes.map((ing) => <li key={ing}>{ing}</li>)}
                </ul>
                <p>{item.descricao}</p>
            </section>

            <section className="item-tamanho">
                <h2>
                    1.Escolha o Tamanho da Porção
                </h2>
                {item.tamanhos.map((t) =>
                    <label key={t.nome} className={`opcao ${t.nome === tamanhoAtual.nome ? 'opcao-ativa' : ''}`}>
                        <input type="radio" name="tamanho"
                            checked={t.nome === tamanhoAtual.nome}
                            
                            onChange={() => setTamanho(t)} />
                            <span className="opcao-nome">{t.nome} - {t.porcao}</span>
                            <span className="opcao-preco">
                                {t.acrescimo > 0 && `+ ${formatarPreco(t.acrescimo)}`}
                                <p>Total: {formatarPreco(calcularPrecoUnitario(item, t, adicionaisSelecionados))}</p>
                            </span>
                    </label>
                )}
            </section>

            <section className='item-adicional'>
                <h2>2.Escolha os ingredientes extras</h2>
                {item.adicionais.map((adicional) => {
                    const marcado = adicionaisSelecionados.some((a) => a.nome === adicional.nome)

                    return (
                        <label
                            key={adicional.nome}
                            className={`opcao ${marcado ? 'opcao-ativa' : ''}`}
                        >
                            <input type="checkbox" checked={marcado}
                                onChange={() => alterarAdicional(adicional)}
                            />
                            <span>{adicional.nome}</span>
                            <span>+ {formatarPreco(adicional.preco)}</span>
                        </label>
                    )
                })}
            </section>

            <section className="item-observacao">
                    <label htmlFor="observacao">Observações:</label>
                    <textarea 
                        id="observacao" 
                        name="observacao" 
                        rows="3" 
                        placeholder="Insira uma observação..."
                        value={observacao}
                        onChange={(e) => setObservacao(e.target.value)}
                    />
                </section>
        </div>
            <footer className='item-footer'>
                <h2>Quantidade:</h2>
                <QuantidadeInput valor={quantidade} onChange={setQuantidade}/>
                
            <div className="item-total">
                <h3>Valor</h3> 
                <strong>{formatarPreco(precoTotal)}</strong>
            </div>

            <Link to="/carrinho" className='item-btn-add' onClick={handleAdicionar}>
                Adicionar pedido
            </Link>

            </footer>
        </div>
    )
}