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

/* const subjects = ["HTML", "CSS", "Typescript"]; */

/* const first = subjects[0];
const second = subjects[1]; */

/* const [, second, third] = subjects; */

/* console.log(first); */
/* console.log(second);
console.log(third); */
/* 
 const tasks: string[] = [
  "Learn Typescript",
  "Practice CSS",
  "Learn Git",
  "Update portfolio"
];


const newTask = "Learn React";

if (!tasks.includes(newTask)) {
    tasks.push(newTask);
    console.log(`Task added: ${newTask}`);
} else {
    console.log("Task already exists!");
}
 */

/* addTask("Learn React");
addTask("Learn Python");
 */

/* function greet(name: string): void {
  console.log(`Hello, ${name}`);
}

greet("Robert");
greet("Mervin");
greet("Maja");
 */

/* function displayTask(title: string, priority: number = 2): void {
  console.log(`${title} - Priority: ${priority}`);
}

displayTask("Learn TypeScript", 3);
displayTask("Practice CSS");
 */


/* function displayTask(title: string, description?: string): void {
  console.log(title);

  if (description) {
    console.log(description);
  }
}

displayTask("Learn Typescript", "Practice functions");
displayTask("Learn Git");

 */


/* function add(a: number, b: number): number {
  return a + b;
}

const result = add(5, 5);


const slutresult = add(result, 3);

console.log(slutresult); */


/* function divide(a: number, b: number): number {
  if (b === 0) {
    return 0;
  }
  return a / b;
}

console.log(divide(10, 2));
console.log(divide(10, 0));
 */
/* let total: number = 0; */

/* function calculateTotal(price: number, quantity: number): number {
 const total = price * quantity;

  return total;
}

console.log(calculateTotal(100, 3));

console.log(total);
console.log(price); */

/* const tasks: string[] = [
    "Learn TypeScript",
    "Practice CSS",
    "Learn Git"
];

function taskExists(title: string): boolean {
  return tasks.includes(title);
}

if (taskExists("Learn Git")) {
  console.log("Task found");
} */

/* function double(value: number): number {
  return value * 2;
}

console.log(double(5));


const double2 = function (value: number): number {
  return value * 2;
};

console.log(double2(5));


const double3 = (value: number): number => {
  return value * 2;
};

console.log(double3(5));

// const double4 = (value: number): number => value * 2;
const double4 = (value: number) => value * 2;

console.log(double4(5)); */

/* function sayHello(): void {
  console.log("Hello");
}

function execute(callback: () => void): void {
  callback();
}

execute(sayHello);

 */
/*
sayHello    Referens till funktionen
sayHello()  Anropar funktionen
execute(sayHello)  Skickar funktionen som argument
execute(sayHello())   Försöker skicka funktionen returvärde
*/

/* function execute(callback: () => void): void {
  callback();
}

execute(() => {
  console.log("Hello from a callback");
})

execute(() => {
  console.log("Learn Typescript");
})

 */





/* tasks.forEach((task, index) => {
  console.log(`${index + 1}. ${task}`);
}); */

/* 
const formattedTasks = tasks.map((task) => {
  //return task.toUpperCase();

})

console.log(tasks);
console.log(formattedTasks); */


/* const titleLength = tasks.map((task) => task.length);

console.log(titleLength);

 */

/* const tasks = [
    "Learn TypeScript",
    "Practice CSS",
    "Learn Git",
    "Learn SCSS"
]; */


/* const filteredTasks = tasks.filter((task) => {
  return task.startsWith("Learning");
})

console.log(filteredTasks); */

/* const searchQuery = "learn";

const searchResults = tasks.filter((task) => {
  return task.toLowerCase().includes(searchQuery.toLowerCase());
});

console.log(searchResults);
 */



/* const tasks = [
    "Learn TypeScript",
    "Practice CSS",
    "Learn Git",
    "Learn SCSS"
]; */


/* tasks.sort();

console.log(tasks); */

/* const sortedTasks = tasks.toSorted();

console.log(tasks);
console.log(sortedTasks);
 */

/* const numbers = [10, 2, 30, 5]; */

