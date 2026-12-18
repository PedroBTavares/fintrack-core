import { filterTransactions } from "./transactions.js";

try {
    console.log(filterTransactions("EXPENSE"));
} catch (error) {
    console.log(error.name + ": " + error.message)
}