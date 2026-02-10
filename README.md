# Task Tracker CLI

A simple command line interface (CLI) to track and manage your tasks.

## Features

- Add, Update, and Delete tasks
- Mark a task as in progress or done
- List all tasks
- List tasks by status (todo, in-progress, done)
- Tasks are stored in a JSON file in the current directory

## Installation

1. Clone the repository or download the source code.
2. Ensure you have Node.js installed.
3. Run `npm install` (though there are no external dependencies, this initializes the environment if needed).

## Usage

You can run the CLI using `node index.js` or `npm start` (if configured, but strictly `node index.js` works).

### Add a Task
```bash
node index.js add "Buy groceries"
```

### Update a Task
```bash
node index.js update <id> "New description"
```

### Delete a Task
```bash
node index.js delete <id>
```

### Mark a Task as In Progress or Done
```bash
node index.js mark-in-progress <id>
node index.js mark-done <id>
```

### List Tasks
```bash
# List all tasks
node index.js list

# List tasks by status
node index.js list done
node index.js list todo
node index.js list in-progress
```

## JSON File
The tasks are stored in `tasks.json` in the same directory.
