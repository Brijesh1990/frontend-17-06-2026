
1. Reverse a String

Write a JavaScript function to reverse a given string without using the built-in reverse() method.

Input:

javascript
"JavaScript"


Expected Output:

javascript
"tpircSavaJ"

2. Find the Second Largest Number

Write a function to find the second-largest unique number in an array without using sort().

Input:

javascript
[10, 25, 45, 30, 45, 15]


Expected Output:

javascript
30

3. Remove Duplicate Elements

Write a function to remove duplicate values from an array without modifying the original array.

Input:

javascript
[1, 2, 3, 2, 4, 1, 5]


Expected Output:

javascript
[1, 2, 3, 4, 5]

4. Find Missing Numbers

Write a function to find all missing numbers between the minimum and maximum values in an array.

Input:

javascript
[1, 2, 4, 6, 8]


Expected Output:

javascript
[3, 5, 7]

5. Count Character Frequency

Write a function to count the frequency of every character in a string.

Input:

javascript
"javascript"


Expected Output:

javascript
{
  j: 1,
  a: 2,
  v: 1,
  s: 1,
  c: 1,
  r: 1,
  i: 1,
  p: 1,
  t: 1
}

6. Check Palindrome

Write a function to check whether a given string is a palindrome.

Input:

javascript
"madam"


Expected Output:

javascript
true

7. Find the First Non-Repeating Character

Write a function to find the first character that appears only once in a string.

Input:

javascript
"javascript"


Expected Output:

javascript
"j"

8. Flatten a Nested Array

Write a function to convert a deeply nested array into a single-level array without using flat(Infinity).

Input:

javascript
[1, [2, [3, 4], 5], [6, 7]]


Expected Output:

javascript
[1, 2, 3, 4, 5, 6, 7]

9. Find the Largest Word in a String

Write a function to find the longest word in a given sentence.

Input:

javascript
"I am learning JavaScript programming"


Expected Output:

javascript
"programming"

10. Sort an Array Without sort()

Write a function to sort an array of numbers in ascending order without using the built-in sort() method.

Input:

javascript
[45, 12, 89, 23, 5]


Expected Output:

javascript
[5, 12, 23, 45, 89]

11. Find Common Elements Between Two Arrays

Write a function to find common unique elements between two arrays.

Input:

javascript
[1, 2, 3, 4, 5]
[3, 4, 5, 6, 7]


Expected Output:

javascript
[3, 4, 5]

12. Group Objects by Department

Write a function to group employees based on their department.

Input:

javascript
const employees = [
  { name: "Amit", department: "IT" },
  { name: "Rahul", department: "HR" },
  { name: "Priya", department: "IT" },
  { name: "Neha", department: "HR" }
];


Expected Output:

javascript
{
  IT: [
    { name: "Amit", department: "IT" },
    { name: "Priya", department: "IT" }
  ],
  HR: [
    { name: "Rahul", department: "HR" },
    { name: "Neha", department: "HR" }
  ]
}

13. Find the Most Frequent Element

Write a function to find the element that appears most frequently in an array.

Input:

javascript
[1, 2, 3, 2, 4, 2, 5, 3]


Expected Output:

javascript
2

14. Implement Custom map()

Create your own implementation of the JavaScript map() method without using the built-in map() method.

Input:

javascript
[1, 2, 3, 4]


Expected Output:

javascript
[2, 4, 6, 8]


Assume the callback doubles each element.

15. Implement Custom filter()

Create your own implementation of the JavaScript filter() method without using the built-in filter() method.

Input:

javascript
[10, 15, 20, 25, 30]


Expected Output:

javascript
[10, 20, 30]


Return only even numbers.

16. Implement Custom reduce()

Create your own implementation of the JavaScript reduce() method without using the built-in reduce() method.

Input:

javascript
[10, 20, 30, 40]


Expected Output:

javascript
100


Calculate the sum of all elements.

17. Deep Clone an Object

Write a function to create a deep copy of a nested JavaScript object without modifying the original object.

Input:

javascript
const user = {
  name: "Amit",
  address: {
    city: "Ahmedabad",
    country: "India"
  }
};


Task: Create a deep clone and modify the cloned object's city to "Surat". The original object must remain unchanged.

18. Implement Debounce

Create a debounce function that delays execution until the user stops triggering an event for 500 milliseconds.

Task: Use it to optimize a search input that makes API requests while typing.

19. Implement Throttle

Create a throttle function that allows a function to execute at most once every 1000 milliseconds.

Task: Use it to optimize a window scroll event.

20. Implement a Promise-Based Delay

Write an asynchronous delay function using Promise and setTimeout().

Input:

javascript
console.log("Start");

await delay(2000);

console.log("End");


Expected Output:

The word "Start" should print immediately, and "End" should print after 2 seconds.

21. Fetch Multiple APIs Simultaneously

Write an asynchronous function that fetches user, product, and order information from three different APIs simultaneously using Promise.all().

Task:

Fetch all three APIs simultaneously.
Return all three responses.
Handle errors properly if any request fails.
22. Implement an API Retry Function

Write an asynchronous function that retries a failed API request up to three times.

Task:

Accept an API function as an argument.
Retry when the request fails.
Wait 1 second between attempts.
Return the successful response.
Throw an error after all attempts fail.
23. Create a Shopping Cart

Create a shopping cart using JavaScript.

Task:

Add products to the cart.
Remove products from the cart.
Update product quantities.
Calculate the total price.
Apply a 10% discount if the total exceeds ₹5,000.

Sample Products:

javascript
[
  { id: 1, name: "Laptop", price: 40000, quantity: 1 },
  { id: 2, name: "Mouse", price: 500, quantity: 2 }
]

24. Create a Todo List Application

Build a todo list application using HTML, CSS, and JavaScript.

Task:

Add a new task.
Delete a task.
Mark a task as completed.
Edit an existing task.
Filter tasks by All, Completed, and Pending.
Store tasks in localStorage so they remain after refreshing the page.
25. Create an Employee Management System

Build an employee management system using JavaScript.

Task:

Add new employees.
Edit employee details.
Delete employees.
Search employees by name.
Filter employees by department.
Sort employees by salary.
Calculate the average salary.
Display employee details dynamically in an HTML table.

Sample Employee Data:

javascript
const employees = [
  {
    id: 1,
    name: "Amit",
    department: "IT",
    salary: 50000
  },
  {
    id: 2,
    name: "Priya",
    department: "HR",
    salary: 40000
  },
  {
    id: 3,
    name: "Rahul",
    department: "IT",
    salary: 60000
  }
];


End of JavaScript Task-Based Questions

Total Questions: 25
Topics: JavaScript Fundamentals, Strings, Arrays, Objects, ES6+, Higher-Order Functions, Promises, Async/Await, DOM Manipulation, API Handling, and Real-World Projects.