// var input = prompt('enter any number or string');
// if (isNaN(input) && input === input.toUpperCase() && input !== '' ){
//     alert('it is not a number and is in uppercase!')
// }
// else if(isNaN(input) && input === input.toLowerCase() && input!== '' ){
//     alert('it is a string and is in lowercase!')
// }
// else{
//     alert('is a number')
// }

// var integer1 = +prompt('enter any first integer!');
// var integer2 = +prompt('enter any second integer!');
// if(integer1<integer2){
//     alert(integer2 + ' is greater than '+ integer1)
// }
// else if(integer1>integer2){
//     alert(integer1 + ' is greater than '+ integer2)
// }
// else{
//     alert('both numbers are equal!')
// }

// var num = +prompt('enter any number');
// if (isNaN(num)){
//     alert('invalid input')
// }
// else if (num > 0){
//     alert('number is positive')
// }
// else if(num < 0){
//     alert('the number is negative!')
// }
// else{
//     alert('zero!')
// }

// var input = prompt('enter any one character!');
// input = input.toLowerCase()
// var vowels = ["a","e","i","o","u"];
// if(input.length>1){
//     alert('enter only one character!')
// }
// // else if(vowels.includes(input)){
// //     alert('true!')
// // } OR
// else if (input === 'a' ||input === 'e'|| input === 'i'|| input === 'o'|| input === 'u' ){
//     alert('true!')
// }
// else{
//     alert('false!')
// }


// var correctPassword = "MySecret123";
// var userPassword = prompt("Enter your password:");

// if (userPassword === "" || userPassword === null) {
//     alert("Please enter your password!");
// }
// else if (userPassword === correctPassword) {
//     alert("Correct! The password you entered matches the original password.");
// }
// else {
//     alert("Incorrect password!");
// }

// var greeting;
// var hour = 13;
// if (hour<18){
//     greeting = "good day!"
// }
// else{
//     greeting = "good evening"
// }

// var time = prompt('enter time in hours from 0000 to 2359!');
// if (time < 0 || time>2359 ){
//     alert('enter correct hours')
// }
// else if ( time>=0 && time<= 1159){
//     alert("it's morning!")
// }
// else if ( time>=1200 && time<= 1659){
//     alert("it's afternoon!")
// }
// else if ( time>=1700 && time<= 2059){
//     alert("it's evening!")
// }
// else if ( time>=2100 && time<= 2359){
//     alert("it's night!")
// }