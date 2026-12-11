"use strict";
class User {
    constructor(userId, name, email) {
        this.userId = userId;
        this.name = name;
        this.email = email;
        this.accountStatus = "Active";
    }
    // Concrete method
    login() {
        console.log(`Login successful: ${this.name}`);
        console.log(`Account Status: ${this.accountStatus}`);
    }
}
// -------------------------------------------------------
// 2. PRODUCT CLASS - ENCAPSULATION
// -------------------------------------------------------
class Product {
    constructor(productId, productName, price) {
        this.price = 0;
        this.productId = productId;
        this.productName = productName;
        this.setPrice(price);
    }
    // Getter methods
    getProductId() {
        return this.productId;
    }
    getProductName() {
        return this.productName;
    }
    getPrice() {
        return this.price;
    }
    // Setter methods
    setProductName(productName) {
        if (productName.trim() === "") {
            throw new Error("Product name cannot be empty.");
        }
        this.productName = productName;
    }
    setPrice(price) {
        if (!Number.isFinite(price) || price < 0) {
            throw new Error("Product price cannot be negative.");
        }
        this.price = price;
    }
    // Display product details
    displayProduct() {
        console.log("----------------------------------------");
        console.log(`Product ID   : ${this.productId}`);
        console.log(`Product Name : ${this.productName}`);
        console.log(`Price        : Rs. ${this.price.toFixed(2)}`);
        console.log("----------------------------------------");
    }
}
// -------------------------------------------------------
// 4. CUSTOMER CLASS - INHERITANCE AND OVERLOADING
// -------------------------------------------------------
class Customer extends User {
    constructor(userId, name, email) {
        super(userId, name, email);
    }
    // Implement abstract method
    displayRole() {
        console.log("Role           : Customer");
        console.log(`Account Status : ${this.accountStatus}`);
    }
    // Display available products
    viewProducts(products) {
        console.log("\n========== AVAILABLE PRODUCTS ==========");
        if (products.length === 0) {
            console.log("No products available.");
            return;
        }
        products.forEach(product => product.displayProduct());
    }
    // Method implementation
    placeOrder(productName, quantity = 1, couponCode) {
        if (productName.trim() === "" ||
            !Number.isInteger(quantity) ||
            quantity <= 0) {
            console.log("Invalid order details.");
            return;
        }
        console.log("\n========== ORDER DETAILS ==========");
        console.log(`Customer Name : ${this.name}`);
        console.log(`Product Name  : ${productName}`);
        console.log(`Quantity      : ${quantity}`);
        if (couponCode) {
            console.log(`Coupon Code   : ${couponCode}`);
            console.log("Coupon Status : Applied");
        }
        else {
            console.log("Coupon Status : Not Applied");
        }
        console.log("Order Status  : Successfully Placed");
        console.log("===================================");
    }
}
// -------------------------------------------------------
// 5. ADMIN CLASS - INHERITANCE AND INTERFACE
// -------------------------------------------------------
class Admin extends User {
    constructor(userId, name, email) {
        super(userId, name, email);
        this.products = [];
    }
    // Implement abstract method
    displayRole() {
        console.log("Role           : Administrator");
        console.log(`Account Status : ${this.accountStatus}`);
    }
    // Add product
    addProduct(product) {
        const existingProduct = this.products.find(item => item.getProductId() === product.getProductId());
        if (existingProduct) {
            console.log("Error: Product ID already exists.");
            return;
        }
        this.products.push(product);
        console.log(`Success: ${product.getProductName()} added successfully.`);
    }
    // Update product
    updateProduct(productId, newName, newPrice) {
        const product = this.products.find(item => item.getProductId() === productId);
        if (!product) {
            console.log("Error: Product not found.");
            return;
        }
        try {
            product.setProductName(newName);
            product.setPrice(newPrice);
            console.log(`Success: Product ${productId} updated.`);
        }
        catch (error) {
            console.log(error instanceof Error
                ? error.message
                : "Unable to update product.");
        }
    }
    // Delete product
    deleteProduct(productId) {
        const index = this.products.findIndex(item => item.getProductId() === productId);
        if (index === -1) {
            console.log("Error: Product not found.");
            return;
        }
        const deletedProduct = this.products.splice(index, 1)[0];
        console.log(`Success: ${deletedProduct.getProductName()} deleted.`);
    }
    // Display all products
    viewProducts() {
        console.log("\n========== PRODUCT INVENTORY ==========");
        if (this.products.length === 0) {
            console.log("No products available.");
            return;
        }
        this.products.forEach(product => product.displayProduct());
    }
    // Return product list for customer viewing
    getProducts() {
        return [...this.products];
    }
    // Find product by ID
    getProduct(productId) {
        return this.products.find(product => product.getProductId() === productId);
    }
}
// -------------------------------------------------------
// 7. GENERIC CLASS - STORAGE
// -------------------------------------------------------
class Storage {
    constructor() {
        this.items = [];
    }
    // Add item
    addItem(item) {
        this.items.push(item);
    }
    // Get item by index
    getItem(index) {
        if (index < 0 || index >= this.items.length) {
            throw new Error("Invalid storage index.");
        }
        return this.items[index];
    }
    // Get all items
    getAllItems() {
        return [...this.items];
    }
    // Get total count
    getCount() {
        return this.items.length;
    }
}
// -------------------------------------------------------
// 8. NAMESPACE - SHOPPING UTILITIES
// -------------------------------------------------------
var ShoppingUtils;
(function (ShoppingUtils) {
    // Calculate discount
    function calculateDiscount(price, discountPercentage) {
        if (!Number.isFinite(price) ||
            price < 0 ||
            !Number.isFinite(discountPercentage) ||
            discountPercentage < 0 ||
            discountPercentage > 100) {
            throw new Error("Invalid price or discount percentage.");
        }
        return (price * discountPercentage) / 100;
    }
    ShoppingUtils.calculateDiscount = calculateDiscount;
    // Calculate total amount
    function calculateTotal(price, quantity) {
        if (!Number.isFinite(price) ||
            price < 0 ||
            !Number.isInteger(quantity) ||
            quantity <= 0) {
            throw new Error("Invalid price or quantity.");
        }
        return price * quantity;
    }
    ShoppingUtils.calculateTotal = calculateTotal;
    function generateOrderId() {
        return "ORD-" + Date.now();
    }
    ShoppingUtils.generateOrderId = generateOrderId;
})(ShoppingUtils || (ShoppingUtils = {}));
console.log("\n");
console.log("================================================");
console.log("         ONLINE SHOPPING MANAGEMENT SYSTEM");
console.log("================================================");
const admin = new Admin(101, "Mamatha", "admin@shopping.com");
const customer = new Customer(102, "Rahul", "rahul@gmail.com");
console.log("\n========== USER AUTHENTICATION ==========");
admin.login();
admin.displayRole();
console.log();
customer.login();
customer.displayRole();
console.log("\n========== PRODUCT MANAGEMENT ==========");
const laptop = new Product(1, "Dell Laptop", 55000);
const mobile = new Product(2, "Samsung Mobile", 25000);
const headphones = new Product(3, "Wireless Headphones", 3000);
admin.addProduct(laptop);
admin.addProduct(mobile);
admin.addProduct(headphones);
admin.viewProducts();
console.log("\n========== UPDATE PRODUCT ==========");
admin.updateProduct(2, "Samsung Galaxy Mobile", 28000);
admin.viewProducts();
console.log("\n========== DELETE PRODUCT ==========");
admin.deleteProduct(3);
admin.viewProducts();
console.log("\n========== CUSTOMER PRODUCT VIEWING ==========");
customer.viewProducts(admin.getProducts());
console.log("\n========== CUSTOMER ORDER MANAGEMENT ==========");
customer.placeOrder("Dell Laptop");
customer.placeOrder("Samsung Galaxy Mobile", 2);
customer.placeOrder("Dell Laptop", 1, "SAVE10");
console.log("\n========== PRODUCT STORAGE ==========");
const productStorage = new Storage();
productStorage.addItem(laptop);
productStorage.addItem(mobile);
console.log(`Total Products: ${productStorage.getCount()}`);
productStorage.getAllItems().forEach(product => {
    product.displayProduct();
});
console.log("\n========== CUSTOMER STORAGE ==========");
const customerStorage = new Storage();
customerStorage.addItem(customer);
console.log(`Total Customers: ${customerStorage.getCount()}`);
customerStorage.getAllItems().forEach(item => {
    console.log(`Customer ID    : ${item.userId}`);
    console.log(`Customer Name  : ${item.name}`);
    console.log(`Customer Email : ${item.email}`);
});
console.log("\n========== ORDER PROCESSING AND BILLING ==========");
const orderStorage = new Storage();
const productPrice = laptop.getPrice();
const quantity = 2;
const discountPercentage = 10;
const totalAmount = ShoppingUtils.calculateTotal(productPrice, quantity);
const discountAmount = ShoppingUtils.calculateDiscount(totalAmount, discountPercentage);
const finalAmount = totalAmount - discountAmount;
const orderId = ShoppingUtils.generateOrderId();
const order = {
    orderId: orderId,
    customerName: customer.name,
    productName: laptop.getProductName(),
    quantity: quantity,
    totalAmount: finalAmount
};
orderStorage.addItem(order);
console.log("\n----------------------------------------");
console.log("                INVOICE");
console.log("----------------------------------------");
console.log(`Order ID        : ${order.orderId}`);
console.log(`Customer Name   : ${order.customerName}`);
console.log(`Product Name    : ${order.productName}`);
console.log(`Quantity        : ${order.quantity}`);
console.log(`Unit Price      : Rs. ${productPrice.toFixed(2)}`);
console.log(`Total Amount    : Rs. ${totalAmount.toFixed(2)}`);
console.log(`Discount        : Rs. ${discountAmount.toFixed(2)}`);
console.log(`Final Amount    : Rs. ${finalAmount.toFixed(2)}`);
console.log("----------------------------------------");
console.log("Order Status    : Confirmed");
console.log("Payment Status  : Pending");
console.log("----------------------------------------");
console.log("\n========== ORDER STORAGE ==========");
console.log(`Total Orders: ${orderStorage.getCount()}`);
orderStorage.getAllItems().forEach(item => {
    console.log("----------------------------------------");
    console.log(`Order ID       : ${item.orderId}`);
    console.log(`Customer       : ${item.customerName}`);
    console.log(`Product        : ${item.productName}`);
    console.log(`Quantity       : ${item.quantity}`);
    console.log(`Final Amount   : Rs. ${item.totalAmount.toFixed(2)}`);
    console.log("----------------------------------------");
});
console.log("\n========== APPLICATION SUMMARY ==========");
console.log(`Products Stored  : ${productStorage.getCount()}`);
console.log(`Customers Stored : ${customerStorage.getCount()}`);
console.log(`Orders Stored    : ${orderStorage.getCount()}`);
console.log("\n================================================");
console.log("       APPLICATION EXECUTED SUCCESSFULLY");
console.log("================================================");
