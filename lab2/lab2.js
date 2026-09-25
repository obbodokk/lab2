// Исходные данные



// задание 1



// задание 2
function findTopStudent(data) {
    if (data.length === 0) return null;
    let topStudent = data[0];
    for (const student of data) {
        if (student.score > topStudent.score) {
            topStudent = student;
        }
    }
    return topStudent.name;
}


// задание 3
function filterFailed(data, passScore = 60) {
    let failedNames = [];
    for (const student of data) {
        if (student.score < passScore) {
            failedNames.push(student.name);
        }
    }
    return failedNames;
}


// задание 4
function addLetterGrade(data) {
    return data.map(student => {
        let letter = "";
        if (student.score >= 90) {
            letter = "A";
        } else if (student.score >= 75) {
            letter = "B";
        } else {
            letter = "C";
        }
        return { ...student, letter: letter };
    });
}


// Вывод результатов
console.log('Задание 1');
console.log('Средний балл:', calculateAverage(grades));

console.log('\nЗадание 2');
console.log('Лучший студент:', findTopStudent(grades));

console.log('\nЗадание 3');
console.log('Должники:', filterFailed(grades, 60));

console.log('\nЗадание 4');
console.log('Оценки:', addLetterGrade(grades));