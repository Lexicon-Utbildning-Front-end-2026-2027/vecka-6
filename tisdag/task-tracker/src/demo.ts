/* let taskTitle = "Learn Typescript";
let taskDescription = "blah blah"; */

/* let taskTitle:string; */

/* taskTitle = "Hej"; 

console.log(taskTitle); */

/* const appName = "Task Tracker";
const appVersion = "1.0.0";

let taskTitle = "Learn Typescript";
let isCompleted = false;
let spentMinutes = 0;

console.log(appName); */

/*
string       Text             "Learn Typescript"
number        Numeriskt värde 42
boolean     Sant eller falst  true, false
null        Avsiktligt avsaknad av värde  null
undefined   Avsaknad av ett definierar värde   undefined
*/


//const taskTitle = "Learn Typescript";   // string
//const estimatedMinutes = 60;            // number
//const isCompleted = false;        // boolean   true eller false
/* 
console.log(typeof taskTitle);
console.log(typeof estimatedMinutes);
console.log(typeof isCompleted);  */


/* let assignedTo: string | undefined;

console.log(assignedTo);

let dueDate: string | null = null;

dueDate = "2026-12-18";

console.log(dueDate);

dueDate = null;

console.log(dueDate); */


/* const input = "60";
console.log(input);
console.log(typeof input);

const minutes = Number(input);
console.log(minutes);
console.log(typeof minutes); */

/* console.log("60" + 10);
console.log(Number("60") + 10); */

/*
Number()      Konvertera till number      42
String()      Konvertera till string      "42"
Boolean()     Konvertera till boolean     true
parseInt()    Tolka ett heltal       parseInt("42px", 10)   42
parseFloat()  Tlka ett decimaltal     parseFloat("3.14")    3.14
*/

/* console.log(Boolean(2));
console.log(parseInt("42px"));

const input2 = "hello";
console.log(Number(input2));

console.log(typeof NaN); */


/* const title1 = 'Learn Typescript';
const title2 = "Learn Typescript";
const title3 = `Learn Typescript`;

const taskTitle = "Learn Typescript";
const estimatedMinutes = 60; */

/* console.log("Task: " + taskTitle);
console.log("Estimated time: " + estimatedMinutes + " minutes"); */

/* console.log(`Task: ${taskTitle}`);
console.log(`Estimated time: ${estimatedMinutes} minutes`); */

/* const estimatedMinutes = 60;
const spentMinutes = 20;
const enhet = "minutes"

console.log(`Remaining time: ${estimatedMinutes - spentMinutes} ${enhet}`); */


/* console.log("Task Tracker");
console.log("Version 1.0.0"); */

/* console.log("Task Tracker\nVersion 1.0.0\n\nUser: admin");

console.log(`Task Tracker
Version 1.0.0

User: admin`); */


/*
+     addition    10+3    13
-     subtration  10-3    7
*     multiplikation  10*3  30
/     divition      10/2    5
%     Rest/remainer)    10%3    1      10%2   0   10%7   3
**    potens          2**3    8


10 % 2  0
11 % 2    1

*/


/* let spentMinutes = 20; */

/* spentMinutes = spentMinutes + 10;  */
/* spentMinutes += 10; */

/* spentMinutes = spentMinutes - 10;  */
/* spentMinutes -= 10;

spentMinutes *= 10;
spentMinutes /= 10;

spentMinutes++;    // spentMinutes = spentMinutes + 1
spentMinutes--;     // -1

console.log(spentMinutes);

console.log((10 + 5) * 2);
 */
/*
5===5   true
5==="5"    false
5!="5"    false
5!==3   true
5>3         true
5<3       false
>=   mer än eller lika med
<=  mindre än eller lika med  
*/

/* const isOverTime = spentMinutes > estimatedMinutes;  */ //true


/* const hasHighPriority = true;
const isOverTime = true;

const needsAttention = hasHighPriority && (5 < 3);  // && = AND , || = OR

console.log(needsAttention); */


/* const estimatedMinutes = 60;
const spentMinutes = 45;

if (spentMinutes > estimatedMinutes) {
  console.log("Warning: Estimated time exceeded!");
}

console.log("Program finished"); */

/* const isCompleted = false;

if (isCompleted) {
  console.log("Task Completed");
} else {
  console.log("Task not completed")
} */


/* const priority: number = 3;
const isCompleted = false;

if (priority === 3 && !isCompleted) {
  console.log("High priority");
} else if (priority === 2) {
  console.log("Medium priority");
} else {
  console.log("Low priority");
} */


/* const priority: number = 1;
const isCompleted = false;

switch (priority) {
  case 1:
    console.log("Low priority");
    break;
  
  case 2:
    console.log("Medium Priority");
    break;
  
  case 3:
    console.log("High priority");
    break;
  
  default:
    console.log("Invalid priority");
} */


const isCompleted = true;

/* let status: string;

if (isCompleted) {
  status = "Completed";
} else {
  status = "Not Completed";
} */

/* const status = isCompleted ? "Completed" : "Not completed"; */

const status = isCompleted ? {
  // kod här om true
} : {
  // kod här om false;
};

console.log(status);