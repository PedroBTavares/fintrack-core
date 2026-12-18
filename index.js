import { calculateBalance, filterTransactions } from "./transactions.js";

try {
    console.log(calculateBalance());
} catch (error) {
    console.log(error.name + ": " + error.message)
}