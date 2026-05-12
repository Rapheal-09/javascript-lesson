//ASSIGNMENT
let favoriteFruits = ["Apple", "Banana", "Mango", "Orange"];
console.log(favoriteFruits[2]);

favoriteFruits[1] = "Blueberry";
console.log(favoriteFruits);

console.log(favoriteFruits.length);

//ASSIGNMENT 2

favoriteFruits.push("Pineapple");
console.log(favoriteFruits);

favoriteFruits.unshift("Strawberry");
console.log(favoriteFruits);

let lastFruit = favoriteFruits.pop();
console.log(lastFruit);
console.log(favoriteFruits);

favoriteFruits.shift();
console.log(favoriteFruits);
