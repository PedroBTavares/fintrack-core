export function formatCurrency(value){
    if(!Number.isFinite(value)){
        throw new Error("Value is not a Finite Number");
    }

    return "R$ " + value.toFixed(2);
}