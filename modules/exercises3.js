function calculateSumAndProduct(numbers) {
  // 1. Calcular la Suma
  // .reduce() toma dos argumentos: (acumulador, valor_actual)
  // 0 es el valor inicial del acumulador (sum).
  const sum = numbers.reduce((accumulator, currentValue) => {
    return accumulator + currentValue;
  }, 0); // El 0 es el valor inicial del acumulador

  // 2. Calcular el Producto
  // El 1 es el valor inicial del acumulador (product), ya que 
  // cualquier número multiplicado por 0 sería 0.
  const product = numbers.reduce((accumulator, currentValue) => {
    return accumulator * currentValue;
  }, 1); // El 1 es el valor inicial del acumulador

  console.log(`The array is: [${numbers.join(', ')}]`);
  console.log(`The sum is ${sum}.`);
  console.log(`The product is ${product}.`);
}

// Ejemplo de uso:
const exampleArray = [1, 2, 3, 4];
calculateSumAndProduct(exampleArray);

// Output:
// The array is: [1, 2, 3, 4]
// The sum is 10.
// The product is 24.