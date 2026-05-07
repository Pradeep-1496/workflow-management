# Workflow Management System

A comprehensive workflow management application built with Angular (frontend) and NestJS (backend), featuring workspace management, Kanban boards, task tracking, and activity logging.

## Table of Contents

- [Features](#features)
- [Technology Stack](#technology-stack)
- [Database Schema](#database-schema)
- [API Endpoints](#api-endpoints)
- [Frontend Pages](#frontend-pages)
- [Installation & Setup](#installation--setup)
- [Environment Configuration](#environment-configuration)
- [Running the Application](#running-the-application)
- [Building for Production](#building-for-production)
- [Testing](#testing)

## Features

- **User Authentication**: Registration and login with JWT tokens
- **Workspace Management**: Create and manage multiple workspaces
- **Kanban Boards**: Organize work with boards, lists, and tasks
- **Task Management**: Create, assign, update, and delete tasks
- **Member Management**: Add/remove workspace members with role-based access
- **Comment System**: Add comments to tasks for collaboration
- **Activity Logging**: Track all user actions and changes
- **Real-time Updates**: Automatic UI updates after operations

## Technology Stack

### Backend (NestJS)
- **Framework**: NestJS with Express/Fastify
- **Database**: PostgreSQL with Sequelize ORM
- **Authentication**: JWT (jsonwebtoken)
- **Validation**: class-validator
- **Security**: bcrypt for password hashing
- **Documentation**: Swagger/OpenAPI

### Frontend (Angular)
- **Framework**: Angular 21
- **State Management**: Signals (Angular signals)
- **Forms**: Reactive Forms
- **HTTP Client**: Angular HttpClient
- **Styling**: Custom CSS
- **Build Tool**: Angular CLI with Vite

## Database Schema

The application uses PostgreSQL with the following tables:

### Users Table
```sql
users (
  user_id: INTEGER (PK, AutoIncrement),
  name: VARCHAR (NOT NULL),
  email: VARCHAR (NOT NULL, UNIQUE),
  password: VARCHAR (NOT NULL),
  created_at: TIMESTAMP,
  updated_at: TIMESTAMP,
  deleted_at: TIMESTAMP (Soft Delete)
)
```

### Workspaces Table
```sql
workspaces (
  workspace_id: INTEGER (PK, AutoIncrement),
  workspace_name: VARCHAR (NOT NULL, UNIQUE),
  created_at: TIMESTAMP,
  updated_at: TIMESTAMP,
  deleted_at: TIMESTAMP (Soft Delete)
)
```

### Workspace Members Table
```sql
workspace_members (
  workspace_id: INTEGER (FK -> workspaces.workspace_id),
  user_id: INTEGER (FK -> users.user_id),
  role: ENUM ('Owner', 'Member') (NOT NULL),
  created_at: TIMESTAMP,
  updated_at: TIMESTAMP,
  deleted_at: TIMESTAMP (Soft Delete)
)
```
**Primary Key**: (workspace_id, user_id)

### Boards Table
```sql
boards (
  board_id: INTEGER (PK, AutoIncrement),
  board_name: VARCHAR (NOT NULL, UNIQUE),
  workspace_id: INTEGER (FK -> workspaces.workspace_id, NOT NULL),
  created_at: TIMESTAMP,
  updated_at: TIMESTAMP,
  deleted_at: TIMESTAMP (Soft Delete)
)
```

### Lists Table
```sql
lists (
  list_id: INTEGER (PK, AutoIncrement),
  list_name: VARCHAR (NOT NULL, UNIQUE),
  board_id: INTEGER (FK -> boards.board_id, NOT NULL),
  created_at: TIMESTAMP,
  updated_at: TIMESTAMP,
  deleted_at: TIMESTAMP (Soft Delete)
)
```

### Tasks Table
```sql
tasks (
  task_id: INTEGER (PK, AutoIncrement),
  task_name: VARCHAR (NOT NULL, UNIQUE),
  list_id: INTEGER (FK -> lists.list_id, NOT NULL),
  status: ENUM ('to-do', 'in-progress', 'completed') (Default: 'to-do'),
  created_at: TIMESTAMP,
  updated_at: TIMESTAMP,
  deleted_at: TIMESTAMP (Soft Delete)
)
```

### Task Assignments Table
```sql
task_assignments (
  task_id: INTEGER (FK -> tasks.task_id, NOT NULL, UNIQUE),
  user_id: INTEGER (FK -> users.user_id, NOT NULL),
  created_at: TIMESTAMP,
  updated_at: TIMESTAMP,
  deleted_at: TIMESTAMP (Soft Delete)
)
```
**Primary Key**: (task_id, user_id)

### Comments Table
```sql
comments (
  comment_id: INTEGER (PK, AutoIncrement),
  task_id: INTEGER (FK -> tasks.task_id, NOT NULL),
  comment_content: TEXT (NOT NULL),
  user_id: INTEGER (FK -> users.user_id, NOT NULL),
  created_at: TIMESTAMP,
  updated_at: TIMESTAMP,
  deleted_at: TIMESTAMP (Soft Delete)
)
```

### Activity Logs Table
```sql
activity_logs (
  log_id: INTEGER (PK, AutoIncrement),
  action_name: VARCHAR (NOT NULL),
  type: ENUM ('workspaces', 'boards', 'workspace_members', 'lists', 'tasks', 'task_assignments', 'comments') (NOT NULL),
  action: ENUM ('create', 'update', 'delete', 'assign', 'add') (NOT NULL),
  action_by: INTEGER (FK -> users.user_id, NOT NULL),
  created_at: TIMESTAMP
)
```

## API Endpoints

### Authentication
- `POST /auth/register` - Register a new user
- `POST /auth/login` - Login user
- `GET /auth` - Get current user info (Protected)

### Workspaces
- `POST /workspaces` - Create workspace (Protected)
- `GET /workspaces` - Get user's workspaces (Protected)
- `GET /workspaces/:id` - Get workspace details (Protected)
- `DELETE /workspaces/:id` - Delete workspace (Protected)

### Workspace Members
- `POST /ws-members/assign` - Assign member to workspace (Protected)
- `PATCH /ws-members/update` - Update member role (Protected)
- `DELETE /ws-members/remove` - Remove member from workspace (Protected)

### Boards
- `POST /boards` - Create board (Protected)
- `GET /boards` - Get all boards (Protected)
- `GET /boards/workspace/:id` - Get boards by workspace (Protected)
- `DELETE /boards/:id` - Delete board (Protected)

### Lists
- `POST /lists` - Create list (Protected)
- `GET /lists` - Get all lists (Protected)
- `GET /lists/board/:id` - Get lists by board (Protected)
- `DELETE /lists/:id` - Delete list (Protected)

### Tasks
- `POST /tasks` - Create task (Protected)
- `POST /tasks/assign` - Assign task to user (Protected)
- `GET /tasks` - Get all tasks (Protected)
- `GET /tasks/list/:id` - Get tasks by list (Protected)
- `DELETE /tasks/:id` - Delete task (Protected)

### Comments
- `POST /comments` - Create comment (Protected)
- `GET /comments` - Get all comments (Protected)

### Activity Logs
- `GET /activity-logs` - Get activity logs (Protected)

### Users
- `GET /users` - Get all users (Protected)
- `GET /users/workspaces/:id` - Get users by workspace (Protected)

## Frontend Pages

### Authentication Pages
- **Sign Up (/sign-up)**: User registration form with name, email, password fields
- **Login (/login)**: User login form with email and password fields
- **Logout**: Automatic logout functionality

### Dashboard (/dashboard)
Main application page with full workflow management capabilities:

#### Features:
- **Workspace Selection**: Dropdown to switch between workspaces
- **Statistics Display**: Shows total boards, lists, and tasks in current workspace
- **Board Management**: Create, view, and delete boards within workspace
- **List Management**: Create lists within boards, view tasks in each list
- **Task Management**: Create, assign, update status, and delete tasks
- **Member Management**: Add/remove workspace members, update roles
- **Comment System**: Add comments to tasks
- **Activity Logs**: View recent activities in modal

#### Modals:
- Create Workspace
- Assign Member to Workspace
- Create Board
- Create List (select board)
- Create Task (select board and list)
- Assign Task to User
- Add Comment to Task
- Update Member Role
- Delete Workspace (with email confirmation)
- View Activity Logs

### Logs Page (/logs)
- Dedicated page to view all activity logs
- Shows chronological list of all user actions
- Includes action type, user, and timestamp

## Installation & Setup

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn
- PostgreSQL database
- Git

### Clone Repository
```bash
git clone <repository-url>
cd workflow-management
```

### Backend Setup
```bash
cd server
npm install
```

### Frontend Setup
```bash
cd client
npm install
```

## Environment Configuration

### Backend (.env)
Copy the example environment file and configure your settings:

```bash
cp .env.example .env
```

Update the following variables in `server/.env`:
```env
PORT=3000
DB_DIALECT=postgres
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=your_db_username
DB_PASSWORD=your_db_password
DB_DATABASE=workflow
JWT_SECRET=your_jwt_secret_key
```

### Frontend (.env)
Copy the example environment file:

```bash
cp .env.example .env
```

Update in `client/.env`:
```env
API_BASE_URL=http://localhost:3000/api/
```

## Database Setup

1. Create a PostgreSQL database named `workflow`
2. The application will automatically create tables using Sequelize sync
3. For production, consider using migrations instead of sync

## Running the Application

### Development Mode

#### Backend
```bash
cd server
npm run start:dev
```
Server will run on `http://localhost:3000`

#### Frontend
```bash
cd client
npm start
```
Application will run on `http://localhost:4200`

### Production Mode

#### Backend
```bash
cd server
npm run start:prod
```

#### Frontend
```bash
cd client
npm run build
```
Serve the `dist/` folder using a web server

## Building for Production

### Build Commands
```bash
# Build both client and server
npm run build

# Build only server
npm run build:server

# Build only client
npm run build:client
```

### Production Deployment
1. Build both client and server
2. Configure production environment variables
3. Set up PostgreSQL database
4. Deploy server to your hosting platform
5. Serve client build files from a web server or CDN

## Testing

### Backend Tests
```bash
cd server
npm run test
npm run test:cov  # With coverage
npm run test:e2e  # End-to-end tests
```

### Frontend Tests
```bash
cd client
npm test
```

## API Documentation

The backend includes Swagger documentation. When running in development mode, visit:
`http://localhost:3000/api/docs`

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run tests
5. Submit a pull request

## License

This project is licensed under the UNLICENSED License.