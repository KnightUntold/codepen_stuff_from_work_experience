JavaScript

used to program the behaviour of a webpage

console.log() - function that writes into the console.

alert() - sends a popup to the website

// makes a comment

/* */ this makes a multi-line comment

document. - means the document of the webpage can add function onto it

document.getElementById(insert id from html code).textcontent - allows you to change the text content on the screen. (get element by id selects which element to change, .textcontent changes the text)

variables - held in var (lil oudated, can be changed to anything when the same variable name is declared again), let (more used, cannot be re-declared but value can be changed), const (a constant, can not be redeclared, value can not be changed) `${}` this is how you write a variable in a string

+ = addition, - = subraction * = multiplication, / = divide, == - equal to, === - identical too (including type), > = less than, < - greater than, != - not equal too, !== - not identical too

user input - window prompt (prompt() function) or html textbox (input with id in html, document.getelementbyid('htmlid').oneclick = function(){ username = document.getelementbyid('htmlid').value; console.log(username)})

user input is a string. number() function can turn different data types into numbers (integers and floats), string() turns a data type into a string, boolesn() makes it into a boolean (automatically true unless the variable is empty)

math - math is a built in object that provides a collection of properties and methods. (holds PI, round, floor (rounds down) ceil (rounds up), trunchate (trunc) gets rid of decimals, pow (multiplying to the power), sqrt (square root), log , sin, cos, tan, abs 9absolute value), sign, max (max value), min (min value),

if statements if(text here) { where the code goes}, has else, else if. can nest if statements.

ternary operators, shortcut to if{} and else{} statements, helps to assign a variable based on a condition. condition ? codeiftrue : codeiffalse;

let age = 21; let message = age >= 18 ? "you're an adult" : "you're a minor";
switch - can be an efficient replacement to many else if statements. switch, case, break, default. if you remove the break statements all cases after the inputted number/value will be outputted.

string methods: string methods allow you to manipulate and work with text (strings).

    .charAT(index here) - pulls out a selected character out of the code (using the index)
    .indexOf(character from var here) - tells you the first index number of a character in the string
    .lastindexOf(character from var here) - tells you the last index number of a character in the string
    .trim() - removes access whitespaces at the start and end of a string.
    .toUpperCase() - makes all the letters in a string uppercase
    .toLowerCase() - makes all the letters in a string lowercase
    .repeat(num of repeats here) - repeat a string
    .startsWith() - checks to see what a string starts with. (stores in a boolean)
    .endsWith() - checks to see what a string ends with. (stores in a boolean)
    .includes() - checks to see if a string contains a certain character (stores in a boolean)
    .replaceall() - can replace all of a character with another character
    .padstart() - how many characters long a string should be by padding the start of a string with a selected character until its th correct length
    .padend() - padstart but at the end

string slicing - creating a substring from a portion of another string. var.slice(start index, end index)

method chaining - calling one method after another in 1 continuous line of code.

logical operators - AND = &&, OR = ||, NOT = !

= assignment operator, == comparison operator (compares if values are equal), === strict equality operator (compares if values & datatypes are equal), != inequality operator, !== strict inequality operator.

while loops - repeat some code while some condition is true. a do while loop, puts the while loop after a do value so the user would have to complete something before it is put through the while loop

for loop - repeat some code for a limited amount of time

function - a section of reusable code. declare code once, use it whenever you want. call the function to execute the code.

arrays - a variable like structure that can store more then 1 value (list). var with [] is an array

array methods

    .push() - pushs an element to the end. (adds one)
    .pop() - removes the last element.
    .unshift() - adds an element to the front of the page.
    .shift() - removes an element from the beginning.
    .length - gives the length of an array.
    .indexOf() - gives you the index of a certain item in the array.
    .sort() - puts the elements in the array in alphabetical order
    .reverse() - with .sort it puts the array elements in reverse alphabetical order

2D arrays - multi-dimensional array that stores a matrix of data in rows and columns. useful for games, spreadsheets or representing images. var = [[1,2,3], [4,5,6], [7,8,9]] 2d array is like arrays in an array. to change a value in a 2D array, you var[row index][column index] = newvalue

