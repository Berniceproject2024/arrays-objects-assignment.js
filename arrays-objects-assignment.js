const students = [
   {
     id : 1,
    name : "Alexa Simpson",
    age : 17,
    grades: [67, 89, 67, 75] 
   },
{
    id : 2,
    name : "Bello Usman",
    age : 18,
    grades: [97, 82, 49, 78] 
},
{
    id : 3,
    name : "Leo Johnson",
    age : 18,
    grades: [67, 83, 71, 91] 
},
{
    id : 4,
    name : "Ryan Greenfield",
    age : 16,
    grades: [77, 69, 95, 55] 
},
{
    id : 5,
    name : "Val Beloved",
    age : 17,
    grades: [99, 84, 76, 24] 
}
];


function calculateAverage(grades) {
    if(!grades || grades.length === 0) return 0

    const sum = grades.reduce((total, grade) => total + grade, 0);
    console.log(sum)
    return Math.round((sum/grades.length) * 100) / 100;
}


const studentAverages = students.map(student => {
    return {
        name: student.name,
        average: calculateAverage(student.grades)
    }
})

console.log(studentAverages)

function getPassingStudents(students) {
    const passing = students.filter(student => {
        const average = calculateAverage(student.grades);
        return average >= 60;
    });
   return passing;
}
console.log(getPassingStudents(students))


function processStudents(students, callback){
    return students.map(student => callback(student));
}

function addLetterGrade(student){
    const average = calculateAverage(student.grades)
    let letter;
        if(average >= 90){
            letter = "A"
    }
    else if(average >= 80){
        letter = "B"
    }
    else if(average >= 70){
         letter = "C"
    }
    else if(average >= 60){
         letter = "D"
    }
    else{
         letter = "F"
    }

    return {
        ...student,
        letterGrade: letter
    };
}

function addStatus(student) {
    const average = calculateAverage(student.grades);

    const studentStatus = average >= 60 ? "Pass" : "Fail";

    return {
        ...student,
        status: studentStatus
    }
}

console.log(processStudents(students, addLetterGrade))
console.log(processStudents(students, addStatus))

function findStudentById(students, id) {
    return students.find(student => student.id === id);
}
const student = findStudentById(students, 3);
console.log(student);