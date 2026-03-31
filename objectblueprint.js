let student = {
  name: "Alice",
  age: 20,
  grade: "A"
};
//grade on passed or failed
if (student.grade === "A" || student.grade === "B" || student.grade === "C") {
  console.log(`${student.name} has passed.`);
} else {
  console.log(`${student.name} has failed.`);
}   