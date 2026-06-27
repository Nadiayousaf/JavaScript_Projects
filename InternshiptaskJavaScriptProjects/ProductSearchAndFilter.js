const storeProducts = [
  { id: 1, name: "Gaming Laptop", price: 1200, category: "Electronics", inStock: true },
  { id: 2, name: "Wireless Mouse", price: 25, category: "Electronics", inStock: true },
  { id: 3, name: "Running Shoes", price: 80, category: "Fitness", inStock: false },
  { id: 4, name: "Coffee Mug", price: 15, category: "Kitchen", inStock: true }
];

function searchAndFilterProducts(productsArray, userText, userMaxPrice, userCategory) {
  // in this array includes the matching products.
let filteredResults = [];

  for (let i = 0; i < productsArray.length; i++) {
    let currentProduct = productsArray[i];

    let productNameInLower = currentProduct.name.toLowerCase();
    let searchTextInLower = userText.toLowerCase();


    // check product name matched or not by includes method.
    let textMatches = productNameInLower.includes(searchTextInLower);
    let priceMatches = currentProduct.price <= userMaxPrice;

    let categoryMatches = false;
    if (userCategory === "All") {
      categoryMatches = true;
    } else if (currentProduct.category === userCategory) {
      categoryMatches = true;
    }

    if (textMatches === true && priceMatches === true && categoryMatches === true) {
      filteredResults.push(currentProduct);
    }
  }

  return filteredResults;
}

let searchResult = searchAndFilterProducts(storeProducts, "mouse", 50, "Electronics");
console.log(searchResult);
