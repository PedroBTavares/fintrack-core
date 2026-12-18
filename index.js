import { addTransaction, calculateBalance, filterTransactions, Transaction } from "./transactions.js";

try {
    console.log(addTransaction(4, "transação 5", 40, "EXPENSE"));
} catch (error) {
    console.log(error.name + ": " + error.message)
}