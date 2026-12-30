//                              ===============
//                                 Nested if
//                              ===============
//  ---------------
//  ATM Withdrawal
//  ---------------   

// let pin = Number(prompt("Enter Your PIN"));

// if (pin == 1234) {
//     let balance = 5000;
//     let amount = Number(prompt("Enter Withdrawal Amount"));

//     if (amount <= balance) {
//         document.writeln("Withdrawal Successful");
//     }
//     else {
//         document.writeln("Insufficient Balance");
//     }
// }
// else {
//     document.writeln("Invalid PIN");
// }

//   ---------------
//   Job Eligilibity
//   ---------------  

// let age = Number(prompt("Enter Your Age"));

// if (age >= 18) {
//     let marks = Number(prompt("Enter Your Marks"));

//     if (marks >= 60) {
//         document.writeln("Eligible for Job");
//     }
//     else {
//         document.writeln("Not Eligible for Job");
//     }
// }
// else {
//     document.writeln("Age is Below 18");
// }
//  ------------------------
//  Online Shipping Discount
//  ------------------------ 

// let amount = Number(prompt("Enter Shopping Amount"));

//     if (amount >= 5000) {
//         document.writeln("You Got 20% Discount");
//     }
// else{
//     document.writeln("You Got 10% Discount");
// }

//                              ===============
//                                  Else if
//                              ===============

//  --------------------
//  Movie Ticket Pricing
//  -------------------- 

// let age = Number(prompt("Enter Your Age"));

// if (age < 5) {
//     document.writeln("Ticket Price is 0");
// }
// else if (age <= 12) {
//     document.writeln("Ticket Price is 100");
// }
// else if (age <= 18) {
//     document.writeln("Ticket Price is 150");
// }
// else {
//     document.writeln("Ticket Price is 200");
// }

//  ---------------------------
//  Electricity Bill Calculator
//  --------------------------- 

// else if

// let units = Number(prompt("Enter Electricity Units"));

// if (units <= 100) {
//     document.writeln("Electricity Bill: " + (units * 2));
// }
// else if (units <= 200) {
//     document.writeln("Electricity Bill: " + (units * 4));
// }
// else if (units <= 300) {
//     document.writeln("Electricity Bill: " + (units * 6));
// }
// else {
//     document.writeln("Electricity Bill: " + (units * 8));
// }


//  ------------------------
//  Blood Pressure Checker
//  ------------------------ 

// let bp = Number(prompt("Enter Your Systolic Blood Pressure"));

// if (bp < 90) {
//     document.writeln("Low Blood Pressure");
// }
// else if (bp <= 120) {
//     document.writeln("Normal Blood Pressure");
// }
// else if (bp <= 139) {
//     document.writeln("High Blood Pressure Stage");
// }
// else {
//     document.writeln("Game Over.....");
// }

//                              ===============
//                                Switch Case
//                              ===============

//  ------------------------
//      Number-to-Day
//  ------------------------ 

// let day = Number(prompt("Enter Day Number"));

// switch (day) {
//     case 1:
//         document.writeln("Monday");
//         break;

//     case 2:
//         document.writeln("Tuesday");
//         break;

//     case 3:
//         document.writeln("Wednesday");
//         break;

//     case 4:
//         document.writeln("Thursday");
//         break;

//     case 5:
//         document.writeln("Friday");
//         break;

//     case 6:
//         document.writeln("Saturday");
//         break;

//     case 7:
//         document.writeln("Sunday");
//         break;

//     default:
//         document.writeln("Invalid Input");
// }

//  ------------------------
//      Simple Calculator
//  ------------------------ 

// let a = Number(prompt("Enter First Number"));
// let b = Number(prompt("Enter Second Number"));
// let operator = prompt("Enter Operator");

// switch (operator) {
//     case "+":
//         document.writeln(a + b);
//         break;

//     case "-":
//         document.writeln(a - b);
//         break;

//     case "*":
//         document.writeln(a * b);
//         break;

//     case "/":
//         document.writeln(a / b);
//         break;

//     default:
//         document.writeln("Invalid Input");
// }

//  ------------------------
//          ATM Menu
//  ------------------------ 

let choice = Number(prompt("1. Check Balance\n2. Deposit\n3. Withdraw\n4. Exit"));

switch (choice) {
    case 1:
        document.writeln("Your Balance is 5000");
        break;

    case 2:
        document.writeln("Deposit Money");
        break;

    case 3:
        document.writeln("Withdraw Money");
        break;

    case 4:
        document.writeln("Thank You");
        break;

    default:
        document.writeln("Invalid Input");
}




