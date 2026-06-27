function calculateSubTotal(items){
   let subtotal=0;
   for (let item of items){
      subtotal += (item.price * item.quantity);
}
   return subtotal;
};
function calculateDiscount(subtotal,discountPercent){
   let Discount=(subtotal*discountPercent)/100;
   return Discount;
};
function calculateTax(amountAfterDiscount,taxPercent){
    let Tax=(amountAfterDiscount*taxPercent)/100;
    return Tax;
}
function createCartSummary(items,discountPercent,taxPercent){
   let sub = calculateSubTotal(items);
   let disc = calculateDiscount(sub, discountPercent);
   
   let amountAfterDiscount = sub - disc;
   let taxAmount = calculateTax(amountAfterDiscount, taxPercent);
   
   let finalTotal = amountAfterDiscount + taxAmount;

   return {
     subtotal: sub,
     discount: disc,
     tax: taxAmount,
     total: finalTotal
   };
};
const cartItems = [
  { name: 'Notebook', price: 10, quantity: 2 },
  { name: 'Pen', price: 2, quantity: 5 },
  { name: 'Bag', price: 30, quantity: 1 },
];

console.log(createCartSummary(cartItems, 10, 5));
console.log(calculateSubTotal(cartItems));

const singleItemCart = [{ name: 'Mouse', price: 25, quantity: 2 }];
console.log(createCartSummary(singleItemCart, 0, 10));

   

