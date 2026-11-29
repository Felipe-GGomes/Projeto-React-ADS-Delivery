export function formatarPreco(valor) {
    return valor.toLocaleString('pt-br', {style: 'currency', currency: 'BRL'}) 
}