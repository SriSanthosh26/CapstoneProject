# DoConnect - Q&A Platform

DoConnect is a Questions and Answers application where users can ask questions, answer questions, and interact with the community. Admins can moderate content and manage users.

## Sprint I Objectives (Completed)

✅ Create database schema (with relationships)
✅ CRUD operations on User and Admin (login, logout, register)
✅ Create React templates

## Project Structure

```
DoConnect/
├── backend/
│   ├── config/
│   │   └── database.js          # Database configuration
│   ├── models/
│   │   └── User.js              # User model with database operations
│   ├── controllers/
│   │   ├── authController.js    # Authentication logic
│   │   └── userController.js    # User management logic
│   ├── routes/
│   │   ├── authRoutes.js        # Auth endpoints
│   │   └── userRoutes.js        # User endpoints
│   ├── middlewares/
│   │   └── auth.js              # JWT authentication middleware
│   ├── server.js                # Express server entry point
│   ├── package.json             # Backend dependencies
│   └── .env.example             # Environment variables template
│
├── frontend/
│   ├── src/
│   │   ├── components/          # Reusable components
│   │   ├── pages/
│   │   │   ├── Login.js         # Login page
│   │   │   ├── Register.js      # Registration page
│   │   │   ├── Dashboard.js     # Dashboard (User/Admin)
│   │   │   └── UserProfile.js   # User profile page
│   │   ├── App.js               # Main App component
│   │   ├── App.css              # Global styles
│   │   └── index.js             # React entry point
│   ├── public/
│   │   └── index.html           # HTML template
│   └── package.json             # Frontend dependencies
│
├── database/
│   └── schema.sql               # SQL database schema
│
└── README.md                    # This file
```

## Database Schema

### Tables Created:
- **users** - User information and authentication
- **questions** - Questions asked by users
- **answers** - Answers to questions
- **comments** - Comments on answers
- **likes** - Likes on answers
- **messages** - Direct messaging between users
- **admin_logs** - Admin action logs

## Backend Setup

### Prerequisites
- Node.js (v14 or higher)
- MySQL Database
- npm

### Installation

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file from `.env.example`:
```bash
cp .env.example .env
```

4. Update `.env` with your database credentials:
```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=doconnect
JWT_SECRET=your_secret_key
```

5. Create database and run schema:
```bash
mysql -u root -p < ../database/schema.sql
```

6. Start the server:
```bash
npm run dev
```

Server runs on `http://localhost:5000`

## Frontend Setup

### Prerequisites
- Node.js (v14 or higher)
- npm

### Installation

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

App runs on `http://localhost:3000`

## API Endpoints (Sprint I)

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/logout` - Logout user
- `GET /api/auth/me` - Get current user

### Users
- `GET /api/users` - Get all users (Admin)
- `GET /api/users/:id` - Get user by ID
- `PUT /api/users/:id` - Update user profile
- `DELETE /api/users/:id` - Deactivate user (Admin)
- `POST /api/users/change-password` - Change password

## Test Users

After running the schema, you can create test users:

### User Account:
- Email: `user@example.com`
- Password: `password123`

### Admin Account:
- Email: `admin@example.com`
- Password: `admin123`

## Features Implemented (Sprint I)

### User Features:
✅ Register with email and username
✅ Login/Logout
✅ View and edit profile
✅ Change password

### Admin Features:
✅ Register and login as admin
✅ View all users
✅ Deactivate users (soft delete)
✅ View user details

## Next Steps (Future Sprints)

### Sprint II:
- Questions CRUD operations
- Answers CRUD operations
- Search functionality

### Sprint III:
- Comments on answers
- Like/Dislike functionality
- Chat feature

### Sprint IV:
- Admin approval workflow
- Email notifications
- Discussion thread management

## Technologies Used

### Backend:
- Express.js - Web framework
- MySQL - Database
- JWT - Authentication
- bcryptjs - Password hashing

### Frontend:
- React - UI library
- React Router - Client-side routing
- Axios - HTTP client

## Authentication

The application uses JWT (JSON Web Tokens) for authentication:
1. User logs in with email/password
2. Server returns JWT token
3. Token stored in localStorage
4. Token included in Authorization header for protected routes

## Running Both Servers

In separate terminals:

Terminal 1 (Backend):
```bash
cd backend
npm run dev
```

Terminal 2 (Frontend):
```bash
cd frontend
npm start
```

## Troubleshooting

### Database Connection Error:
- Ensure MySQL is running
- Check database credentials in `.env`
- Verify database name matches in `.env`

### Port Already in Use:
- Backend: Change PORT in `.env`
- Frontend: Use `PORT=3001 npm start`

### CORS Error:
- Ensure backend is running on correct port
- Update CORS configuration in `server.js` if needed

## Project reviewed for Sprint I
This completes the first sprint with all objectives achieved!
