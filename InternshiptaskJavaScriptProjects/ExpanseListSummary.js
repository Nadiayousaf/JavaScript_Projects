
function calculateTotal(expenses){
   let Sum=0;
   for (let expense of expenses){
        Sum+=expense.amount;
    
   }
   return Sum;
};

function calculateCategoryTotal(expenses, category){
    let Sum=0;
    for(let expense of expenses){
        if (expense.category===category){
            Sum+=expense.amount;
        }
        return Sum;
    }

};
function findLargestExpenses(expenses){

    let largest=expenses[0];
    for (let expense of expenses ){
        if (expense.amount>largest.amount){
            largest=expense;
        }
    
    }
    return largest;
};
function createExpenseSummary(expenses){
   total=calculateTotal(expenses);
   foodtotal=calculateCategoryTotal(expenses,"food");
   transportTotal=calculateCategoryTotal(expenses,"transport");
   LargestExpense=findLargestExpenses(expenses);
};

const expenses = [
  { id: 1, category: 'food', amount: 24 },
  { id: 2, category: 'transport', amount: 15 },
  { id: 3, category: 'food', amount: 18 },
  { id: 4, category: 'books', amount: 40 },
];

console.log(createExpenseSummary(expenses));
console.log(calculateCategoryTotal(expenses, 'food'));
console.log(calculateCategoryTotal(expenses, 'health'));
console.log(findLargestExpenses(expenses));