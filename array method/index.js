const characters = [
  {
    name: "Luke Skywalker",
    height: 172,
    mass: 77,
    eye_color: "blue",
    gender: "male",
  },
  {
    name: "Darth Vader",
    height: 202,
    mass: 136,
    eye_color: "yellow",
    gender: "male",
  },
  {
    name: "Leia Organa",
    height: 150,
    mass: 49,
    eye_color: "brown",
    gender: "female",
  },
  {
    name: "Anakin Skywalker",
    height: 188,
    mass: 84,
    eye_color: "blue",
    gender: "male",
  },
];

//***MAP***
//1. Get array of all names
//2. Get array of all heights
//3. Get array of objects with just name and height properties
//4. Get array of all first names

//***REDUCE***
//1. Get total mass of all characters
//2. Get total height of all characters
//3. Get total number of characters by eye color
//4. Get total number of characters in all the character names

//***FILTER***
//1. Get characters with mass greater than 100
//2. Get characters with height less than 200
//3. Get all male characters
//4. Get all female characters

//***SORT***
//1. Sort by mass
//2. Sort by height
//3. Sort by name
//4. Sort by gender

//***EVERY***
//1. Does every character have blue eyes?
//2. Does every character have mass more than 40?
//3. Is every character shorter than 200?
//4. Is every character male?

//***SOME***
//1. Is there at least one male character?
//2. Is there at least one character with blue eyes?
//3. Is there at least one character taller than 210?
//4. Is there at least one character that has mass less than 50?

//MAP()
//1. Get Arrays Of All Names
const names = characters.map((character) => character.name);
console.log(names);

//2. Get Array Of All Heights
const heights = characters.map((character) => character.height);
console.log(heights);

//3. Array for both name and height
const nandh = characters.map((c) => ({
  name: c.name,
  height: c.height,
}));
console.log(nandh);

//REDUCE
//1. Get total mass of all characters
const totalMass = characters.reduce((acc, cur) => acc + cur.mass, 0);
console.log(totalMass);

//2. Get total height of all characters
const totalheight = characters.reduce((acc, cur) => acc + cur.height, 0);
console.log(totalheight);

//SORT
//1. SORT BY MASS
let bymass = characters.sort((a, b) => a.mass - b.mass);
console.log(bymass);

//2. SORT BY height
let byheight = characters.sort((a, b) => a.height - b.height);
console.log(byheight);

//EVERY
//1. Does every character have blue eyes?
const hasblue = characters.every((c) => (c.eye_color = "blue"));
console.log(hasblue);

//2. Does every character have mass more than 40?
const above40 = characters.every((c) => c.mass > 40);
console.log(above40);

// 3. Is every character shorter than 200?
const Short200 = characters.every((c) => c.height < 200);
console.log(Short200);

// 4. Is every character male?
const allmale = characters.every((c) => (c.gender = "male"));
console.log(allmale);

//SOME
// 1. Is there at least one male character?
const someMale = characters.some((c) => (c.gender = "male"));
console.log(someMale);

// 2. Is there at least one character with blue eyes?
const blueeye = characters.some((c) => (c.eye_color = "blue"));
console.log(blueeye);

// 3. Is there at least one character taller than 210?
const tall = characters.some((c) => c.height > 210);
console.log(tall);

// 4. Is there at least one character that has mass less than 50?
const lessmass = characters.some((c) => c.mass < 50);
console.log(lessmass);
