let arr = ["This", "is", "a", "sentence."];
function printOutString() {
  // El método .join() une todos los elementos de un array en una cadena.
  // El argumento dentro de join() es el separador que se colocará entre cada elemento.
  const result = arr.join(" ");
  console.log(result);
}
printOutString();

// Output: This is a sentence.