/* console.log(numbers.toSorted()); */

/* const ascending = numbers.toSorted((a, b) => a - b);
const descending = numbers.toSorted((a, b) => b - a);

console.log(ascending);
console.log(descending);
 */


/* const tasks: string[] = [
    "Learn TypeScript",
    "Practice CSS",
    "Learn Git",
    "Update portfolio",
    "Read documentation"
];


function addTask(title: string): void {
  if (taskExists(title)) {
    console.log("Task already exists");
    return;
  }

  tasks.push(title);
  console.log(`Task added: ${title}`);
}


function removeTask(title: string): void {
  const index = tasks.indexOf(title);

  if (index === -1) {
    console.log("Task not found");
    return;
  }

  tasks.splice(index, 1);
  console.log(`Task removed: ${title}`);
}


function taskExists(title: string): boolean {
  return tasks.includes(title);
}


function displayTasks(): void {
  console.log(`
    ===============================
      TASK TRACKER
    ===============================
    `)
  
  if (tasks.length === 0) {
    console.log("No tasks available");
  } else {
    tasks.forEach((task, index) => {
      console.log(`${index + 1}. ${task}`);
    });
  }

  console.log(`
    ------------------------------
     Total tasks: ${tasks.length}
    ================================
    `);
}
 */

/* addTask("Learn React");
addTask("Learn Python");
addTask("Learn Git");

removeTask("Learn Git");
removeTask("Rabarberpaj");

console.log(taskExists("Learn TypeScript"));
console.log(taskExists("Learn Git")); */


/* displayTasks(); */
/* 

const tasks: string[] = [
    "Learn TypeScript",
    "Practice CSS",
    "Learn Git",
    "Update portfolio",
    "Read documentation"
];

 */

/* const taskTitle = "Learn TypeScript";
const taskDescription = "Practice TypeScript fundamentals";
const priority = 3;
const estimatedMinutes = 60;

let spentMinutes = 20;
let isCompleted = false;
 */

/* const task = {
  title: "Learn Typescript",
  description: "Practice TS fundamentals",
  priority: 3,
  estimatedMinutes: 60,
  spentMinutes: 20,
  isCompleted: false
}

console.log(task); */

/* const tasks = [
  {
    title: "Learn Typescript",
    priority: 3,
    isCompleted: false
  },
  {
    title: "Practice CSS",
    priority: 2,
    isCompleted: true
  },
  {
    title: "Learn Git",
    priority: 1,
    isCompleted: false
  }
] */

/* const task = {
  title: "Learn TypeScript",
  priority: 3,
  isCompleted: false
};

console.log(task);

console.log(task.title);
console.log(task.priority);
console.log(task.isCompleted);

console.log(task["title"]);

task.title = "Learn Typescript and Javascript";
task.priority = 2;

console.log(task.title);
console.log(task.priority);
console.log(task.isCompleted); */

/* const task = {
  title: "Learn TypeScript",
  priority: 3,
  isCompleted: false,
  time: {
    estimated: 60,
    spent: 20
  },
  tags: ["typescript", "frontend"]
}

console.log(task.title);
console.log(task.time.estimated);
console.log(task.tags[0]);

task.time.spent += 10;
task.tags.push("javascript");
console.log(task.tags);

console.log(task.time.spent); */


/* const task1 = {
    title: "Learn TypeScript",
    priority: 3,
    isCompleted: false
};

const task2 = {
    title: "Practice CSS",
    priority: "High",
    completed: true
};
 */
/* 
type Task = {
  title: string;
  description?: string;
  priority: number;
  isCompleted: boolean;
};


const task1: Task = {
  title: "Learn Typescript",
  description: "Practice Typescript fundamentals",
  priority: 3,
  isCompleted: false
}

const task2: Task = {
  title: "Practice CSS",
  priority: 2,
  isCompleted: true
};

console.log(task1.description);
console.log(task2.description);

const description = task2.description || "No description provided";

 */
