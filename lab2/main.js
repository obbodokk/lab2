const calculateAverage = require('./calculateavg');
const findTopStudent = require('./findtopstudent');
const filterFailed = require('./filterfailed');
const addLetterGrade = require('./addlettergrade');
const grades = [
    { name: "Макар", score: 85 },
    { name: "Денис", score: 92 },
    { name: "Анна", score: 78 },
    { name: "Даша", score: 88 },
    { name: "Данил", score: 45 }
];

// Вывод итогового отчета
console.log("=== ИТОГОВЫЙ ОТЧЕТ СБОРКИ ===");

// 1. Средний балл
console.log("Средний балл группы:", calculateAverage(grades));

// 2. Лучший студент
console.log("Лучший студент:", findTopStudent(grades));

// 3. Список должников
console.log("Список должников (балл < 60):", filterFailed(grades, 60));

// 4. Массив с буквенными оценками
console.log("Массив с буквенными оценками:");
console.log(addLetterGrade(grades));