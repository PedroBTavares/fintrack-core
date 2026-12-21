import { formatCurrency } from "./formatters.js";
import { addTransaction, calculateBalance, filterTransactions, Transaction } from "./transactions.js";

const transactions = [
    new Transaction(0, "transação 1", 5, "REVENUE"),
    new Transaction(1, "transação 2", 10, "REVENUE"),
    new Transaction(2, "transação 3", 20, "REVENUE"),
    new Transaction(3, "transação 4", 30, "EXPENSE")
];

try {
    //filter
    console.log("Receitas:");
    console.log(filterTransactions(transactions, "REVENUE"));
    console.log("\n");

    console.log("Despesas:");
    console.log(filterTransactions(transactions, "EXPENSE"));
    console.log("\n");

    //calculate with format
    console.log("Saldo total:");
    console.log(formatCurrency(calculateBalance(transactions)));
    console.log("\n");

    //addTransaction
    console.log("Todas as transações mais uma nova:");
    const newTransactions = addTransaction(transactions, 4, "transação 5", 40, "EXPENSE");
    console.log(newTransactions);
    console.log("\n");

    //calculate with format
    console.log("Saldo total:");
    console.log(formatCurrency(calculateBalance(newTransactions)));
    console.log("\n");

    //console.log(transactions)
    console.log("Array de transações original:");
    console.log(transactions);
} catch (error) {
    console.log(error.name + ": " + error.message)
}