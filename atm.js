let savedPIN = "1234";
let balance = 5000;
let enteredPIN = "1234";
let operation = "withdraw";
let amount = 1000;
let newPIN = "5678";

if (enteredPIN != savedPIN) {
    console.log("Error: Wrong PIN!");
} else {
    if (operation == "check") {
        console.log("Your balance is: " + balance);
    } else if (operation == "withdraw") {
        if (amount > balance) {
            console.log("Error: No enough money!");
        } else {
            balance = balance - amount;
            console.log("Success! New balance: " + balance);
        }
    } else if (operation == "deposit") {
        if (amount <= 0) {
            console.log("Error: Deposit must be more than 0!");
        } else {
            balance = balance + amount;
            console.log("Success! New balance: " + balance);
        }
    } else if (operation == "changePIN") {
        if (newPIN.length == 4) {
            savedPIN = newPIN;
            console.log("Success! PIN changed to: " + savedPIN);
        } else {
            console.log("Error: PIN must be 4 digits!");
        }
    }
}