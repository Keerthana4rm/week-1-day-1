
const students = ["Anu", "Ravi", "Priya", "Kiran"];

const showStudents = () => {
    const studentList = students.map(name => `<p>${name}</p>`);

    document.getElementById("students").innerHTML = studentList.join("");
};

document.getElementById("showBtn").addEventListener("click", showStudents);
const marks = [45, 80, 35, 90, 60];

const passed = marks.filter(mark => mark >= 40);

console.log(passed);
const employee = {
    name: "Priya",
    age: 22,
    role: "Developer"
};

const { name, age, role } = employee;

console.log(name);
console.log(age);
console.log(role);
const product = "Laptop";
const price = 45000;

const displayProduct = () => {
    return `Product: ${product}, Price: ₹${price}`;
};

console.log(displayProduct());
