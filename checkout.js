let customerName = "Sara";
let category = "Electronics";
let price = 2000;
let quantity = 2;
let couponCode = "SAVE50";
let paymentMethod = "Visa";

let subtotal = price * quantity;
let discount = 0;

if (category == "Electronics") {
    discount = subtotal * 0.10;
} else if (category == "Clothes") {
    discount = subtotal * 0.15;
}

if (couponCode == "SAVE50") {
    discount = discount + 50;
}

if (paymentMethod == "Visa") {
    discount = discount + (subtotal * 0.05);
}

let finalPrice = subtotal - discount;

if (finalPrice < 0) {
    finalPrice = 0;
}

let vat = finalPrice * 0.14;
let totalBill = finalPrice + vat;

console.log("Customer: " + customerName);
console.log("Subtotal: " + subtotal);
console.log("Discount: " + discount);
console.log("VAT: " + vat);
console.log("Total Bill: " + totalBill);