/* 
type Task = {
  id: string;
  title: string;
  description?: string;
  priority: number;
  isCompleted: boolean;
  estimatedMinutes: number;
  spentMinutes: number;
  createdAt: string;
};

const tasks: Task[] = [
  {
    id: "1",
    title: "Learn TypeScript",
    description: "Practice TypeScript fundamentals",
    priority: 3,
    isCompleted: false,
    estimatedMinutes: 60,
    spentMinutes: 20,
    createdAt: "2026-12-11"
  },
  {
    id: "2",
    title: "Practice CSS",
    priority: 2,
    isCompleted: true,
    estimatedMinutes: 45,
    spentMinutes: 40,
    createdAt: "2026-12-11"
  },
  {
    id: "3",
    title: "Learn Git",
    priority: 1,
    isCompleted: false,
    estimatedMinutes: 30,
    spentMinutes: 0,
    createdAt: "2026-12-11"
  }
] */

/* console.log(tasks[0]); */


/* tasks.forEach((task) => {
  console.log(`${task.title} - Priority: ${task.priority}`);
})
 */

/* const taskTitles = tasks.map((task) => task.title);

console.log(taskTitles);
 */


/* const completedTasks = tasks.filter((task) => !task.isCompleted);

console.log(completedTasks); */

/* const foundTask = tasks.find((task) => task.id === "2");

console.log(foundTask); */


/* const task = {
  title: "Learn Typescript",
  priority: 3,
  isCompleted: false
};

/* const title = task.title;
const priority = task.priority;
const isCompleted = task.isCompleted; */

/* const { title: taskTitle, priority } = task;

console.log(taskTitle);
console.log(priority);  */
/* console.log(isCompleted); */


/* const title = "Learn TypeScript";
const priority = 3;
const isCompleted = false;

const task = {
  title,
  priority,
  isCompleted
}

console.log(task); */

/* function createTask(title: string, priority: number) {
  return {
    title,
    priority,
    isCompleted: false
  };
}

const task = createTask("Learn CSS", 3);

console.log(task); */


/* const task = {
  title: "Learn TypeScript",
  priority: 3,
  isCompleted: false
};

const taskCopy = { ...task };

console.log(taskCopy);

const updatedTask = {
  ...task,
  priority: 1
}

console.log(updatedTask); */


/* let priority = 3;
let anotherPriority = priority;

anotherPriority = 1; */

/* console.log(priority);
console.log(anotherPriority); */


/* const task = {
    title: "Learn TypeScript",
    priority: 3
};

const anotherTask = task;

anotherTask.priority = 1;

console.log(task.priority);
console.log(anotherTask.priority); */


/* const task = {
    title: "Learn TypeScript",
    isCompleted: false
}; */


// Mutation

/* task.isCompleted = true; */

// Immutable update

/* const updatedTask = {
  ...task,
  isCompleted: true
} */


/* const task = {
  title: "Learn TypeScript",
  time: {
    estimated: 60,
    spent: 20
  }
}; */

/* const taskCopy = { ...task };

taskCopy.title = "Learn Javascript";
taskCopy.time.spent = 40;

console.log(task);
console.log(taskCopy); */

/* const taskCopy = {
  ...task,
  time: {
    ...task.time
  }
}; */

/* const taskCopy = structuredClone(task);

taskCopy.time.spent = 40;

console.log(task);
console.log(taskCopy);  */

/* function getBackup(): string[] {
  return [...tasks];
}

function getBackup(): Task[] {
  raturn structuredClone(tasks);
} */


/* const tasks = [
  {
    id: crypto.randomUUID(),
    title: "Learn Typescript",
    priority: 3
  },
  {
    title: "Practice CSS",
    priority: 2
  },
  {
    title: "Learn typescript",
    priority: 3
  }
]

const id = crypto.randomUUID();

console.log(id); */


const now = new Date();

console.log(now.toLocaleString("sv-SE"));


const task = {
  id: crypto.randomUUID(),
  title: "Learn TypeScript",
  priority: 3,
  isCompleted: false,
  createdAt: new Date().toISOString()
};

console.log(task);

const createdAt = new Date(task.createdAt);
console.log(createdAt.toLocaleDateString("sv-SE"));

