const fs = require('fs');
const path = require('path');

const TASKS_FILE = path.join(__dirname, 'tasks.json');

// Helper function to read tasks
function readTasks() {
  if (!fs.existsSync(TASKS_FILE)) {
    return [];
  }
  try {
    const data = fs.readFileSync(TASKS_FILE, 'utf8');
    return JSON.parse(data);
  } catch (err) {
    console.error('Error reading tasks file:', err.message);
    return [];
  }
}

// Helper function to write tasks
function writeTasks(tasks) {
  try {
    fs.writeFileSync(TASKS_FILE, JSON.stringify(tasks, null, 2));
  } catch (err) {
    console.error('Error writing to tasks file:', err.message);
  }
}

// Command implementations
function addTask(description) {
  const tasks = readTasks();
  const newTask = {
    id: tasks.length > 0 ? Math.max(...tasks.map(t => t.id)) + 1 : 1,
    description,
    status: 'todo',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
  tasks.push(newTask);
  writeTasks(tasks);
  console.log(`Task added successfully (ID: ${newTask.id})`);
}

function updateTask(id, description) {
  const tasks = readTasks();
  const taskIndex = tasks.findIndex(t => t.id === parseInt(id));
  if (taskIndex === -1) {
    console.log(`Task with ID ${id} not found.`);
    return;
  }
  tasks[taskIndex].description = description;
  tasks[taskIndex].updatedAt = new Date().toISOString();
  writeTasks(tasks);
  console.log(`Task updated successfully (ID: ${id})`);
}

function deleteTask(id) {
  let tasks = readTasks();
  const initialLength = tasks.length;
  tasks = tasks.filter(t => t.id !== parseInt(id));
  if (tasks.length === initialLength) {
    console.log(`Task with ID ${id} not found.`);
    return;
  }
  writeTasks(tasks);
  console.log(`Task deleted successfully (ID: ${id})`);
}

function markTask(id, status) {
  const tasks = readTasks();
  const taskIndex = tasks.findIndex(t => t.id === parseInt(id));
  if (taskIndex === -1) {
    console.log(`Task with ID ${id} not found.`);
    return;
  }
  tasks[taskIndex].status = status;
  tasks[taskIndex].updatedAt = new Date().toISOString();
  writeTasks(tasks);
  console.log(`Task marked as ${status} (ID: ${id})`);
}

function listTasks(filter) {
  const tasks = readTasks();
  let filteredTasks = tasks;
  if (filter) {
    if (['done', 'todo', 'in-progress'].includes(filter)) {
        filteredTasks = tasks.filter(t => t.status === filter);
    } else {
        console.log(`Invalid status filter: ${filter}. Showing all tasks.`);
    }
  }

  if (filteredTasks.length === 0) {
    console.log('No tasks found.');
    return;
  }

  filteredTasks.forEach(task => {
    console.log(`[${task.id}] ${task.description} - ${task.status} (Created: ${task.createdAt})`);
  });
}

// Main logic
const args = process.argv.slice(2);
const command = args[0];

switch (command) {
  case 'add':
    if (!args[1]) {
      console.log('Usage: task-cli add "Task description"');
    } else {
      addTask(args[1]);
    }
    break;
  case 'update':
    if (!args[1] || !args[2]) {
      console.log('Usage: task-cli update <id> "New description"');
    } else {
      updateTask(args[1], args[2]);
    }
    break;
  case 'delete':
    if (!args[1]) {
      console.log('Usage: task-cli delete <id>');
    } else {
      deleteTask(args[1]);
    }
    break;
  case 'mark-in-progress':
    if (!args[1]) {
      console.log('Usage: task-cli mark-in-progress <id>');
    } else {
      markTask(args[1], 'in-progress');
    }
    break;
  case 'mark-done':
    if (!args[1]) {
      console.log('Usage: task-cli mark-done <id>');
    } else {
      markTask(args[1], 'done');
    }
    break;
  case 'list':
    listTasks(args[1]);
    break;
  default:
    console.log('Unknown command. Available commands: add, update, delete, mark-in-progress, mark-done, list');
}
