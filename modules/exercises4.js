let student1Courses = ['Math', 'English', 'Programming'];
let student2Courses = ['Geography', 'Spanish', 'Programming'];

function findCommonCourses(courses1, courses2) {
  // Usamos .filter() en el array del estudiante 1.
  // El .filter() solo mantendrá los elementos que cumplan una condición.
  const commonCourses = courses1.filter(course => {
    // La condición: .includes() verifica si el array del estudiante 2
    // contiene el 'course' actual.
    return courses2.includes(course);
  });

  if (commonCourses.length > 0) {
    console.log("Cursos comunes encontrados:", commonCourses.join(', '));
  } else {
    console.log("No hay cursos comunes.");
  }
}

findCommonCourses(student1Courses, student2Courses);

// Output: Cursos comunes encontrados: Programming