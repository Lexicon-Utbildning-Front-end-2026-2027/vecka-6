// ========================================
// Data
// ========================================

const tasks: string[] = [
    "Learn TypeScript",
    "Practice CSS",
    "Learn Git",
    "Update portfolio",
    "Read documentation"
];

// ========================================
// Functions
// ========================================

// Check if a task exists
function taskExists(title: string): boolean {
    return tasks.includes(title);
}

// Add a task
function addTask(title: string): void {
    const trimmedTitle = title.trim();

    if (trimmedTitle === "") {
        console.log("Task title cannot be empty!");
        return;
    }

    if (taskExists(trimmedTitle)) {
        console.log("Task already exists!");
        return;
    }

    tasks.push(trimmedTitle);

    console.log(`Task added: ${trimmedTitle}`);
}

// Remove a task
function removeTask(title: string): void {
    const index = tasks.indexOf(title);

    if (index === -1) {
        console.log("Task not found!");
        return;
    }

    tasks.splice(index, 1);

    console.log(`Task removed: ${title}`);
}

// Get the number of tasks
function getTaskCount(taskList: string[]= tasks ): number {
    return taskList.length;
}

// Search for tasks
function searchTasks(query: string): string[] {
    const searchQuery = query.toLowerCase();

    return tasks.filter(
        (task) => task.toLowerCase().includes(searchQuery)
    );
}

// Get a sorted copy of the task list
function getSortedTasks(): string[] {
    return tasks.toSorted();
}

// Display a task list
function displayTasks(taskList: string[] = tasks): void {
    console.log(`
================================
          TASK TRACKER
================================
`);

    if (taskList.length === 0) {
        console.log("No tasks available.");
    } else {
        taskList.forEach((task, index) => {
            console.log(`${index + 1}. ${task}`);
        });
    }

    console.log(`
--------------------------------
Total tasks: ${getTaskCount(taskList)}
================================
`);
}

// Create a backup of the task list
function getBackup(): string[] {
    return [...tasks];
}

// Remove all tasks
function clearTasks(): void {
    tasks.splice(0, tasks.length);

    console.log("All tasks removed!");
}

// ========================================
// Application
// ========================================

// Add tasks
console.log("\n--- Add tasks ---");

addTask("Learn React");
addTask("  Learn Python  ");
addTask("Learn Git");
addTask("");
addTask("   ");

// Remove tasks
console.log("\n--- Remove tasks ---");

removeTask("Practice CSS");
removeTask("Learn Java");

// Check if tasks exist
console.log("\n--- Check tasks ---");

console.log(`Learn Git exists: ${taskExists("Learn Git")}`);
console.log(`Learn Java exists: ${taskExists("Learn Java")}`);

// Display all tasks
console.log("\n--- All tasks ---");

displayTasks();

// Display task count
console.log("\n--- Task count ---");

console.log(`Total tasks: ${getTaskCount()}`);

// Search for tasks
console.log("\n--- Search results: learn ---");

displayTasks(searchTasks("learn"));

// Test case-insensitive search
console.log("\n--- Search results: LEARN ---");

displayTasks(searchTasks("LEARN"));

// Search without matches
console.log("\n--- Search results: Java ---");

displayTasks(searchTasks("Java"));

// Display sorted tasks
console.log("\n--- Sorted tasks ---");

displayTasks(getSortedTasks());

// Verify that the original order is unchanged
console.log("\n--- Original task order ---");

displayTasks();

// Create a backup
console.log("\n--- Backup ---");

const backupTasks = getBackup();

backupTasks.push("Backup task");

console.log("Original tasks:", tasks);
console.log("Backup tasks:", backupTasks);

// Clear all tasks
console.log("\n--- Clear tasks ---");

clearTasks();

displayTasks();

// Add tasks to the empty list
console.log("\n--- Add new tasks ---");

addTask("Learn TypeScript");
addTask("Learn Git");

displayTasks();