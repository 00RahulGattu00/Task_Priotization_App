# Task Prioritization App

A feature-rich To-do application built with MongoDB, Express.js, Node.js, and EJS.

## Features

- ✅ **CRUD Operations**: Create, Read, Update, and Delete tasks
- 🎯 **Task Prioritization**: Set priority levels (High, Medium, Low)
- 📅 **Due Date Tracking**: Assign and track task deadlines
- ⚡ **Real-time Updates**: Dynamic task management without page reloads
- 📦 **Batch Operations**: Manage multiple tasks at once
- 🎨 **Responsive Design**: Works on desktop and mobile devices

## Technologies Used

- **Backend**: Node.js, Express.js
- **Database**: MongoDB with Mongoose ODM
- **Template Engine**: EJS
- **Version Control**: Git

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd Task_Priotization_App
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
   - Copy `.env` file and update MongoDB URI if needed
   - Default: `mongodb://localhost:27017/task_prioritization_db`

4. Make sure MongoDB is running on your system

5. Start the application:
```bash
npm run dev
```

6. Open your browser and visit:
```
http://localhost:3000
```

## Usage

- **Add Task**: Click "Add New Task" button and fill in the form
- **Edit Task**: Click the edit icon next to any task
- **Delete Task**: Click the delete icon to remove a task
- **Mark Complete**: Click on a task to toggle its completion status
- **Filter Tasks**: Use priority or status filters to organize your view
- **Batch Delete**: Select multiple tasks and delete them at once

## Project Structure

```
Task_Priotization_App/
├── models/
│   └── Task.js
├── routes/
│   └── tasks.js
├── views/
│   ├── partials/
│   │   ├── header.ejs
│   │   └── footer.ejs
│   ├── index.ejs
│   └── edit.ejs
├── public/
│   ├── css/
│   │   └── style.css
│   └── js/
│       └── main.js
├── .env
├── .gitignore
├── package.json
├── README.md
└── server.js
```

## License

ISC
