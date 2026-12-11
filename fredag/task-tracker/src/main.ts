// ========================================
// Types
// ========================================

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



// ========================================
// Data
// ========================================

const tasks: Task[] = [];

// ========================================
// Functions
// ========================================

function addTask(title: string, priority: number, estimatedMinutes: number): Task {
    const task: Task = {
        id: crypto.randomUUID(),
        title,
        priority,
        estimatedMinutes,
        spentMinutes: 0,
        isCompleted: false,
        createdAt: new Date().toISOString()
    };

    tasks.push(task);

    return task;
}


function getTasks(): Task[] {
    return tasks;
}


function getTaskById(id: string): Task | undefined {
    return tasks.find((task) => task.id === id);
}


function completeTask(id: string): void {
    const task = getTaskById(id);

    if (!task) {
        console.log("Task not found");
        return;
    }

    task.isCompleted = true;

    console.log(`Task completed: ${task.title}`);
}


function removeTask(id: string): void {
    const index = tasks.findIndex((task) => task.id === id);

    if (index === -1) {
        console.log("Task not found");
        return;
    }

    tasks.splice(index, 1);
    console.log("Task removed");
}

// ========================================
// Application
// ========================================

const firstTask = addTask("Learn TypeScript", 3, 60);
const secondTask = addTask("Practice CSS", 2, 45);
const thirdTask = addTask("Learn Git", 1, 30);

// Read
console.log("--- All Tasks ---");
console.log(getTasks());

console.log("\n--- Find task ---");
console.log(getTaskById(secondTask.id));

// Update
console.log("\n--- Complete task---");
completeTask(firstTask.id);

// Delete
console.log("\n--- Remove task ---");
removeTask(thirdTask.id);

// Final result
console.log("\n--- Final task list---");
console.log(getTasks());