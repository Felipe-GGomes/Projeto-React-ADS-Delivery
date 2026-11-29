export function calcularPrecoUnitario(item, tamanho, adicionais = []) {
    const bruto = item.precoBase
        + tamanho.acrescimo
        + adicionais.reduce((soma, a) => soma + a.preco, 0)
    const desconto = item.desconto ?? 0
    return Math.round(bruto * (1 - desconto / 100) * 100) / 100
}