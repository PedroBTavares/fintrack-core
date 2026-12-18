import { formatCurrency } from "./formatters.js";

class Transaction {
    constructor(id, description, value, type){
        this.id = id;
        this.description = description;
        this.value = formatCurrency(value);
        this.type = type;
    }
}

export const transactions = [
    new Transaction(0, "transação 1", 123.456, "REVENUE"),
    new Transaction(1, "transação 2", 645.321, "REVENUE"),
    new Transaction(2, "transação 3", 10, "REVENUE"),
    new Transaction(3, "transação 4", 750, "EXPENSE")
];

export function filterTransactions(type){
    if(type !== "REVENUE" && type !== "EXPENSE"){
        throw new Error("The type should be \"REVENUE\" or \"EXPENSE\"");
    }

    return transactions.filter(transaction => transaction.type === type);
}