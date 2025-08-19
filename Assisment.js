//------------------------- Mapping -------------------------------
let celsius = [0, 10, 20, 30];
let fahrenheit = celsius.map(c => c * 1.8 + 32);
console.log(fahrenheit); // [32, 50, 68, 86]

let names = ['alice', 'bob', 'charlie'];
let upperNames = names.map(name => name.toUpperCase());
console.log(upperNames); // ['ALICE', 'BOB', 'CHARLIE']

let fruits = ['apple', 'banana', 'cherry'];
let indexedFruits = fruits.map((fruit, i) => `${i + 1}. ${fruit}`);
console.log(indexedFruits); // ['1. apple', '2. banana', '3. cherry']

let nums1 = [1, 2, 3];
let byTen = nums1.map(n => n * 10);
console.log(byTen); // [10, 20, 30]

let emails = ['a@gmail.com', 'b@yahoo.com'];
let domains = emails.map(email => email.split('@')[1]);
console.log(domains); // ['gmail.com', 'yahoo.com']

let floatNums = [1.23, 4.56, 7.89];
let rounded = floatNums.map(n => Math.round(n));
console.log(rounded); // [1, 5, 8]

let prices = [10, 20, 30];
let formatted = prices.map(p => `$${p.toFixed(2)}`);
console.log(formatted); // ['$10.00', '$20.00', '$30.00']

let words1 = ['apple', 'banana', 'kiwi'];
let lengths = words1.map(word => word.length);
console.log(lengths); // [5, 6, 4]

let squares = [1, 4, 9, 16];
let roots = squares.map(n => Math.sqrt(n));
console.log(roots); // [1, 2, 3, 4]

let flags = [true, false, true];
let status = flags.map(val => val ? 'Yes' : 'No');
console.log(status); // ['Yes', 'No', 'Yes']

let addFive = [10, 20, 30].map(n => n + 5);
console.log(addFive); // [15, 25, 35]

let lowercase = ['dog', 'cat'];
let capitalized = lowercase.map(w => w[0].toUpperCase() + w.slice(1));
console.log(capitalized); // ['Dog', 'Cat']

let users = [
  { first: 'John', last: 'Doe' },
  { first: 'Jane', last: 'Smith' }
];
let fullNames = users.map(u => `${u.first} ${u.last}`);
console.log(fullNames); // ['John Doe', 'Jane Smith']

let books = [
  { title: 'Book A', author: 'Author A' },
  { title: 'Book B', author: 'Author B' }
];
let titles = books.map(b => b.title);
console.log(titles); // ['Book A', 'Book B']

let numsToStr = [1, 2, 3].map(String);
console.log(numsToStr); // ['1', '2', '3']

//-------------------------- Filtering ------------------------------
let nums = [1, 2, 3, 4, 5];
let evens = nums.filter(n => n % 2 === 0);
console.log(evens); // [2, 4]

let words = ['apple', 'banana', 'kiwi'];
let longWords = words.filter(w => w.length > 5);
console.log(longWords); // ['banana']

let people = [
  { name: 'A', age: 17 },
  { name: 'B', age: 21 }
];
let adults = people.filter(p => p.age >= 18);
console.log(adults); // [{ name: 'B', age: 21 }]

let mixed = [0, 'hello', '', false, 42];
let truthy = mixed.filter(Boolean);
console.log(truthy); // ['hello', 42]

let scores = [25, 55, 75, 10];
let highScores = scores.filter(s => s > 50);
console.log(highScores); // [55, 75]

let list = [1, null, 2, null, 3];
let notNull = list.filter(n => n !== null);
console.log(notNull); // [1, 2, 3]

let pets = ['cat', 'dog', 'parrot'];
let withA = pets.filter(p => p.includes('a'));
console.log(withA); // ['cat', 'parrot']

let tasks = [
  { task: 'A', done: true },
  { task: 'B', done: false }
];
let completed = tasks.filter(t => t.done);
console.log(completed); // [{ task: 'A', done: true }]

let numbers = [1, 2, 3, 4, 5, 6];
let primes = numbers.filter(n => {
  if (n < 2) return false;
  for (let i = 2; i <= Math.sqrt(n); i++) {
    if (n % i === 0) return false;
  }
  return true;
});
console.log(primes); // [2, 3, 5]

let students = [
  { name: 'A', grade: 'A' },
  { name: 'B', grade: 'B' }
];
let gradeA = students.filter(s => s.grade === 'A');
console.log(gradeA); // [{ name: 'A', grade: 'A' }]
