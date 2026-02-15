// Usa un for para remplazar todas las comidas que no sean veganas con las frutas del array de frutas.

// Recuerda no usar frutas duplicadas.

// Finalmente, imprime el array resultante.

const fruits = ['Strawberry', 'Banana', 'Orange', 'Apple'];

const foodSchedule = [
  { name: 'Heura', isVegan: true },
  { name: 'Salmon', isVegan: false },
  { name: 'Tofu', isVegan: true },
  { name: 'Burger', isVegan: false },
  { name: 'Rice', isVegan: true },
  { name: 'Pasta', isVegan: true },
];
const newArray = [];
let indiceArray = 0;
for (const meal of foodSchedule) {
  if (!meal.isVegan) {
    newArray.push({ name: fruits[indiceArray], isVegan: true });
    indiceArray++;
  } else {
    newArray.push(meal);
  }
}
console.log(newArray);
