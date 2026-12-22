// Product catalog of the Products page. Names and prices to confirm with the product owner
// (the requirement lists no prices; values were read from the live site on 2026-12-22).
export const catalog = {
  backpack: { name: 'Sauce Labs Backpack', price: 29.99 },
  bikeLight: { name: 'Sauce Labs Bike Light', price: 9.99 },
  boltTShirt: { name: 'Sauce Labs Bolt T-Shirt', price: 15.99 },
  fleeceJacket: { name: 'Sauce Labs Fleece Jacket', price: 49.99 },
  onesie: { name: 'Sauce Labs Onesie', price: 7.99 },
  redTShirt: { name: 'Test.allTheThings() T-Shirt (Red)', price: 15.99 },
};

export const allProducts = Object.values(catalog);

// The CSV placeholders <product 1>, <product 2>, <product 3>.
export const product1 = catalog.backpack;
export const product2 = catalog.bikeLight;
export const product3 = catalog.boltTShirt;

export const TAX_RATE = 0.08;

/** "$29.99" style text, as the site shows prices. */
export const formatPrice = (value) => `$${value.toFixed(2)}`;

/** Expected totals, calculated from test data (never from the page). */
export function expectedTotals(products) {
  const itemTotal = Math.round(products.reduce((sum, item) => sum + item.price, 0) * 100) / 100;
  const tax = Math.round(itemTotal * TAX_RATE * 100) / 100;
  const total = Math.round((itemTotal + tax) * 100) / 100;
  return { itemTotal, tax, total };
}
