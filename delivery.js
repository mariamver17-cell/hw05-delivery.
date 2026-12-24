// delivery.js
// Rules:
// 1. Delivery is free for members.
// 2. Delivery is free for orders of 50 GEL or more.
// 3. Otherwise: 3 GEL + 0.5 GEL per km.

// DATA
const orderTotal = 42;
const distanceKm = 6;
const isMember = false;

// CALCULATION
function calculateDelivery(orderTotal, distanceKm, isMember) {
    let deliveryFee;

    // DECISION
    if (isMember || orderTotal >= 50) {
        deliveryFee = 0;
    } else {
        deliveryFee = 3 + distanceKm * 0.5;
    }

    // RESULT
    return `შეკვეთის თანხა: ${orderTotal} ლარი. მიწოდების საფასური: ${deliveryFee} ლარი, ${
        deliveryFee === 0
        ? "მიწოდება უფასოა."
        : "მიწოდება ფასიანია."
    }`;
}

// FIRST TEST
console.log(calculateDelivery(orderTotal, distanceKm, isMember));

// SECOND TEST: Order is 60 GEL
console.log(calculateDelivery(60, 6, false));

//THIRD TEST: Custumer is a member
console.log(calculateDelivery(30, 4, true));

// ERROR EXAMPLE
console.log(orderTotal);
// ReferenceError: orderTotal is not defined.
// The variable name is written incorrectly.