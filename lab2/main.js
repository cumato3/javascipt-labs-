const grades = [
  { name: "Макар", score: 85 },
  { name: "Денис", score: 92 },
  { name: "Анна", score: 78 },
  { name: "Даша", score: 88 },
  { name: "Студент_X", score: 45 }
];

function calculateAverage(data) {
  if (data.length === 0) return 0;
  return data.reduce((sum, student) => sum + student.score, 0) / data.length;
}

function findTopStudent(data) {
  if (data.length === 0) return null;
  return data.reduce((best, student) =>
    student.score > best.score ? student : best
  ).name;
}

function filterFailed(data, passScore = 60) {
  return data.filter(student => student.score < passScore)
    .map(student => student.name);
}

function addLetterGrade(data) {
  return data.map(student => {
    let letter;
    if (student.score >= 90) letter = "A";
    else if (student.score >= 75) letter = "B";
    else letter = "C";
    return { ...student, letter };
  });
}

module.exports = {
  grades, calculateAverage, findTopStudent, filterFailed, addLetterGrade
};
