function doubleArrayValues(numbers) {
  // El método .map() crea un nuevo array al ejecutar una función
  // en cada elemento del array original.
  const doubledArray = numbers.map(number => {
    return number * 2;
  });

  console.log(doubledArray);
}

// Ejemplo de uso:
const originalArray = [1, 2, 4, 5];
doubleArrayValues(originalArray);

// Output: [2, 4, 8, 10]