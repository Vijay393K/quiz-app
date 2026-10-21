const studyMaterials = [
  {
id: "python",
title: "Python",
color: "#3776AB",
description: "Learn the fundamentals of Python programming.",
sections: [
{
heading: "1. What is Python?",
text: "Python is a high-level programming language known for its simple, readable syntax. It is used in web development, automation, data science, AI, and machine learning.",
code: 'print("Hello, World!")',
},
{
heading: "2. Variables and Data Types",
text: "Variables store values. Common data types include int (whole numbers), float (decimal numbers), str (text), and bool (True or False).",
code: 'name = "Vijay"\nage = 22\nmarks = 85.5\nis_student = True',
},
{
heading: "3. Conditions",
text: "if, elif, and else allow a program to make decisions based on conditions.",
code: "marks = 75\n\nif marks >= 35:\n    print('Pass')\nelse:\n    print('Fail')",
},
{
heading: "4. Loops",
text: "Loops repeat a block of code. A for loop is useful for iterating over a sequence, while a while loop repeats as long as a condition is true.",
code: "for i in range(1, 6):\n    print(i)",
},
{
heading: "5. Functions",
text: "Functions are reusable blocks of code. Define a function with def and call it whenever you need it.",
code: "def add(a, b):\n    return a + b\n\nprint(add(5, 3))",
},
],
},
{
id: "react",
title: "React",
color: "#61DAFB",
description: "Understand the basics of building user interfaces.",
sections: [
{
heading: "1. What is React?",
text: "React is a JavaScript library used to build interactive user interfaces. It helps developers divide a website into reusable components.",
code: "// A simple React component\nfunction Welcome() {\n  return <h1>Hello, World!</h1>;\n}\n\nexport default Welcome;",
},
{
heading: "2. Components and JSX",
text: "Components are reusable UI building blocks. JSX lets you write HTML-like markup inside JavaScript.",
code: "function Greeting() {\n  const name = 'Vijay';\n  return <p>Welcome, {name}!</p>;\n}",
},
{
heading: "3. Props",
text: "Props pass information from a parent component to a child component.",
code: "function Greeting({ name }) {\n  return <h2>Hello, {name}</h2>;\n}\n\n<Greeting name=\"Vijay\" />",
},
{
heading: "4. State with useState",
text: "State stores information that can change. When state changes, React can update the UI.",
code: "import { useState } from 'react';\n\nfunction Counter() {\n  const [count, setCount] = useState(0);\n\n  return (\n    <button onClick={() => setCount(count + 1)}>\n      Count: {count}\n    </button>\n  );\n}",
},
{
heading: "5. Events and useEffect",
text: "Events respond to actions such as clicks. The useEffect Hook is commonly used for side effects such as fetching data or setting up subscriptions.",
code: "import { useEffect } from 'react';\n\nuseEffect(() => {\n  console.log('Component mounted');\n}, []);",
},
],
},
{
id: "java",
title: "Java",
color: "#E76F00",
description: "Explore the basics of object-oriented programming.",
sections: [
{
heading: "1. What is Java?",
text: "Java is a general-purpose, class-based programming language. Java programs commonly run on the Java Virtual Machine (JVM).",
code: 'class Main {\n    public static void main(String[] args) {\n        System.out.println("Hello, World!");\n    }\n}',
},
{
heading: "2. Variables and Data Types",
text: "Java is statically typed, so variables have declared types. Common types include int, double, char, boolean, and String.",
code: 'int age = 22;\ndouble price = 99.5;\nchar grade = \'A\';\nboolean passed = true;\nString name = "Vijay";',
},
{
heading: "3. Conditions and Loops",
text: "if and else control decisions. for and while loops repeat instructions.",
code: "int number = 6;\n\nif (number % 2 == 0) {\n    System.out.println(\"Even\");\n} else {\n    System.out.println(\"Odd\");\n}",
},
{
heading: "4. Classes and Objects",
text: "A class defines the structure and behavior of objects. An object is an instance of a class.",
code: 'class Student {\n    String name = "Vijay";\n\n    void display() {\n        System.out.println(name);\n    }\n}',
},
{
heading: "5. Methods and OOP",
text: "Methods contain reusable behavior. The four commonly taught OOP principles are encapsulation, inheritance, polymorphism, and abstraction.",
code: "static int add(int a, int b) {\n    return a + b;\n}\n\n// Call the method\nint result = add(5, 3);",
},
],
},
{
id: "javascript",
title: "JavaScript",
color: "#D6A000",
description: "Learn the language used to make websites interactive.",
sections: [
{
heading: "1. What is JavaScript?",
text: "JavaScript is a programming language used to create interactive websites. It can also run on servers through environments such as Node.js.",
code: "console.log('Hello, World!');",
},
{
heading: "2. Variables and Data Types",
text: "Use let for values that may change and const for bindings that should not be reassigned. Common values include strings, numbers, booleans, arrays, objects, and undefined.",
code: "let age = 22;\nconst name = 'Vijay';\nlet isStudent = true;",
},
{
heading: "3. Conditions and Loops",
text: "Conditions make decisions, and loops repeat instructions.",
code: "const marks = 75;\n\nif (marks >= 35) {\n  console.log('Pass');\n} else {\n  console.log('Fail');\n}",
},
{
heading: "4. Functions and Arrays",
text: "Functions package reusable logic. Arrays store ordered collections of values.",
code: "function add(a, b) {\n  return a + b;\n}\n\nconst numbers = [10, 20, 30];\nconsole.log(add(numbers[0], numbers[1]));",
},
{
heading: "5. Objects and the DOM",
text: "Objects group related information into properties. The Document Object Model (DOM) lets JavaScript access and change webpage elements.",
code: "const student = {\n  name: 'Vijay',\n  age: 22\n};\n\n// Change a webpage heading\n// document.querySelector('h1').textContent = student.name;",
},],},
];

export default studyMaterials;