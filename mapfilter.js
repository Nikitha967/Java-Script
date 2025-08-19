//------------------  ------------------
let nums1 = [1, 2, 3, 4, 5];
let squaredOdds = nums1.filter(n => n % 2 !== 0).map(n => n * n);
console.log(squaredOdds); // [1, 9, 25]

//------------------------------------
let prices = [100, 200, 300, 150];
let discounted = prices.filter(p => p > 150).map(p => p * 0.9);
console.log(discounted); // [180, 270]

//------------------------------------
let names = ['alice', 'bob', 'charlie', 'dan'];
let longCaps = names.filter(n => n.length > 3).map(n => n.toUpperCase());
console.log(longCaps); // ['ALICE', 'CHARLIE']

//------------------------------------
let data = [1, -2, 3, -4, 5];
let posSquare = data.filter(n => n > 0).map(n => n ** 2);
console.log(posSquare); // [1, 9, 25]

//------------------------------------
let strings = ['a', '', 'b', '', 'c'];
let nonEmpty = strings.filter(Boolean).map(s => s.toUpperCase());
console.log(nonEmpty); // ['A', 'B', 'C']

//------------------------------------
let ages = [10, 20, 30, 40];
let adultTags = ages.filter(a => a >= 18).map(a => `Age: ${a}`);
console.log(adultTags); // ['Age: 20', 'Age: 30', 'Age: 40']

//------------------------------------
let numbers = [5, 10, 15, 20];
let evenHalves = numbers.filter(n => n % 2 === 0).map(n => n / 2);
console.log(evenHalves); // [5, 10]

//------------------------------------
let scores = [85, 42, 77, 90];
let passed = scores.filter(s => s >= 50).map(s => `Score: ${s}`);
console.log(passed); // ['Score: 85', 'Score: 77', 'Score: 90']

//------------------------------------
let vals = [null, 10, false, 20];
let validDoubles = vals.filter(Boolean).map(v => v * 2);
console.log(validDoubles); // [20, 40]

//------------------ ------------------
let items = ['pen', 'pencil', 'book'];
let marked = items.filter(i => i.length > 3).map(i => `Item: ${i}`);
console.log(marked); // ['Item: pencil', 'Item: book']

//------------------------------------
let temps = [0, 25, 30, 35];
let hot = temps.filter(t => t > 25).map(t => `${t}°C`);
console.log(hot); // ['30°C', '35°C']

//------------------------------------
let words = ['sun', 'moon', 'star'];
let withO = words.filter(w => w.includes('o')).map(w => w.toUpperCase());
console.log(withO); // ['MOON']

//------------------------------------
let mixed = ['hi', 2, 'hello', 3];
let onlyStrings = mixed.filter(m => typeof m === 'string').map(s => s.length);
console.log(onlyStrings); // [2, 5]

//------------------------------------
let ids = [1, 2, 3, 4];
let evenLabel = ids.filter(id => id % 2 === 0).map(id => `ID${id}`);
console.log(evenLabel); // ['ID2', 'ID4']

//------------------------------------
let marks = [10, 30, 60, 90];
let bonus = marks.filter(m => m > 50).map(m => m + 10);
console.log(bonus); // [70, 100]

//------------------------------------
let fruit = ['apple', 'kiwi', 'banana'];
let vowelsOnly = fruit.filter(f => /^[aeiou]/.test(f)).map(f => f.toUpperCase());
console.log(vowelsOnly); // ['APPLE']

//------------------------------------
let mixedArr = [true, 'yes', false, 'no'];
let stringsUpper = mixedArr.filter(v => typeof v === 'string').map(v => v.toUpperCase());
console.log(stringsUpper); // ['YES', 'NO']

//------------------------------------
let powers = [1, 2, 3, 4];
let cubesOfOdds = powers.filter(p => p % 2 !== 0).map(p => p ** 3);
console.log(cubesOfOdds); // [1, 27]

//------------------------------------
let people = [{name: 'A', age: 20}, {name: 'B', age: 15}];
let adults = people.filter(p => p.age >= 18).map(p => p.name);
console.log(adults); // ['A']

//------------------------------------
let cars = [{brand: 'BMW', year: 2020}, {brand: 'Ford', year: 2010}];
let recent = cars.filter(c => c.year > 2015).map(c => c.brand);
console.log(recent); // ['BMW']

//------------------ ------------------
let lengths = ['aa', 'bbb', 'cccc'];
let moreThan2 = lengths.filter(s => s.length > 2).map(s => s.length);
console.log(moreThan2); // [3, 4]

//------------------------------------
let votes = [true, true, false];
let status = votes.filter(v => v).map(() => 'Yes');
console.log(status); // ['Yes', 'Yes']

//------------------------------------
let cities = ['Delhi', 'Mumbai', 'Goa'];
let endsWithI = cities.filter(c => c.endsWith('i')).map(c => c.toLowerCase());
console.log(endsWithI); // ['delhi']

//------------------------------------
let arr = [1, 2, 'a', 'b'];
let numbersOnly = arr.filter(e => typeof e === 'number').map(n => n + 1);
console.log(numbersOnly); // [2, 3]

//------------------------------------
let stock = [
  { item: 'pen', qty: 0 },
  { item: 'pencil', qty: 10 }
];
let inStock = stock.filter(s => s.qty > 0).map(s => s.item);
console.log(inStock); // ['pencil']
