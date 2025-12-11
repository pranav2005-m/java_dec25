const mongooose = require('mongoose');

// Connect to MongoDB
mongooose.connect("mongodb://localhost:27017/mydb")
    .then(() => console.log("Connected to MongoDB"))
    .catch((err) => console.error(err));

// Define a schema
const studentSchema = new mongooose.Schema({
    name: String,
    age: Number,
    course: String
});

const Student = mongooose.model('Student', studentSchema);

// Create a new student
async function createStudent() {
    const stu = new Student({
        name: "Leo",
        age: 21,
        course: "IT"
    });
    const result = await stu.save();
    console.log("Student Created:", result);
}
createStudent();

