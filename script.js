
var canteenName = "RGUKT Canteen";

let foodItem = "Biryani";

let price = 150;

let quantity = 2;

const gstRate = 5;

console.log("Canteen Name:", canteenName);
console.log("Food Item:", foodItem);
console.log("Price:", price);
console.log("Quantity:", quantity);
console.log("GST Rate:", gstRate);

// Function Expression: Calculate Food Subtotal

const calculateSubtotal = function(price, quantity) {
    let subtotal = price * quantity;
    return subtotal;
};

// Calling the function
let result = calculateSubtotal(80, 3);

// Displaying the result
console.log("Subtotal:", result);

// Arrow Function: Calculate Discount

const calculateDiscount = (amount) => {
    let discount = amount * 10 / 100;
    return discount;
};

// Calling the function
let discountAmount = calculateDiscount(500);

// Displaying the result
console.log("Original Amount: 500");
console.log("Discount: ", discountAmount);

// Selecting the button
const orderButton = document.getElementById("orderBtn");

// Adding click event
orderButton.addEventListener("click", function() {

    document.getElementById("message").textContent =
        "Your order button was clicked!";

});

const food = document.getElementById("foodItem");

food.addEventListener("dblclick", function() {
    console.log("You double-clicked Chicken Biryani!");
});

const foodCard = document.getElementById("foodCard");

// 1. Click
foodCard.addEventListener("click", function() {
    console.log("Food card clicked!");
});

// 2. Double click
foodCard.addEventListener("dblclick", function() {
    console.log("Food card double-clicked!");
});

// 3. Mouse over
foodCard.addEventListener("mouseover", function() {
    foodCard.style.backgroundColor = "lightyellow";
});

// 4. Mouse out
foodCard.addEventListener("mouseout", function() {
    foodCard.style.backgroundColor = "white";
});

// 5. Mouse down
foodCard.addEventListener("mousedown", function() {
    console.log("Mouse button pressed!");
});

// 6. Mouse up
foodCard.addEventListener("mouseup", function() {
    console.log("Mouse button released!");
});

// 7. Mouse move
foodCard.addEventListener("mousemove", function() {
    console.log("Mouse moving!");
});

// Keydown Event
document.addEventListener("keydown", function(event) {

    document.getElementById("keyPressed").textContent =
        "You pressed: " + event.key;

});

// Keyup Event
document.addEventListener("keyup", function(event) {

    document.getElementById("keyReleased").textContent =
        "You released: " + event.key;

});