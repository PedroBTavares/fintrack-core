export class Transaction {
    constructor(id, description, value, type){
        this.id = id;
        this.description = description;
        this.value = value;
        this.type = type;
    }
}

export function filterTransactions(transactions, type){
    if(type !== "REVENUE" && type !== "EXPENSE"){
        throw new Error("The type should be \"REVENUE\" or \"EXPENSE\"");
    }

    return transactions.filter(transaction => {
        if(!isTransaction(transaction)){
            throw new Error("The object is not an instance of \"Transaction\" class");
        }
        return transaction.type === type
    });
}

export function calculateBalance(transactions){
    return transactions.reduce((i, transaction) => {
        if(!isTransaction(transaction)){
            throw new Error("The object is not an instance of \"Transaction\" class");
        }
        if(transaction.type === "REVENUE"){
            return i + transaction.value;
        }
        if(transaction.type === "EXPENSE"){
            return i - transaction.value;
        }
        return i;
    }, 0);
}

export function addTransaction(transactions, id, description, value, type){
    for(const transaction of transactions){
        if(!isTransaction(transaction)){
            throw new Error("The object is not an instance of \"Transaction\" class");
        }
    }
    
    return [...transactions, new Transaction(id, description, value, type)];
}

export function isTransaction(object){
    return object instanceof Transaction
}