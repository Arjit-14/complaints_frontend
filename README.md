Complaint Management System
A full-stack Complaint Management System where users can register complaints and admins can review, update status, and add remarks. Built with role-based access control, JWT authentication, and a clean separation of frontend and backend.

Frontend: https://complaints-frontend-k3m1.vercel.app/

Tech Stack

Frontend
React
Fetch API
JWT-based authentication
Conditional rendering (User/Admin dashboards)

Backend
Node.js
Express.js
MongoDB (Atlas)
Mongoose
JWT (Authentication & Authorization)
bcryptjs (Password hashing)

Deployment
Frontend: Vercel
Backend: Render
Database: MongoDB Atlas

CI/CD: GitHub → Vercel / Render

Roles

1. User
Sign up & login
Create complaints
View own complaints
Track complaint status
View admin remarks

2. Admin
Login as admin
View all complaints (from all users)
Update complaint status
Add admin remarks
View user details using MongoDB populate()

Authentication & Authorization Flow
User logs in with username & password
Password is hashed and compared with stored hash
On success, JWT token is generated
Token is sent to frontend
Frontend sends token in Authorization header:
Authorization: Bearer <token>

Backend middleware:
authMiddleware → verifies token
adminMiddleware → checks user role

Protected routes are allowed only if checks pass

Backend API Routes

Auth Routes

Method	Route	Access
POST	/signup	Public
POST	/login	Public

User Routes
Method	Route	Access
GET	/complaints	Authenticated User
POST	/complaints	Authenticated User

Admin Routes
Method	Route	Access
GET	/admin/complaints	Admin only
PUT	/admin/complaints/:id	Admin only

Database Design

User Schema
{
  userName: String,
  password: String,
  role: "user" | "admin"
}

Complaint Schema
{
  title: String,
  description: String,
  status: String,
  adminRemark: String,
  userId: ObjectId (ref: User),
  timestamps
}


Admin dashboard uses .populate("userId") to show user details.

.env files are ignored via .gitignore for security.

Security Considerations
Passwords are never stored in plain text
JWT used for stateless authentication
Role-based authorization for admin routes
Note: Token is stored in localStorage
→ Can be improved by using HTTP-only cookies to mitigate XSS

 Status Codes Used
Code	Meaning
200	OK
201	Resource created
400	Bad request / missing fields
401	Unauthorized (invalid credentials / token)
403	Forbidden (no access rights)
404	Resource not found
409	Conflict (duplicate user)
500	Server error


JWT authentication vs authorization
Role-based access control
MongoDB schema design & relationships
Using populate() for joins
Secure backend API design
Real-world deployment issues (env vars, Atlas auth, Vercel root dir)
Debugging production bugs
Pagination for complaints
Status enum enforcement with dropdown UI

Possible Improvements
Search & filters
HTTP-only cookies for tokens
Refresh token implementation

Admin analytics dashboard
