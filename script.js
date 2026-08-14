// const obj = {key: value}

const lateStudent = {
  named: 'Bolu',
  age: 105,
  time: '08:27am',
  // Method
  jump() {
    alert('hiii')
  }
}

// console.log(lateStudent);
// if you need a single key
// console.log(lateStudent.age);
// console.log(lateStudent['named']);
// lateStudent.jump()
const food ='Rice'
const drink ='Sprite'

const foodObj = {
  food,
  drink
}
console.log(foodObj);

const jollofRice = {
  food: 'Jollof Rice',
  price: 2000,
  quantity: 1,
  ingredients: ['Rice', 'Tomatoes', 'Onions', 'Peppers'],
  isAvailable: true,
  cook() {
    console.log('Cooking Jollof Rice...');
  }
}
const{ ingredients, price} = jollofRice
console.log(ingredients);


