const cart = [
    { name: "Хлеб", price: 50 },
    { name: "Молоко", price: 70 },
    { name: "Сыр", price: 200 },
    { name: "Шоколад", price: 120 }
];

function calculateTotal(cart, callback) {
    let total = 0;
    for (let item of cart) {
        total += item.price;
    }
    return callback(total); 
}

function noDiscount(total) {
    return total; 
}

function tenPercentDiscount(total) {
    return total * 0.9; 
}

function bonusForBigPurchase(total) {
    if (total > 300) {
        return total - 50;
    }
    return total;
}

console.log("Без скидки:", calculateTotal(cart, noDiscount));
console.log("Скидка 10%:", calculateTotal(cart, tenPercentDiscount));
console.log("Бонус за большую покупку:", calculateTotal(cart, bonusForBigPurchase));


console.log("Анонимная скидка 20%:", calculateTotal(cart, function(total){
    return total * 0.8;
}));

console.log("Скидка 30% (стрелка):", calculateTotal(cart, total => total * 0.7));
