export function formatCurrency(value){
    //verifica se o valor recebido é um número válido (finito):
    if(!Number.isFinite(value)){
        throw new Error("Value is not a Finite Number");
    }

    return "R$ " + value.toFixed(2);
}