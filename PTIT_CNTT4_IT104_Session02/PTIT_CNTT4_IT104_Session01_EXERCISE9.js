const student = {
    name: "Nguyen Van A",
    age: 20,
    ListMonhoc: [
        {subject: "Math",score: 9},
        {subject: "English",score: 7.5},
        {subject: "Physics",score: 6},
        {subject: "literature",score: 8.5}
    ]
}

function getStudentSummary(student){
    const scores = student.ListMonhoc.map(m => m.score);
    const averageScore = scores.reduce((acc, score) => acc + score, 0) / scores.length;

    let studentSumary;
    if (averageScore >= 8.5) {
        studentSumary = "giỏi";
    } else if (averageScore >= 7) {
        studentSumary = "khá";
    } else if (averageScore >= 5) {
        studentSumary = "trung bình";
    } else {
        studentSumary = "yếu";
    }

    return `${student.name} is ${student.age} years old.
            average score is ${averageScore.toFixed(2)} -> ${studentSumary}.
            BestSubject: ${student.ListMonhoc.reduce((best, current) => current.score > best.score ? current : best).subject}.
            WeakestSubject: ${student.ListMonhoc.reduce((weak, current) => current.score < weak.score ? current : weak).subject}.
    `
}

console.log(getStudentSummary(student));