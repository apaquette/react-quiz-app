
const questions = [
    {
        id: 'js-q1',
        text: 'Which statement correctly describes the difference between let and const?',
        answers: [
            'Variables declared with let can be reassigned, while variables declared with const cannot.',
            'Variables declared with const can be reassigned, while variables declared with let cannot.',
            'Variables declared with let are globally scoped, while variables declared with const are locally scoped.',
            'Variables declared with const can only store primitive values.',
        ],
    },
    {
        id: 'js-q2',
        text: 'What does the strict equality operator (===) do?',
        answers: [
            'Compares two values without performing type coercion.',
            'Compares two values after converting them to the same type.',
            'Checks whether two variables reference the same memory location in every case.',
            'Assigns a value to a variable and checks whether the assignment succeeded.',
        ],
    },
    {
        id: 'js-q3',
        text: 'What does the JavaScript Array.map() method return?',
        answers: [
            'A new array containing the results of calling a function on every element.',
            'A new array containing only elements that satisfy a condition.',
            'The first element that satisfies a specified condition.',
            'The original array with its elements sorted.',
        ],
    },
    {
        id: 'js-q4',
        text: 'What is the purpose of the Array.filter() method?',
        answers: [
            'Creates a new array containing elements that satisfy a specified condition.',
            'Transforms every element in an array into a new value.',
            'Combines all elements in an array into a single result.',
            'Finds the index of the first matching element in an array.',
        ],
    },
    {
        id: 'js-q5',
        text: 'What is a closure in JavaScript?',
        answers: [
            'A function that retains access to variables from its surrounding lexical scope.',
            'A function that can only be executed once.',
            'A function that automatically executes when a variable changes.',
            'A function that prevents its variables from being modified.',
        ],
    },
    {
        id: 'js-q6',
        text: 'What does object destructuring allow you to do?',
        answers: [
            'Extract properties from an object into individual variables.',
            'Convert an object into a JSON string.',
            'Remove properties from an object without modifying the original.',
            'Merge two objects into a single object.',
        ],
    },
    {
        id: 'js-q7',
        text: 'What does the spread syntax do in the expression [...numbers], assuming numbers is an array?',
        answers: [
            'Creates a shallow copy of the array.',
            'Creates a deep copy of the array and all nested objects.',
            'Converts the array into a comma-separated string.',
            'Removes duplicate values from the array.',
        ],
    },
    {
        id: 'js-q8',
        text: 'What does declaring a function with the async keyword guarantee?',
        answers: [
            'The function always returns a Promise.',
            'The function executes entirely on a separate thread.',
            'The function cannot throw exceptions.',
            'The function automatically waits for every Promise created inside it.',
        ],
    },
    {
        id: 'js-q9',
        text: 'What does the await keyword do when used inside an async function?',
        answers: [
            'Pauses execution of the surrounding async function until a Promise settles.',
            'Blocks the JavaScript main thread until a Promise settles.',
            'Immediately returns the resolved value of every Promise in the application.',
            'Converts a synchronous function into an asynchronous function.',
        ],
    },
    {
        id: 'js-q10',
        text: 'What is the purpose of a try...catch statement?',
        answers: [
            'Executes code while providing a way to handle exceptions.',
            'Repeats a block of code until an exception occurs.',
            'Prevents exceptions from being thrown inside a function.',
            'Automatically retries operations that return rejected Promises.',
        ],
    },
];

const javascriptQuiz = {
    id: 'javascript-fundamentals',
    title: 'JavaScript Fundamentals',
    description: 'Test your knowledge of JavaScript.',
    questions
};

export default javascriptQuiz;