let studentName = "Amr";
let attendance = 80;
let midterm = 20;
let finalExam = 50;
let assignment = 15;
let isTuitionPaid = true;

if (isTuitionPaid == false) {
    console.log("Error: Please pay tuition first!");
} else {
    if (attendance < 75) {
        console.log(studentName + " failed due to attendance.");
    } else {
        let totalScore = midterm + finalExam + assignment;
        let grade = "";

        if (totalScore >= 90) {
            grade = "A";
        } else if (totalScore >= 80) {
            grade = "B";
        } else if (totalScore >= 70) {
            grade = "C";
        } else if (totalScore >= 50) {
            grade = "D";
        } else {
            grade = "F";
        }

        console.log("Student Name: " + studentName);
        console.log("Total Score: " + totalScore);
        console.log("Grade: " + grade);

        if (grade == "F") {
            console.log("Status: Fail");
        } else {
            console.log("Status: Pass");
        }

        if (totalScore >= 95) {
            console.log("Congrats! You got a scholarship!");
        }
    }
}