PHP

used to make interactive/dynamic webpages

PHP is a server-side scripting language used to build dynamic web-pages. It's used on 70% of webpages.

starting php code: php code is started with "<(no space)?php `#code here ?>".

echo""; is print everything will be on the same line, multiple lines of echo will all appear on the same line, to make a new line add a br tag from html at the end.

// this is to start a comment /* */ multiline (same as javascript). YOU CAN put html, css, javascript in a php file if you want too.

variables - $varname is how you declare a variable. you can only do string literals in "" quotes. by putting the var in {} to use certain symbols like $ in your output, you need to predecide it with a \ so that php doesnt get confused. for boolean variables, true is outputted as a 1 and false is outputted as nothing (not even a 0). null = no value

arithmetic operators: + - * / ** (this one is power) % Increment/decrement operators: ++ -- += number -= number

$_GET, $_POST are global variables used to collect data from a HTML form. the $_GET variable is like an array, it can get multiple pieces of data with the get variable any data that is sent over gets put the url which isnt as secure as $_POST which doesnt do that $_GET: not secure, char limit, bookmark is possible w/ values, GET requests are not cached, better for a search page. $_POST: data is packaged inside the body of the HTTP request, more secure, no data limit, cannot bookmark, requests are not cached, better for submitting credentials

math functions - abs() [absolute value], round(), floor(), ceil(), pow() [power to], sqrt() [square root], max() [gives highest value], min() [gives minimun value], pi(), rand() [random]

if statements is like javascript but elseif is 1 word no space

logical operators - &&: AND, ||: OR !: NOT

switches - switch() have case: inside, to break out of it put break. its a bit like using if statements but its more efficient. default: is like an else statement. date() function. put a number for the day of the week.

for loops - for(counter;stopping condition; operional statement){} toy can write up to 3 opertional statemnts seperated by semi-colons

while loops - while(condition){}

array() a list, cannot print (echo out?) the whole list within the array function. you would have to call their index. $foods = array("apple", "orange", "banana", "coconut"); echo $foods[0] = apple. you can use a foreach(){} loop to display all of them. array_push($varname, "item1", "item2" etc) is used to add onto an existing array. array_pop() will remove the last thing from your array. array_shift() removes the first thing from an array and shifts everything else over. array_reverse() reverses an arrays order but it needs a new variable name. count() function can tell you how many elements are in your array.

associative arrays - an array made of key => value pairs $arrayvar = array("key1"=>"value1", "key2"=>"value2" etc); echo $arrayvar = array("key1"); output: value1. to set a new value to a key: $arrayvar["key1"] ="newvalue1"; (this can also apply to adding new keys, just replace the existing key with a new one and assign the value as you would to change one). array_pop, shift will work as usual. array_keys() can display the keys in a new array variable. that also applies to array_values() with values instead of keys. array_flip() can flip the keys and values the other way round.

isset() function returns true if a variabke is declared and not null. empty() returns true if a variable is not declared, false, null, ""

function funct_name(argument)

string functions - strtolower() (sets a string to lowercase), strtoupper() (sets a string to uppercase), trim() (remove any whitespaces before or after string statement), str_pad() pads a print statement with a declared number value. str_replace() replace any characters in a string statement, strrev() revserses the order of a string, str_shuffle() shuffles the characters in a string around, strcomp() compares a string variable to something else, strlen() tells the length of a string, strpos() find the position of a character in a string. substr() make a new string with data held in another string. substr(&var, starting character index eg. 0, ending character index eg. 2), explode() splits up an array by a certain character, implode() turns an array into a string, can put characters infront of the var in the () eg for spaces between words.

sanitising/ validating input can help protect websites/ systems from having malicious stuff entered into user inputs. filter_input(INPUT_POST/GET(whatever method you're using),name of input, type of filter) filters the inputs to only what you want inputting. FILTER_SANITIZE_SPECIAL_CHARS - filters out any special characters and are replaced so code can't run if inputted. FILTER_SANITIZE_NUMBER_INT - filters all characters besides numbers. FILTER_SANITIZE_EMAIL - sanitises any illegal characters for an email out so only valid characters are displayed.

with validate inputs, if an input doesn't pass the validation test then it will return an empty string. sanitisation will remove unwanted characters from an input, validation will just fail it and return an empty string. FILTER_VALIDATE_INT - any input that isnt a number will return an empty string FILTER_VALIDATE_EMAIL - same as email filter but isntead of removing illegal characters it just returns an empty string.

include() function - copies the contents of a file and includes it in the php file, this means that changes only have to be made in one place

$_COOKIE (cookies are infomation about a user that is stored in a user's we-browser. eg: targeted ads, browsing preferences, other non-sensitive data) to create a cookie, use the setcookie(key, value, use by date(expiration time), filepath) function. (expiration time can be set with the time() + (time in seconds [there are 86400 seconds in a day])function) cookies can be found under application when you inspect a webpage $_COOKIE is the global key for cookies and can be used to display them.

$_SESSION - a super global variable that is used to store infomation on a user that can used across multiple webpages (eg in an api) when a session is created they are assigned a session-id. ex. login credentials. session_start(); is how you start a session. THIS NEEDS TO BE STARTED ON ALL PAGES USING SESSION!!!! session_destroy() is used to end a session

header(Location: filenamehere) function can be used to jump from one page to another

$_SERVER - super global variable that contains headers, paths and script locations. an assositive array thats created by the web server. shows nearly everything you need to know about the current webpage environment

hashing - transforming sensitive data (eg password) into letters, numbers and/or symbols via a mathematical process. (similar to encryption) hides the original data from 3rd parties. password_hash(variable, hashing algorithm (eg PASSWORD_DEFAULT)) function will automatically hash a password. password_verify(variable to compare, hash variable) will compare the 2 variables and say true if they are the same and false if they aren't

global - used to call a variable thats outside of a function

$var = mysqli_connect('hostname', 'user name', 'password', 'databasename'); - connects to the mySQL database 