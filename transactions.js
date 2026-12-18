export class Transaction {
    constructor(id, description, value, type){
        this.id = id;
        this.description = description;
        this.value = value;
        this.type = type;
    }
}

const transactions = [
    new Transaction(0, "transação 1", 5, "REVENUE"),
    new Transaction(1, "transação 2", 10, "REVENUE"),
    new Transaction(2, "transação 3", 20, "REVENUE"),
    new Transaction(3, "transação 4", 30, "EXPENSE")
];

export function filterTransactions(type){
    if(type !== "REVENUE" && type !== "EXPENSE"){
        throw new Error("The type should be \"REVENUE\" or \"EXPENSE\"");
    }

    return transactions.filter(transaction => transaction.type === type);
}

export function calculateBalance(){
    return transactions.reduce((i, transaction) => {
        if(transaction.type === "REVENUE"){
            return i + transaction.value;
        }
        if(transaction.type === "EXPENSE"){
            return i - transaction.value;
        }
    }, 0);
}

export function addTransaction(id, description, value, type){
    return [...transactions, new Transaction(id, description, value, type)];
}