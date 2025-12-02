function product_sort(sale_table, top_price) {
  let stock = 0, category = 0, match = {};
  for (let i = 0; i < sale_table.length; i++) {
    let item = sale_table[i];
    if (item.price > top_price) {
      stock += item.price;
      category++;
      if (!match[item.category]) {
        match[item.category] = 1;
      } else {
        match[item.category]++;
      }
    }
  }
  let average = stock / category;
  let frequent_category = null, average_value = 0;
  for (let element in match) {
    if (match[element] > average_value) {
      average_value = match[element];
      frequent_category = element;
    }
  }
  console.log("avg:", average, "top:", frequent_category);
}


// ## exemple d'appel : 

product_sort([
  { price: 50, category: "tech" },
  { price: 120, category: "clothes" },
  { price: 300, category: "tech" },
  { price: 90, category: "home" },
  { price: 500, category: "tech" },
], 100);


// ## ce que fais le code : 
// - Parcourt un tableau d’achats (d)
// - Ne garde que les produits dont le prix p dépasse un certain seuil t
// - Calcule la moyenne de prix de ces produits
// - Identifie la catégorie la plus fréquente parmi eux
// - Affiche ces deux résultats dans la console