spread operator - represented as: ... it allows an iterable (eg. array, string) to be expanded into seperate elements (unpacks the elements). it spreads the array into different elements and combines elements together so the it can be easiy used in things like math funcrtions.

rest parameters - (...rest) allows a function to work with a variable number of arguments by bundling them into an array. opposite of a spread operator. get your variables and put the rest parameters into a function and when you call the function, put the variables you want in the parameter into its arguments.

spread = expands an array into seperate elements.

rest = bundles seperate elements into an array.

callbacks - a function that is passed as an argument to another function. they are used to handle asynchronous operations: reading files, network requests, interacting with databases. tells javascript 'hey when you're done, do this next.'

data transformation array methods

    .forEach() - used to iterate (loop through) the elements of an array and apply a specified function (callback) for each element. array.forEach(callback)
    .map() - accepts a callback and applies that function to each element of an array, then return a new array.
    .filter() - creates a new array by filtering out elements.
    .reduce() - reduce the elements of an array to a single value.

function declaration = defining a resusable block of ocde that performs a specific task. function name(){}

function expressions = a way to define functions as values or variables. treating a function like a value.

arrow functions = a concise way to write function expressions. good for simple functions that you use only once (parameters) => some code

object = a collection of related properties and/or methods. can represent real world objects (people, products, places) objects = {key:value, function()}

this = reference to the object where THIS is used (the object depends on the immediate context) person.name = this.name (doesn't work with arrow functions)

constructors - special methods for defining the properties and methods of objects.

class - (ES6 Feature) provides a more structured and cleaner way to work with objects compared to traditional constructor functions ex. static keyword, encapsulation, inheritance.

static - keyword that defines properties or methods that belong to a class itself rather than belong to a class itself rather than the objects created from that class (class owns anything static, not the objects)

inheritance - allows a new class to inherit properties and methods from an existing class (parent -> child) helps with code reusability. class (child) extends (parent)

super - keyword used in classes to call the constructor or access the properties and methods of a parent (superclass) this = this object super = the parent super()

getter = special method that makes a property readable
setter = special method that makes a property writable
validate and modify a value when reading/writing a property

destructuring - extract values from arrays and objects, then assign them to variables in a convenient way.
[] to perform array destructuring
{} to perform object destructuring

nested objects = objects inside of other objects. allows you to represent more complex data structures child object is enclosed by a parent object
person{address{}, contactinfo{}}
Shoppingcart{keyboard{}, mouse{}, Monitor{}}

array of objects - will work on later

sort() - used to sort elements of an array in place. sorts elements as strings in lexicographic order, not alphabetical. lexicograohic = alphabet + numbers + symbols) as strings

shuffle an array - use the fisher-yates algorithm to shuffle an array

date objects - objects that values that can represent dates and times. these date objects can be changed and formatted

closure - a function defined inside of another function, the inner function has access to the variables and scpoe of the outer function. allow for private variables and state maintenance used frequently in JS frameworks: react, vue, angular

