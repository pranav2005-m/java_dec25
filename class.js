class Student {
    constructor(name, dept) {
        this.name = name;
        this.dept = dept;
    }

    display() {
        console.log(`Student: ${this.name}, Dept: ${this.dept}`);
    }
}

// Example usage:
const s1 = new Student("John", "CSE");
s1.display();
