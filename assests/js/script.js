const students = [
  {
    name: "Aarav Sharma",
    age: 14,
    cgpa: 8.2,
    address: "Hyderabad",
    gender: "Male",
  },
  {
    name: "Isha Verma",
    age: 13,
    cgpa: 9.1,
    address: "Bangalore",
    gender: "Female",
  },
  {
    name: "Rohan Gupta",
    age: 15,
    cgpa: 7.8,
    address: "Hyderabad",
    gender: "Male",
  },
  {
    name: "Meera Nair",
    age: 12,
    cgpa: 8.9,
    address: "Bangalore",
    gender: "Female",
  },
  {
    name: "Kiran Rao",
    age: 14,
    cgpa: 7.5,
    address: "Hyderabad",
    gender: "Male",
  },
  {
    name: "Ananya Rao",
    age: 16,
    cgpa: 9.3,
    address: "Bangalore",
    gender: "Female",
  },
  {
    name: "Dev Patel",
    age: 13,
    cgpa: 8.0,
    address: "Hyderabad",
    gender: "Male",
  },
  {
    name: "Sana Khan",
    age: 15,
    cgpa: 9.0,
    address: "Bangalore",
    gender: "Female",
  },
  {
    name: "Vihaan Iyer",
    age: 17,
    cgpa: 7.9,
    address: "Hyderabad",
    gender: "Male",
  },
  {
    name: "Ritika Singh",
    age: 14,
    cgpa: 8.7,
    address: "Bangalore",
    gender: "Female",
  },
  {
    name: "Arjun Mehta",
    age: 12,
    cgpa: 7.6,
    address: "Hyderabad",
    gender: "Male",
  },
  {
    name: "Priya Das",
    age: 16,
    cgpa: 9.2,
    address: "Bangalore",
    gender: "Female",
  },
];

//first i will sort the object based on cgpa
students.sort((a, b) => b.cgpa - a.cgpa);

//searching the students by address and name
const searchInput = document.querySelector("#searchInput");

searchInput.addEventListener("input", (e) => {
  const input = e.target.value.toLocaleLowerCase();
  const result = students.filter(
    (student) =>
      student.name.toLowerCase().includes(input) ||
      student.address.toLowerCase().includes(input)
  );
  console.log(result);
  displayStudents(result);
});

//now i am Displaying the students on the Web
const displayStudents = (list) => {
  const container = document.getElementById("container");
  container.innerHTML = "";

  list.map((student) => {
    const studentCard = document.createElement("div");
    studentCard.classList.add("box");

    studentCard.innerHTML = `
            <h3>Name: ${student.name}</h3>
            <p>Age: ${student.age}</p>
            <p>CGPA: ${student.cgpa}</p>
            <p>Address: ${student.address}</p>
        `;
    container.appendChild(studentCard);
  });
};
displayStudents(students);

