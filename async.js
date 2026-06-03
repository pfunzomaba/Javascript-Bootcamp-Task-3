const studentDatabase = [
    {
        id: 1,
        firstName: "Mulalo",
        lastName: "Takalani",
        email: "john@gmail.com",
        course: "Computer Science",
        age: 22
    },
    {
        id: 2,
        firstName: "Una",
        lastName: "Mudau",
        email: "sarah@gmail.com",
        course: "IT",
        age: 24
    },
    {
        id: 3,
        firstName: "Uwa",
        lastName: "Ndou",
        email: "david@gmail.com",
        course: "Software Engineering",
        age: 21
    },
    {
        id: 4,
        firstName: "Emily",
        lastName: "Mukhevho",
        email: "emily@gmail.com",
        course: "Data Science",
        age: 20
    },
    {
        id: 5,
        firstName: "Michael",
        lastName: "Bono",
        email: "michael@gmail.com",
        course: "Web Development",
        age: 25
    }
];



function runSynchronousDemo() {

    console.log("Step-1 - The function is starting");

    console.log("Step-2 - The Process is in action");

    console.log("Step-3 - The function reached the final stage");
}


function displayStudents() {

    const studentDiv =
        document.getElementById("students");

    studentDiv.innerHTML =
        "<h3>Loading students...</h3>";

}