// o sistema deve dividir ate 12x
//se for 1x 5% de deconto
//se for de 2x a 6x sem juros
//se for de 7x a 12x juros de 2% do valor total da compra -calcula juros primeiro depois verifica se é maior que 20
//parcela de no mínimo 20 reais 

interface Iparcelamento {
    valor: number
    numParcela: number
}
interface IResponseParcelar{
    valorFinal: number
    qntParcelas: number
    valorParcela: number
    ehValido: boolean
}
function calculoParcela({ valor, numParcela }: Iparcelamento): IResponseParcelar {
        let response: IResponseParcelar = {
    valorFinal: 0,
    qntParcelas: 0,
    valorParcela: 0,
    ehValido: false
        }

        if(valor <20 || numParcela < 1 || numParcela > 12){
            console.log('Valor ou número de parcelas inválidos')
            return response
        }
        if (numParcela === 1){
            const valorComDesconto = valor * 0.95
            if(valorComDesconto< 20){
                return response
            }
            response = {
                ehValido: true,
                valorFinal: valorComDesconto,
                valorParcela: valorComDesconto,
                qntParcelas: numParcela,
            }
        }
        else if (numParcela >= 2 && numParcela <= 6){
          const valorDividido = valor/ numParcela
          if(valorDividido <20){
            return response
          }

          response ={
            ehValido: true,
            valorFinal: valor,
            valorParcela: valorDividido,
            qntParcelas: numParcela,
          }
        }

        const valorParcela = (valor/numParcela) * 1.02
        if(valorParcela <20){
            return response
        }
        const valorFinal = valorParcela * numParcela
        response = {
            ehValido: true,
            valorFinal,
            valorParcela: valorParcela,
            qntParcelas: numParcela,
        }
        
        return response
}

const teste = calculoParcela({ valor: 480, numParcela: 12 })
console.log(teste)





































// interface IcalculoParcela {
//     valorFinal: number
//     qntParcelas: number
//     valorParcela: number


// }
// // tenho que primeiro validar a quantidade de parcelas 
// export function calculoParcela ({valor, parcela}: Iparcelamento): IcalculoParcela{
    

//     if (parcela <1){
//         const valordesconto = valor * 0.95
//         const valorDividido = valordesconto / parcela
//         if(valorDividido <20){
//             console.log('Valor da parcela é menor que 20 reais')
//             return;
//         } else{
//             console.log('Valor Da Parcela', valorDividido)
//         }

//     }
    
// }


