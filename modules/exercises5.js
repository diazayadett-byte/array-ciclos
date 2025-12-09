let people = ["Maria", "Dani", "Luis", "Juan", "Camila"];

console.log("--- 5.1 Array Inicial ---");
console.log(people);

// 1. Escribe un comando que imprima todas las personas de la lista.
console.log("\n--- 5.2 Imprimir todas las personas ---");
// Esto se logra con el simple console.log
console.log(people); 
// Output: ["Maria", "Dani", "Luis", "Juan", "Camila"]

// 2. Escribe el comando para eliminar "Dani" del array.
console.log("\n--- 5.3 Eliminar 'Dani' (Splice) ---");
// Encontramos el índice de "Dani" y luego lo eliminamos.
const daniIndex = people.indexOf("Dani");
if (daniIndex > -1) {
  // .splice(índice_inicial, número_de_elementos_a_eliminar)
  people.splice(daniIndex, 1);
}
console.log(people); 
// Output: ["Maria", "Luis", "Juan", "Camila"]

// 3. Escribe el comando para eliminar "Juan" del array.
console.log("\n--- 5.4 Eliminar 'Juan' (Splice) ---");
const juanIndex = people.indexOf("Juan");
if (juanIndex > -1) {
  people.splice(juanIndex, 1);
}
console.log(people); 
// Output: ["Maria", "Luis", "Camila"]


// 4. Escribe el comando para mover "Luis" al frente del array.
console.log("\n--- 5.5 Mover 'Luis' al frente ---");
const luisIndex = people.indexOf("Luis");
if (luisIndex > -1) {
  // Primero eliminamos a "Luis" y guardamos el elemento eliminado
  const luis = people.splice(luisIndex, 1)[0]; 
  // Luego lo agregamos al inicio del array con .unshift()
  people.unshift(luis); 
}
console.log(people);
// Output: ["Luis", "Maria", "Camila"] 
// Nota: La solución original puede ser un poco diferente, si quieres un 
// solo comando se usa unshift() y luego splice() para la eliminación.

// 5. Escribe el comando para añadir tu nombre al final del array.
console.log("\n--- 5.6 Añadir mi nombre ('Pedro') ---");
// Usamos .push() para agregar un elemento al final.
people.push("Pedro");
console.log(people); 
// Output: ["Luis", "Maria", "Camila", "Pedro"]

// 6. Usando un loop, itera a través de este array y después de console.log "Maria", sal del loop.
console.log("\n--- 5.7 Iterar y Salir (Break) ---");
for (let i = 0; i < people.length; i++) {
  console.log(`Persona: ${people[i]}`);
  if (people[i] === "Maria") {
    // La palabra clave 'break' detiene el bucle inmediatamente.
    break; 
  }
}
// Output en la consola del bucle: 
// Persona: Luis
// Persona: Maria

// 7. Escribe el comando que da el indexOf donde se encuentra "Maria".
console.log("\n--- 5.8 Obtener Index de 'Maria' ---");
const mariaIndex = people.indexOf("Maria");
console.log(`El índice de Maria es: ${mariaIndex}`); 
// Output: El índice de Maria es: 1

// 8. Al final del ejercicio, debe haber 4 personas en el array.
console.log("\n--- 5.9 Estado Final del Array ---");
console.log(people);
console.log(`El número final de personas es: ${people.length}`);
// Output: ["Luis", "Maria", "Camila", "Pedro"] y el número final es: 4


// 9. Extra: Usa el método .join() para imprimir el array como una cadena de texto separada por espacios.
console.log("\n--- 5.10 Extra: Usar .join() ---");
const peopleString = people.join(" ");
console.log(peopleString); 
// Output: "Luis Maria Camila Pedro"        