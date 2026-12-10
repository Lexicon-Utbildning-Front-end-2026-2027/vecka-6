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


/* const isCompleted = true; */

/* let status: string;

if (isCompleted) {
  status = "Completed";
} else {
  status = "Not Completed";
} */

/* const status = isCompleted ? "Completed" : "Not completed"; */

/* const status = isCompleted ? {
  // kod här om true
} : {
  // kod här om false;
};

console.log(status); */


/* const taskTitle1 = "Learn Typescript";
const taskTitle2 = "Practice CSS";
const taskTitle3 = "Learn Git";

console.log(taskTitle1);
console.log(taskTitle2);
console.log(taskTitle3);
 */

/* const priorities: number[] = [1, 2, 3];

const completed: boolean[] = [true, false, false]; */

/* const tasks:string[] = [
  "Learn Typescript",
  "Practice CSS",
  "Learn Git",
  "Drink Coffee",
  "Walk the dog"
];

console.log(tasks);

console.log(tasks[0]);
console.log(tasks[1]);
console.log(tasks[2]);
console.log(tasks[4]);

tasks[3] = "Drink Tea";

console.log(tasks[3]);

console.log(tasks.length); */



/*

push()      Lägger till sist
pop()       Tar bort sist
unshift()   Lägger till först
shift()     Tar bort först
*/

/* tasks.push("Update portfolio");
console.log(tasks);

console.log(tasks.pop());
console.log(tasks);

tasks.unshift("Read documentation");
console.log(tasks);

console.log(tasks.shift());
console.log(tasks); */



/* console.log(tasks.includes("Learn Git"));

console.log(tasks.includes("Learn React")); */

/* const newTask = "Learn React";

if (!tasks.includes(newTask)) {
  tasks.push(newTask);
} else {
  console.log("Task already exists");
}

console.log(tasks); */

/* console.log(tasks.indexOf("Practice CSS"));
console.log(tasks.indexOf("Learn Python")); */



/* console.log(tasks);

tasks.splice(1, 1);

console.log(tasks); */

/* const taskToRemove = "Practice CSS";

const index = tasks.indexOf(taskToRemove);

if (index !== -1) {
  tasks.splice(index, 1);
} else {
  console.log("Task not found!");
} */


/* tasks.splice(-1, 1);
console.log(tasks); */

/* const tasks: string[] = [
  "Learn Typescript",
  "Practice CSS",
  "Learn Git"
];

console.log(tasks);

tasks.splice(1, 1, "Learn React");
console.log(tasks); */

/* const tasks: string[] = [
  "Learn Typescript",
  "Practice CSS",
  "Learn Git",
  "Update portfolio"
];

const selectedTasks = tasks.slice(1, 3);

console.log(tasks);
console.log(selectedTasks);
 */

/* const tasks: string[] = [
  "Learn Typescript",
  "Practice CSS",
  "Learn Git",
  "Update portfolio"
];
 */
/* console.log(tasks[0]);
console.log(tasks[1]);
console.log(tasks[2]);
console.log(tasks[3]); */

/* for (let i = 0; i < tasks.length; i++) {
  console.log(tasks[i]);
} */


/* let i = 0;

while (i < tasks.length) {
  console.log(tasks[i]);
  i++;
} */

/* for (const task of tasks) {
  console.log(task);
} */

/*
for       När vi behöver ett index eller en räknare.
while     När något ska upprepas så länge ett villkor är sant.
for...of  När vi vill komma åt varje värde i en array.
*/


/* const tasks: string[] = [
  "Learn Typescript",
  "Practice CSS",
  "Learn Git",
  "Update portfolio"
];

for (const task of tasks) {
  console.log(task);

  if (task === "Practice CSS") {
    console.log("Task found!");
    break;
  }
}

console.log("Finished");
 */

/* const tasks: string[] = [
  "Learn Typescript",
  "",
  "Practice CSS",
  "",
  "Learn Git",
  "Update portfolio"
];

for (const task of tasks) {
  if (task === "") {
    continue;
  }
  console.log(task);
} */


/* for (let row = 1; row <= 3; row++) {
  for (let column = 1; column <= 3; column++) {
    console.log(row, column);
    if (column === 2) {
      break;
    }
  }
} */

/* 
let original = 10;
let copy = original;

copy = 20;

console.log(original);
console.log(copy);
 */

/* const original = ["HTML", "CSS"];
const copy = [...original];

copy.push("Typescript");

console.log(original);
console.log(copy);
 */
/* 
const frontend = ["HTML", "CSS"];
const programming = ["JavaScript", "Typescript"];

const subjects = [...frontend, ...programming];

const updatedSubjects = [...subjects, "React"];

console.log(updatedSubjects);
 */

/* console.log(subjects);
console.log(frontend);
console.log(programming); */

const subjects = ["HTML", "CSS", "Typescript"];

/* const first = subjects[0];
const second = subjects[1]; */

const [, second, third] = subjects;

/* console.log(first); */
console.log(second);
console.log(third);
