const productName = "indomie noodles";
const category = "food";
let price = 500;
let quantity = 20;
let inStock = true;

console.log(productName);
console.log(category);
console.log(price);
console.log(quantity);
console.log(inStock);

//question 2 template literals + math

const totalValue  = price * quantity;

console.log(`${productName} (${category}) - ${price} RWF per unit`);
console.log(`${quantity} units in stock. In stock: ${inStock}`);
console.log(`Total value: ${totalValue} RWF`);

//question3 operators

console.log(price > 1000);
console.log(quantity === 20);
console.log(quantity !== 0);

const remainder = totalValue % 3;
console.log(`remainder after splitting 3 ways: ${remainder} RWF`);

const priceWithTax = price * 1.10;
console.log(`price including 10% tax: ${priceWithTax} RWF`);

//question 4 if/else

if (quantity === 0) {
    console.log("CRITICAL: out of stock. Reorder immediately.");
} else if (quantity < 10) {
    console.log("WARNING: Low stock. consider reordering.");
} else if (quantity <= 50) {
    console.log("OK: Healthy stock level.");
} else {
    console.log("FULL: Warehouse well stocked.");
}

//question 5 object

const product = {
    name: "Indomie Noodles",
    category: "food",
    price: 500,
    quantity: 20,
    inStock: true,

};

console.log(product.name);
console.log(product.category);
console.log(product.price);
console.log(product.quantity);
console.log(product.inStock);

console.log(`${product.name} (${product.category}) - ${product.price} RWF, ${product.quantity} units in stock.`);

product.price = product.price * 0.8;
console.log(`promotion price: ${product.price} RWF`);



