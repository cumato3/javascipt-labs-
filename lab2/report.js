const {
  grades, calculateAverage, findTopStudent, filterFailed, addLetterGrade
} = require("./main");

console.log("Исходные оценки:", grades);
console.log("Средний балл группы:", calculateAverage(grades).toFixed(2));
console.log("Лучший студент:", findTopStudent(grades));
console.log("Не сдали:", filterFailed(grades, 60));
console.log("Буквенные оценки:", addLetterGrade(grades));