settimeout() - function in javascript that allows to schedule the execution of a function after an amount of time (milliseconds) times are approximate (varies based on the workload of the javacript runtimecenv. setTimeout(callback, delay) clearTimeout(timeoutid) = can cancel a timeout before it triggers

time - console.time() - tool that allows you to measure the time it takes for a section of code or process to execute great for ientifying performance "bottlenecks"
console.time("label");
console.timeEnd("label");

currency - .toLocaleString() = returns a string with a language sensitive representation of a number.
Int1.numberFormat()
number.toLocaleString("locale", {options});
"locale" = specify the language (undefined = default set in browser)
"options" = object with formatting options

ES6 modules - an external file that contains reusable code that can be imported into other javascript files. write reusable code for many different apps. can contain variables, classes, functions ... and more introduced as part of ECMAScript 2015 update import {function/s name/s} from 'filename';

asynchronous vs symchronous:
asynchronous = allows multiple operations to be performed concurrently without waiting. Doesn't block the execution flow and allows the program to continue (I/O operations, network requests, fetching data) Handled with: callbacks, promises, async/await.
synchronous = executes line by line consecutively in a sequential manner code that waits for an operation to complete.

error handling: error = an object that is created to represent a problem that occurs. occur often with user input or establishing a connection.
try {} - encloses code that might potentially cuase an error.
catch {} - catch and handle any thrown errors from try {}
finally {} - (optional) always executes. used mostly for lean up ex. close files, close connections, release resources

DOM = document object model
object{} that represents the page you see in thev wb browser and provides you with an API to interact with it. web browser constructs the DOM when it loads an HTML document, and structures all the elements in a tree-like representation. Javascript can access the DOM to dynamically change the content, tructure, and style of a webpage.

element selectors - methods used to target and manipulate HTML elements. they allow you to select one or multiple html elements from the DOM.

    document.getElementById() - returns: element or null
    document.getElementsClassName() - returns: HTML collection
    document.getElementsByTagName() - returns: HTML collection
    document.querySelector() - returns: element or null
    document.querySelectorAll() - returns: nodelist

Dom navigation - the process of navigating through the structure of an html document using javascript.

    .firstElementChild - takes the first element (child) of a property (eg a list)
    .lastElementChild - takes the last element (child) of a property (eg a list)
    .nextElementSibling - takes an element and takes the property of its next sibling (the one below it)
    .previousElementSibling - takes an element and takes the property of its previous sibling (the one above it)
    .parentElement - takes an elements (child) parent
    .children - takes the elements (children) of the parent element.

add/change html - to add and change the element there are 3 elements.
Step 1. create the element
Step 2. add attributes/ properties
Step 3. append element to DOM.

mouse events - eventListener - listens for specific evenrs to create interactive webpages. events: click, mouseover, mouseout
.addEventListener(event, callback or different types of functions);

key events - eventlistener - listens for specific events to create interactive webpages. events: keydown (pressing a key), keyup (releasing a key)

hide/show html - img.style.display

nodelists - static collection of HTML elements by (id, class, element). can be created using querySelectorAll() Similar to an array, but no (map, filter, reduce) Nodelist won't update to automatically reflect changes.

classlist - Element property in javascript used to interact with an element's list of classes (CSS classes) allows you to make reusable classes for many elements across your webpage. - add() -remove() - toggle(remove if present, add if not) - replace(oldClass, newClass) - contains()

callback hell - situation in javascript where callbacks are nested within other callbacks to the old pattern to handle asynchronous functions. Use promises + async/await to avoid callback hell.

promises - An object that manages asynchronous operations. Wrap a promise object around {astnchronous code} "i promise to return a value" PENDING -> RESOLVED or REJECTED new Promise((resolve, reject) => {asynchronous code})

async/await - async: makes a function that returns a promise. await: makes an async function wait for a promise. Allows you write asynchronous code in a symchronous manner. Async doesnt have resolve or reject parameters, everything after await is placed in an event queue.

JSON - (javascript object notation) data-interchange format. Used for exchanging data between a server and a web application. JSON files {key:value} or [value1, value2, value3] JSON.stringify() = converts a JS object to a JSON string. JSON.parse() = converts a JSON string to a js object.

cookies - a small text file stored on your computer used to remember information about the user saved in name=value pairs

fetch - function used for making HTTP requests to fetch resources. (JSON style data, images, files) Simplifies asynchronous data fetching in javascript and used for interacting with APIs to retrieve and send data asynchronously over the web. fetch(url, {options})
jQuery

jQuery is an extension for javascript that makes compatibility across browsers and adding certain functionality easier. It isnt really used that prominantly today as browsers are more similar and the functionality that jquery adds is being integrated into normal javascript. It is still good to learn at least the basics though as it is still on millions of active webpages

called like a function jQuery() or $()

different things you can add onto jQuery can be stacked after eachother.

.hide()

.show()

.slideDown(time in milliseconds)

.slideUp(time in milliseconds)

.fadeIn(time in milliseconds)

.fadeDown(time in milliseconds)

.delay(time in milliseconds)

.text(textvar or text itself )
.html(textvar or text itself) (runs it in html)

.val()