import { formatCurrency } from "./formatters.js";

try{
    console.log(formatCurrency(12.128));
} catch (error) {
    console.log(error.name + ": " + error.message);
}