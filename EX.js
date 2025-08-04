// ===== HOMEWORK ASSIGNMENT =====
// Grade Calculator for 5 Subjects

console.log("=== Homework: Grade Calculator ===");

// TODO: Step 1 - Declare an array with 5 subject marks
let marks = [70, 75, 80, 85, 90]

// TODO: Step 2 - Loop through the array to compute the total
let sum = 0
for (let i = 0; i < 5; i++) {
    sum = sum + marks[i]
}


// TODO: Step 3 - Calculate average from the total
let avr = sum / 5

// TODO: Step 4 - Use if-else to print the overall grade
// Grade rules: A (90+), B (80–89), C (70–79), F (<70)
let grade
if (avr >= 90) {
    grade = 'A'
}
else if (avr >= 80) {
    grade = 'B'
}
else if (avr >= 70) {
    grade = 'C'
}
else {
    grade = 'F'
}

console.log("Grade:", grade)