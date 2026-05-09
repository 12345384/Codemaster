export interface Lesson {
  id: string;
  title: string;
  duration: string;
  type: 'video' | 'exercise' | 'quiz' | 'project';
  content: string;
  code?: string;
  challenge?: string;
}

export interface Module {
  id: string;
  title: string;
  description: string;
  lessons: Lesson[];
}

export interface Course {
  id: string;
  title: string;
  description: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  duration: string;
  totalLessons: number;
  color: string;
  gradient: string;
  icon: string;
  modules: Module[];
}

export const courses: Course[] = [
  {
    id: 'html-css',
    title: 'HTML & CSS Fundamentals',
    description: 'Master the building blocks of the web. Learn HTML structure and CSS styling from scratch.',
    level: 'Beginner',
    duration: '4 weeks',
    totalLessons: 24,
    color: 'blue',
    gradient: 'from-blue-500 to-cyan-500',
    icon: '🌐',
    modules: [
      {
        id: 'html-basics',
        title: 'HTML Basics',
        description: 'Learn the fundamental structure of HTML documents',
        lessons: [
          {
            id: 'intro-html',
            title: 'Introduction to HTML',
            duration: '10 min',
            type: 'video',
            content: `# Introduction to HTML

HTML (HyperText Markup Language) is the standard markup language for creating web pages. It describes the structure of a web page using elements and tags.

## What You'll Learn
- What HTML is and how it works
- The basic structure of an HTML document
- Common HTML elements

## The Basics

HTML uses **tags** to define elements. Tags come in pairs: opening and closing tags.

\`\`\`html
<tagname>Content goes here</tagname>
\`\`\`

### Your First HTML Page

Every HTML page starts with a basic structure:

\`\`\`html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>My First Page</title>
</head>
<body>
    <h1>Hello, World!</h1>
    <p>This is my first web page!</p>
</body>
</html>
\`\`\`

## Key Elements
- \`<!DOCTYPE html>\` - Declares the document type
- \`<html>\` - The root element
- \`<head>\` - Contains meta information
- \`<body>\` - Contains visible content`,
            code: `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>My First Page</title>
</head>
<body>
    <h1>Hello, World!</h1>
    <p>This is my first web page!</p>
</body>
</html>`,
          },
          {
            id: 'html-elements',
            title: 'HTML Elements & Tags',
            duration: '15 min',
            type: 'video',
            content: `# HTML Elements & Tags

HTML elements are the building blocks of HTML pages. An element typically consists of an opening tag, content, and a closing tag.

## Common HTML Elements

### Headings
HTML has 6 levels of headings:

\`\`\`html
<h1>Largest Heading</h1>
<h2>Second Largest</h2>
<h3>Third Largest</h3>
<h4>Fourth</h4>
<h5>Fifth</h5>
<h6>Smallest Heading</h6>
\`\`\`

### Paragraphs
\`\`\`html
<p>This is a paragraph of text.</p>
<p>This is another paragraph.</p>
\`\`\`

### Links
\`\`\`html
<a href="https://example.com">Click here</a>
\`\`\`

### Images
\`\`\`html
<img src="image.jpg" alt="Description of image">
\`\`\`

### Lists
**Unordered List:**
\`\`\`html
<ul>
    <li>Item 1</li>
    <li>Item 2</li>
    <li>Item 3</li>
</ul>
\`\`\`

**Ordered List:**
\`\`\`html
<ol>
    <li>First item</li>
    <li>Second item</li>
    <li>Third item</li>
</ol>
\`\`\``,
            code: `<h1>My Favorite Languages</h1>

<h2>Programming Languages</h2>
<ul>
    <li>JavaScript</li>
    <li>Python</li>
    <li>Java</li>
</ul>

<h2>Why I Like Them</h2>
<ol>
    <li>They are versatile</li>
    <li>Great communities</li>
    <li>Fun to learn</li>
</ol>

<p>Visit <a href="https://developer.mozilla.org">MDN</a> to learn more!</p>`,
          },
          {
            id: 'html-quiz',
            title: 'HTML Basics Quiz',
            duration: '5 min',
            type: 'quiz',
            content: `# Quiz: HTML Basics

Test your knowledge of HTML fundamentals!`,
            challenge: 'quiz-html-basics',
          },
          {
            id: 'html-project',
            title: 'Project: Build a Profile Card',
            duration: '20 min',
            type: 'project',
            content: `# Project: Build a Profile Card

Create a profile card using the HTML elements you've learned.

## Requirements
1. Use appropriate headings
2. Add an image placeholder
3. Include a list of skills
4. Add a link to social media

## Starter Code
\`\`\`html
<!DOCTYPE html>
<html>
<head>
    <title>My Profile</title>
</head>
<body>
    <!-- Add your profile card here -->
</body>
</html>
\`\`\`

## Solution Structure
- \`<h1>\` for name
- \`<img>\` for profile picture
- \`<p>\` for bio
- \`<ul>\` for skills
- \`<a>\` for social link`,
            code: `<!DOCTYPE html>
<html lang="en">
<head>
    <title>Profile Card</title>
</head>
<body>
    <h1>John Doe</h1>
    <img src="https://via.placeholder.com/150" alt="Profile Photo">
    <p>Web Developer & Coffee Enthusiast</p>
    
    <h2>Skills</h2>
    <ul>
        <li>HTML</li>
        <li>CSS</li>
        <li>JavaScript</li>
    </ul>
    
    <h2>Contact</h2>
    <a href="https://twitter.com">Twitter</a>
</body>
</html>`,
          },
        ],
      },
      {
        id: 'css-basics',
        title: 'CSS Fundamentals',
        description: 'Learn how to style your HTML with CSS',
        lessons: [
          {
            id: 'intro-css',
            title: 'Introduction to CSS',
            duration: '12 min',
            type: 'video',
            content: `# Introduction to CSS

CSS (Cascading Style Sheets) is used to style and layout web pages. It controls colors, fonts, spacing, and positioning.

## Why CSS?
- Separates content (HTML) from presentation
- Consistent styling across multiple pages
- Easier maintenance

## Three Ways to Add CSS

### 1. Inline Styles
\`\`\`html
<p style="color: blue;">Blue text</p>
\`\`\`

### 2. Internal Stylesheet
\`\`\`html
<head>
    <style>
        p { color: blue; }
    </style>
</head>
\`\`\`

### 3. External Stylesheet (Recommended)
\`\`\`html
<head>
    <link rel="stylesheet" href="styles.css">
</head>
\`\`\`

## CSS Syntax
\`\`\`css
selector {
    property: value;
}
\`\`\`

Example:
\`\`\`css
h1 {
    color: navy;
    font-size: 32px;
}
\`\`\``,
            code: `<style>
    body {
        font-family: Arial, sans-serif;
        margin: 20px;
    }
    
    h1 {
        color: #333;
        text-align: center;
    }
    
    p {
        color: #666;
        line-height: 1.6;
    }
</style>

<h1>My Styled Page</h1>
<p>This page has been styled with CSS!</p>`,
          },
          {
            id: 'css-selectors',
            title: 'CSS Selectors',
            duration: '15 min',
            type: 'video',
            content: `# CSS Selectors

Selectors define which elements a set of CSS rules applies to.

## Basic Selectors

### Element Selector
\`\`\`css
p {
    color: red;
}
\`\`\`

### Class Selector
\`\`\`html
<p class="highlight">Highlighted text</p>
\`\`\`
\`\`\`css
.highlight {
    background-color: yellow;
}
\`\`\`

### ID Selector
\`\`\`html
<div id="header">Header</div>
\`\`\`
\`\`\`css
#header {
    background-color: blue;
}
\`\`\`

## Combinator Selectors

### Descendant Selector
\`\`\`css
div p {
    /* All p inside div */
}
\`\`\`

### Child Selector
\`\`\`css
div > p {
    /* Direct child p of div */
}
\`\`\`

### Sibling Selector
\`\`\`css
h1 + p {
    /* p immediately after h1 */
}
\`\`\``,
            code: `<style>
    .container {
        max-width: 800px;
        margin: 0 auto;
        padding: 20px;
    }
    
    .card {
        border: 1px solid #ddd;
        border-radius: 8px;
        padding: 20px;
        margin-bottom: 10px;
    }
    
    .card-title {
        color: #333;
        margin-bottom: 10px;
    }
    
    .card-text {
        color: #666;
    }
    
    #main-header {
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        color: white;
        padding: 20px;
        border-radius: 8px;
    }
</style>

<div class="container">
    <h1 id="main-header">Welcome to CSS</h1>
    
    <div class="card">
        <h2 class="card-title">Card Title</h2>
        <p class="card-text">This is some card content.</p>
    </div>
</div>`,
          },
          {
            id: 'css-box-model',
            title: 'The Box Model',
            duration: '18 min',
            type: 'video',
            content: `# The CSS Box Model

Every HTML element is a rectangular box. The box model describes the spacing around these elements.

## Box Model Components

1. **Content** - The actual content of the element
2. **Padding** - Space between content and border
3. **Border** - The border around the padding
4. **Margin** - Space outside the border

## Visual Representation
\`\`\`
┌─────────────────────────┐
│        Margin           │
│  ┌───────────────────┐  │
│  │     Border        │  │
│  │  ┌─────────────┐  │  │
│  │  │   Padding   │  │  │
│  │  │  ┌───────┐  │  │  │
│  │  │  │Content│  │  │  │
│  │  │  └───────┘  │  │  │
│  │  └─────────────┘  │  │
│  └───────────────────┘  │
└─────────────────────────┘
\`\`\`

## CSS Properties
\`\`\`css
.element {
    width: 200px;
    padding: 20px;
    border: 2px solid black;
    margin: 10px;
    
    /* Total width: 200 + 20*2 + 2*2 + 10*2 = 264px */
}
\`\`\`

## Box-Sizing
\`\`\`css
/* Include padding and border in width */
box-sizing: border-box;
\`\`\``,
            code: `<style>
    * {
        box-sizing: border-box;
    }
    
    body {
        font-family: Arial, sans-serif;
        padding: 20px;
    }
    
    .box-model-demo {
        width: 200px;
        padding: 20px;
        border: 3px solid #333;
        margin: 15px;
        background-color: #e0f7fa;
    }
    
    .explanation {
        background: #fff3cd;
        padding: 15px;
        border-radius: 8px;
        margin-top: 20px;
    }
</style>

<div class="box-model-demo">
    This box has:
    <ul>
        <li>20px padding</li>
        <li>3px border</li>
        <li>15px margin</li>
    </ul>
</div>

<div class="explanation">
    <strong>Remember:</strong> Use <code>box-sizing: border-box</code> to make width include padding and border!
</div>`,
          },
          {
            id: 'css-exercise',
            title: 'Style a Web Page',
            duration: '25 min',
            type: 'exercise',
            content: `# Exercise: Style a Web Page

Apply CSS styling to create a beautiful page layout.

## Requirements
1. Style the heading with a custom color
2. Add padding and margin to elements
3. Style the buttons
4. Create a card layout

## Test Your Skills
Try to complete the exercise before viewing the solution!`,
            challenge: 'exercise-css-layout',
            code: `/* Style the body */
body {
    font-family: Arial, sans-serif;
    background-color: #f5f5f5;
    margin: 0;
    padding: 20px;
}

/* Style the header */
.header {
    background: linear-gradient(135deg, #667eea, #764ba2);
    color: white;
    padding: 40px;
    text-align: center;
    border-radius: 10px;
    margin-bottom: 30px;
}

/* Style the card */
.card {
    background: white;
    border-radius: 10px;
    padding: 25px;
    box-shadow: 0 2px 10px rgba(0,0,0,0.1);
    margin-bottom: 20px;
}

/* Style buttons */
.button {
    background-color: #667eea;
    color: white;
    border: none;
    padding: 12px 24px;
    border-radius: 6px;
    cursor: pointer;
    font-size: 16px;
}

.button:hover {
    background-color: #5a67d8;
}`,
          },
        ],
      },
    ],
  },
  {
    id: 'javascript',
    title: 'JavaScript Essentials',
    description: 'Learn programming with JavaScript - the language of the web.',
    level: 'Beginner',
    duration: '6 weeks',
    totalLessons: 32,
    color: 'amber',
    gradient: 'from-amber-500 to-orange-500',
    icon: '⚡',
    modules: [
      {
        id: 'js-basics',
        title: 'JavaScript Basics',
        description: 'Get started with JavaScript fundamentals',
        lessons: [
          {
            id: 'intro-js',
            title: 'Introduction to JavaScript',
            duration: '12 min',
            type: 'video',
            content: `# Introduction to JavaScript

JavaScript is a programming language that makes web pages interactive. It's one of the core technologies of the web alongside HTML and CSS.

## What Can JavaScript Do?
- Change HTML content dynamically
- Modify CSS styles
- Respond to user events
- Communicate with servers
- And much more!

## Your First JavaScript Code

\`\`\`javascript
// Display a message
console.log("Hello, World!");

// Alert the user
alert("Welcome to JavaScript!");

// Change HTML content
document.getElementById("demo").innerHTML = "Hello, JavaScript!";
\`\`\`

## JavaScript in HTML
\`\`\`html
<!DOCTYPE html>
<html>
<body>
    <h1 id="demo">Hello!</h1>
    
    <script>
        document.getElementById("demo").innerHTML = "JavaScript is fun!";
    </script>
</body>
</html>
\`\`\`

## Variables
Variables store data values:

\`\`\`javascript
// Different ways to declare variables
let name = "John";        // Can be changed
const age = 25;           // Cannot be changed
var oldWay = "avoid";     // Old way, avoid using
\`\`\``,
            code: `// Welcome to JavaScript!

// Variables
let playerName = "Hero";
const maxHealth = 100;
let currentHealth = 85;

// Display info
console.log("Player: " + playerName);
console.log("Health: " + currentHealth + "/" + maxHealth);

// Simple calculation
let damage = 25;
let newHealth = currentHealth - damage;

console.log("After taking " + damage + " damage:");
console.log("New health: " + newHealth);`,
          },
          {
            id: 'js-data-types',
            title: 'Data Types & Variables',
            duration: '18 min',
            type: 'video',
            content: `# Data Types & Variables

JavaScript has several data types for storing different kinds of information.

## Primitive Data Types

### 1. String
\`\`\`javascript
let name = "Alice";           // Double quotes
let greeting = 'Hello';       // Single quotes
let message = \`Hi \${name}\`; // Template literal
\`\`\`

### 2. Number
\`\`\`javascript
let age = 25;           // Integer
let price = 9.99;       // Decimal
let negative = -10;     // Negative number
\`\`\`

### 3. Boolean
\`\`\`javascript
let isRunning = true;
let isFinished = false;
\`\`\`

### 4. Undefined & Null
\`\`\`javascript
let x;                  // undefined (no value assigned)
let y = null;           // null (intentionally empty)
\`\`\`

## Type Checking
\`\`\`javascript
typeof "Hello"    // "string"
typeof 42         // "number"
typeof true       // "boolean"
\`\`\`

## Type Conversion
\`\`\`javascript
String(42)        // "42"
Number("42")      // 42
Boolean(1)        // true
\`\`\``,
            code: `// Working with different data types

// Strings
let firstName = "John";
let lastName = "Doe";
let fullName = firstName + " " + lastName;
console.log("Name: " + fullName);

// Numbers
let price = 19.99;
let quantity = 3;
let total = price * quantity;
console.log("Total: $" + total.toFixed(2));

// Booleans
let inStock = true;
let isOnSale = false;
console.log("Available: " + inStock);

// Type checking
console.log("Type of price: " + typeof price);
console.log("Type of name: " + typeof firstName);

// Template literals (modern way)
console.log(\`Hello, \${fullName}! Your total is $\${total}\`);`,
          },
          {
            id: 'js-operators',
            title: 'Operators & Expressions',
            duration: '15 min',
            type: 'video',
            content: `# Operators & Expressions

Operators perform operations on values and variables.

## Arithmetic Operators
\`\`\`javascript
let a = 10;
let b = 3;

a + b    // 13 (addition)
a - b    // 7  (subtraction)
a * b    // 30 (multiplication)
a / b    // 3.333... (division)
a % b    // 1  (modulus/remainder)
a ** b   // 1000 (exponentiation)
\`\`\`

## Comparison Operators
\`\`\`javascript
5 == "5"     // true  (loose equality)
5 === "5"    // false (strict equality)
5 != "5"     // false
5 !== "5"    // true
5 > 3        // true
5 < 3        // false
5 >= 5       // true
\`\`\`

## Logical Operators
\`\`\`javascript
true && true     // true  (AND)
true && false    // false
true || false    // true  (OR)
!true            // false (NOT)
\`\`\`

## Assignment Operators
\`\`\`javascript
let x = 10;    // x = 10
x += 5;        // x = x + 5 = 15
x -= 3;        // x = x - 3 = 12
x *= 2;        // x = x * 2 = 24
\`\`\``,
            code: `// Calculator Practice

let num1 = 15;
let num2 = 4;

// Arithmetic
console.log("Addition: " + (num1 + num2));
console.log("Subtraction: " + (num1 - num2));
console.log("Multiplication: " + (num1 * num2));
console.log("Division: " + (num1 / num2));
console.log("Remainder: " + (num1 % num2));

// Comparison
console.log("\\n--- Comparisons ---");
console.log(num1 + " > " + num2 + ": " + (num1 > num2));
console.log(num1 + " === 15: " + (num1 === 15));

// Practical example
let price = 49.99;
let taxRate = 0.08;
let tax = price * taxRate;
let total = price + tax;
console.log("\\n--- Shopping Cart ---");
console.log("Price: $" + price);
console.log("Tax (8%): $" + tax.toFixed(2));
console.log("Total: $" + total.toFixed(2));`,
          },
          {
            id: 'js-exercise-1',
            title: 'Practice: Variables & Operators',
            duration: '20 min',
            type: 'exercise',
            content: `# Practice Exercise: Variables & Operators

Put your knowledge into practice with these coding challenges!

## Challenge 1: Temperature Converter
Create variables to store temperatures and convert between Celsius and Fahrenheit.

## Challenge 2: Tip Calculator
Calculate the tip amount and total bill.

## Challenge 3: Age Calculator
Calculate someone's birth year based on their age.`,
            challenge: 'exercise-js-operators',
            code: `// Challenge 1: Temperature Converter
let celsius = 25;
let fahrenheit = (celsius * 9/5) + 32;
console.log(celsius + "°C = " + fahrenheit + "°F");

// Challenge 2: Tip Calculator
let billAmount = 85.50;
let tipPercentage = 0.18;
let tipAmount = billAmount * tipPercentage;
let totalBill = billAmount + tipAmount;
console.log("\\nBill: $" + billAmount);
console.log("Tip (18%): $" + tipAmount.toFixed(2));
console.log("Total: $" + totalBill.toFixed(2));

// Challenge 3: Age Calculator
let currentYear = 2024;
let age = 28;
let birthYear = currentYear - age;
console.log("\\nYou were born in: " + birthYear);`,
          },
        ],
      },
      {
        id: 'js-control-flow',
        title: 'Control Flow',
        description: 'Learn to control the flow of your programs',
        lessons: [
          {
            id: 'if-else',
            title: 'If/Else Statements',
            duration: '18 min',
            type: 'video',
            content: `# If/Else Statements

Conditional statements let your code make decisions and execute different code based on conditions.

## Basic If Statement
\`\`\`javascript
let temperature = 30;

if (temperature > 25) {
    console.log("It's hot outside!");
}
\`\`\`

## If/Else Statement
\`\`\`javascript
let age = 17;

if (age >= 18) {
    console.log("You can vote!");
} else {
    console.log("You're too young to vote.");
}
\`\`\`

## If/Else If/Else Chain
\`\`\`javascript
let score = 85;

if (score >= 90) {
    console.log("Grade: A");
} else if (score >= 80) {
    console.log("Grade: B");
} else if (score >= 70) {
    console.log("Grade: C");
} else if (score >= 60) {
    console.log("Grade: D");
} else {
    console.log("Grade: F");
}
\`\`\`

## Ternary Operator (Shorthand)
\`\`\`javascript
let age = 20;
let canVote = age >= 18 ? "Yes" : "No";
console.log("Can vote: " + canVote);
\`\`\``,
            code: `// Grade Calculator
let studentName = "Alice";
let score = 92;
let grade;

// Determine grade
if (score >= 90) {
    grade = "A";
} else if (score >= 80) {
    grade = "B";
} else if (score >= 70) {
    grade = "C";
} else if (score >= 60) {
    grade = "D";
} else {
    grade = "F";
}

console.log(studentName + "'s Grade: " + grade);

// Ternary operator example
let passStatus = score >= 60 ? "Pass" : "Fail";
console.log("Result: " + passStatus);

// Nested conditions
let day = "Saturday";
let isWeekend;

if (day === "Saturday" || day === "Sunday") {
    isWeekend = true;
    console.log("\\nIt's " + day + "! Time to relax!");
} else {
    isWeekend = false;
    console.log("\\nIt's " + day + "! Time to work!");
}`,
          },
          {
            id: 'loops',
            title: 'Loops',
            duration: '20 min',
            type: 'video',
            content: `# Loops

Loops repeat a block of code multiple times.

## For Loop
\`\`\`javascript
for (let i = 0; i < 5; i++) {
    console.log("Iteration: " + i);
}
// Output: 0, 1, 2, 3, 4
\`\`\`

## While Loop
\`\`\`javascript
let count = 0;
while (count < 5) {
    console.log("Count: " + count);
    count++;
}
\`\`\`

## Do...While Loop
\`\`\`javascript
let x = 0;
do {
    console.log("x = " + x);
    x++;
} while (x < 5);
\`\`\`

## Looping Through Arrays
\`\`\`javascript
let fruits = ["apple", "banana", "orange"];

// For loop
for (let i = 0; i < fruits.length; i++) {
    console.log(fruits[i]);
}

// For...of loop (modern)
for (let fruit of fruits) {
    console.log(fruit);
}

// forEach method
fruits.forEach(fruit => {
    console.log(fruit);
});
\`\`\``,
            code: `// Practice with Loops

// Counting with for loop
console.log("--- For Loop: Counting ---");
for (let i = 1; i <= 5; i++) {
    console.log("Count: " + i);
}

// Multiplication table
console.log("\\n--- Multiplication Table (5) ---");
let number = 5;
for (let i = 1; i <= 10; i++) {
    console.log(number + " x " + i + " = " + (number * i));
}

// Array iteration
console.log("\\n--- Looping Through Array ---");
let colors = ["red", "green", "blue", "yellow"];

for (let i = 0; i < colors.length; i++) {
    console.log((i + 1) + ". " + colors[i]);
}

// Sum of numbers
console.log("\\n--- Sum Calculator ---");
let sum = 0;
for (let i = 1; i <= 10; i++) {
    sum += i;
}
console.log("Sum of 1-10: " + sum);`,
          },
        ],
      },
    ],
  },
  {
    id: 'react',
    title: 'React Fundamentals',
    description: 'Build modern user interfaces with React, the most popular UI library.',
    level: 'Intermediate',
    duration: '8 weeks',
    totalLessons: 36,
    color: 'cyan',
    gradient: 'from-cyan-500 to-blue-500',
    icon: '⚛️',
    modules: [
      {
        id: 'react-intro',
        title: 'Getting Started with React',
        description: 'Introduction to React and component-based architecture',
        lessons: [
          {
            id: 'what-is-react',
            title: 'What is React?',
            duration: '15 min',
            type: 'video',
            content: `# What is React?

React is a JavaScript library for building user interfaces, created by Facebook (now Meta).

## Key Concepts

### 1. Component-Based Architecture
React applications are built using **components** - reusable pieces of UI.

\`\`\`jsx
function Welcome() {
    return <h1>Hello, World!</h1>;
}
\`\`\`

### 2. JSX (JavaScript XML)
JSX lets you write HTML-like code in JavaScript:

\`\`\`jsx
const element = <h1>Hello, {name}!</h1>;
\`\`\`

### 3. Virtual DOM
React uses a virtual DOM for efficient updates.

### 4. One-Way Data Flow
Data flows down from parent to child components.

## Creating a React App
\`\`\`bash
npx create-react-app my-app
cd my-app
npm start
\`\`\`

## Project Structure
\`\`\`
my-app/
├── public/
├── src/
│   ├── App.js
│   ├── index.js
│   └── components/
└── package.json
\`\`\``,
            code: `// React Component Example

import React from 'react';

// Function Component
function App() {
    const name = "React Learner";
    
    return (
        <div className="App">
            <header>
                <h1>Welcome to React!</h1>
                <p>Hello, {name}!</p>
            </header>
            
            <main>
                <Card 
                    title="Learning React" 
                    description="Component-based UI library" 
                />
            </main>
        </div>
    );
}

// Child Component
function Card({ title, description }) {
    return (
        <div className="card">
            <h2>{title}</h2>
            <p>{description}</p>
        </div>
    );
}

export default App;`,
          },
          {
            id: 'components',
            title: 'Components & Props',
            duration: '20 min',
            type: 'video',
            content: `# Components & Props

Components are the building blocks of React applications. Props are how data flows between components.

## Creating Components

### Function Components (Modern)
\`\`\`jsx
function Greeting({ name }) {
    return <h1>Hello, {name}!</h1>;
}
\`\`\`

### Class Components (Legacy)
\`\`\`jsx
class Greeting extends React.Component {
    render() {
        return <h1>Hello, {this.props.name}!</h1>;
    }
}
\`\`\`

## Using Props
\`\`\`jsx
// Parent Component
function App() {
    return (
        <div>
            <Greeting name="Alice" />
            <Greeting name="Bob" />
        </div>
    );
}
\`\`\`

## Props Best Practices
1. Props are **read-only** - never modify them
2. Use **destructuring** for cleaner code
3. Set **default values** for optional props

\`\`\`jsx
function Button({ text = "Click me", onClick, color = "blue" }) {
    return (
        <button 
            style={{ backgroundColor: color }}
            onClick={onClick}
        >
            {text}
        </button>
    );
}
\`\`\``,
            code: `// Components & Props Practice

import React from 'react';

// UserProfile Component
function UserProfile({ name, email, avatar, role = "Student" }) {
    return (
        <div className="profile-card">
            <img src={avatar} alt={name} />
            <h2>{name}</h2>
            <p className="email">{email}</p>
            <span className="role-badge">{role}</span>
        </div>
    );
}

// UserList Component
function UserList({ users }) {
    return (
        <div className="user-list">
            {users.map((user, index) => (
                <UserProfile 
                    key={index}
                    name={user.name}
                    email={user.email}
                    avatar={user.avatar}
                    role={user.role}
                />
            ))}
        </div>
    );
}

// App Component
function App() {
    const users = [
        { name: "Alice", email: "alice@example.com", avatar: "👩", role: "Developer" },
        { name: "Bob", email: "bob@example.com", avatar: "👨", role: "Designer" },
        { name: "Carol", email: "carol@example.com", avatar: "👩‍💻", role: "Student" }
    ];
    
    return (
        <div>
            <h1>Our Team</h1>
            <UserList users={users} />
        </div>
    );
}

export default App;`,
          },
        ],
      },
    ],
  },
  {
    id: 'python',
    title: 'Python for Beginners',
    description: 'Start your programming journey with Python, the most beginner-friendly language.',
    level: 'Beginner',
    duration: '6 weeks',
    totalLessons: 28,
    color: 'emerald',
    gradient: 'from-emerald-500 to-teal-500',
    icon: '🐍',
    modules: [
      {
        id: 'python-intro',
        title: 'Python Fundamentals',
        description: 'Learn the basics of Python programming',
        lessons: [
          {
            id: 'intro-python',
            title: 'Getting Started with Python',
            duration: '15 min',
            type: 'video',
            content: `# Getting Started with Python

Python is a powerful, easy-to-learn programming language used by millions of developers worldwide.

## Why Python?
- **Simple syntax** - easy to read and write
- **Versatile** - web dev, data science, AI, automation
- **Large community** - lots of help available
- **High demand** - many job opportunities

## Your First Python Program

\`\`\`python
# This is a comment
print("Hello, World!")
\`\`\`

## Variables in Python

\`\`\`python
# Different data types
name = "Alice"          # String
age = 25               # Integer
height = 5.6           # Float
is_student = True      # Boolean

print(f"Name: {name}")
print(f"Age: {age}")
\`\`\`

## Input and Output

\`\`\`python
# Get input from user
name = input("What is your name? ")
print(f"Hello, {name}!")
\`\`\``,
            code: `# Welcome to Python!

# Variables
name = "Python Learner"
year = 2024
is_coding = True

# Print statements
print("Welcome to Python!")
print(f"Hello, {name}!")
print(f"Current year: {year}")

# Simple calculation
hours_per_day = 2
days_per_week = 5
total_hours = hours_per_day * days_per_week

print(f"\\nYou study {total_hours} hours per week!")

# Temperature conversion
celsius = 25
fahrenheit = (celsius * 9/5) + 32
print(f"\\n{celsius}°C = {fahrenheit}°F")`,
          },
          {
            id: 'python-control',
            title: 'Control Flow in Python',
            duration: '20 min',
            type: 'video',
            content: `# Control Flow in Python

Learn how to make decisions and repeat code with if/else and loops.

## If/Else Statements
\`\`\`python
age = 18

if age >= 18:
    print("You can vote!")
elif age >= 16:
    print("You can drive!")
else:
    print("You're too young!")
\`\`\`

## For Loops
\`\`\`python
# Loop through a range
for i in range(5):
    print(f"Count: {i}")

# Loop through a list
fruits = ["apple", "banana", "cherry"]
for fruit in fruits:
    print(fruit)
\`\`\`

## While Loops
\`\`\`python
count = 0
while count < 5:
    print(f"Count: {count}")
    count += 1
\`\`\`

## List Comprehensions
\`\`\`python
# Create a list of squares
squares = [x**2 for x in range(10)]
print(squares)  # [0, 1, 4, 9, 16, 25, 36, 49, 64, 81]
\`\`\``,
            code: `# Control Flow Practice

# Grade calculator
score = 85

if score >= 90:
    grade = "A"
elif score >= 80:
    grade = "B"
elif score >= 70:
    grade = "C"
elif score >= 60:
    grade = "D"
else:
    grade = "F"

print(f"Score: {score} -> Grade: {grade}")

# Even or odd checker
print("\\n--- Even/Odd Checker ---")
for num in range(1, 11):
    if num % 2 == 0:
        print(f"{num} is even")
    else:
        print(f"{num} is odd")

# Simple multiplication table
print("\\n--- Multiplication Table ---")
number = 7
for i in range(1, 6):
    result = number * i
    print(f"{number} x {i} = {result}")`,
          },
        ],
      },
    ],
  },
];

export function getCourseById(id: string): Course | undefined {
  return courses.find(course => course.id === id);
}

export function getLessonById(courseId: string, lessonId: string): { course: Course; module: Module; lesson: Lesson } | undefined {
  const course = getCourseById(courseId);
  if (!course) return undefined;
  
  for (const module of course.modules) {
    const lesson = module.lessons.find(l => l.id === lessonId);
    if (lesson) {
      return { course, module, lesson };
    }
  }
  
  return undefined;
}

export function getNextLesson(courseId: string, currentLessonId: string): { courseId: string; lessonId: string } | undefined {
  const course = getCourseById(courseId);
  if (!course) return undefined;
  
  let foundCurrent = false;
  
  for (const module of course.modules) {
    for (const lesson of module.lessons) {
      if (foundCurrent) {
        return { courseId, lessonId: lesson.id };
      }
      if (lesson.id === currentLessonId) {
        foundCurrent = true;
      }
    }
  }
  
  return undefined;
}
