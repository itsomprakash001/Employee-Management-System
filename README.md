# 🚀 Employee Management System (EMS)

A modern, full-stack **Employee Management System (EMS)** built with React, Vite, Node.js, Express, MongoDB Atlas, Clerk, Cloudinary, and Google Gemini AI.

EMS is designed to simplify company workforce management through a secure, role-based platform. It enables organizations to manage employees, departments, salaries, leave requests, profiles, and authentication with company-level data isolation.

---

## ✨ Key Features

- 🔐 Secure authentication and authorization
- 🏢 Multi-company management
- 👥 Role-based access control (RBAC)
- 👨‍💼 Employee management
- 🏬 Department management
- 💰 Salary management
- 📝 Leave management and approval workflows
- 📊 Role-specific dashboards
- ☁️ Cloudinary profile image storage
- 🤖 Google Gemini AI assistant integration
- 🛡️ Company-level data isolation
- 🌐 Production deployment support

---

## 🔐 Authentication & Authorization

EMS uses **Clerk** for authentication and provides additional backend security.

### Authentication Features

- Clerk-based authentication
- Company account registration
- Email verification
- Secure login and logout
- JWT-based backend authentication
- Protected frontend routes
- Protected backend APIs
- Authenticated API requests

The backend validates authenticated users before allowing access to protected resources.

---

## 🏢 Company Management

EMS supports company-based employee management.

### Features

- Create a company during registration
- Unique company name validation
- First registered user becomes the company head
- Company head is assigned the `admin` role
- Employees are associated with a specific `companyId`
- Company-specific resource management
- Secure separation of company data

Each company operates independently.

---

## 👥 Role-Based Access Control (RBAC)

EMS implements a hierarchical permission system.

### User Roles

| Role | Level |
|---|---:|
| Admin / Company Head | 5 |
| Manager | 4 |
| HR | 3 |
| Team Lead (TL) | 2 |
| Employee | 1 |

Permissions are enforced on the **backend**, not just through frontend UI restrictions.

### Role Permissions

#### 👑 Admin / Company Head
- Manage company employees
- Manage departments
- Manage salaries
- View and manage leave requests
- Manage lower-level users
- Access company-wide dashboard

#### 💼 Manager
- Manage employees according to role hierarchy
- Manage departments
- Manage salaries
- Manage eligible employee leaves
- Access management dashboard

#### 🧑‍💻 HR
- Manage eligible employees
- Add employees subject to HR employee limits
- Manage eligible employee information
- Access management dashboard

#### 👨‍🏫 Team Lead
- Manage eligible employees
- Approve or reject eligible employee leave requests
- Access management dashboard

#### 👤 Employee
- View personal profile
- View salary information
- Apply for leave
- View personal leave requests
- Edit eligible pending leave requests
- Manage personal settings

---

## 🛡️ Role Hierarchy

The backend uses role levels to determine management permissions.

```text
Admin
  │
  ▼
Manager
  │
  ▼
HR
  │
  ▼
Team Lead
  │
  ▼
Employee
```

### Permission Rules

- Higher-level users can manage eligible lower-level users.
- Users cannot manage users at the same level.
- Users cannot manage users above their role level.
- Backend middleware validates permissions before executing protected operations.

---

## 🏢 Multi-Company Data Isolation

EMS uses `companyId` to isolate company-related resources.

### Company-Specific Models

```text
User
Employee
Department
Salary
Leave
```

Every major company-related resource is associated with its respective company.

### Example

```text
Company A
├── Admin
├── Manager
├── HR
├── Team Lead
└── Employees

Company B
├── Admin
├── Manager
├── HR
├── Team Lead
└── Employees
```

**Security:** Company A administrators cannot access Company B employees or other company-specific resources.

---

## 👨‍💼 Employee Management

EMS provides employee information management functionality.

### Features

- Add employees
- View employee details
- Edit employee information
- Employee profile management
- Profile image upload
- Department assignment
- Designation management
- Gender information
- Marital status
- Date of birth
- Employee ID
- Salary information

Employee profile images are stored using **Cloudinary**.

---

## 🏬 Department Management

Departments are managed independently for each company.

### Features

- Create departments
- View departments
- Edit departments
- Delete departments
- Department descriptions
- Company-specific department management
- Duplicate department name prevention within the same company

Only authorized management roles can manage departments.

---

## 💰 Salary Management

EMS provides salary management functionality for employee compensation records.

### Features

- Add salary records
- Edit salary information
- View salary details
- Maintain salary history
- Basic salary
- Allowances
- Deductions
- Net salary
- Payment date
- Payment status

### Salary Relationships

Salary records are associated with:

```text
Employee
   │
   ▼
Company
```

This ensures salary information remains associated with the correct employee and company.

---

## 📝 Leave Management

Employees can submit leave requests through the system.

### Supported Leave Types

- Casual Leave
- Sick Leave
- Annual Leave
- Emergency Leave

### Leave Information

Each leave request contains:

- Leave type
- Start date
- End date
- Total leave days
- Reason
- Approval status

### Leave Statuses

| Status | Description |
|---|---|
| Pending | Waiting for approval |
| Approved | Leave request approved |
| Rejected | Leave request rejected |

### Leave Approval Hierarchy

Leave approval follows the role hierarchy.

```text
Admin
 ├── Manager
 ├── HR
 ├── Team Lead
 └── Employee

Manager
 ├── HR
 ├── Team Lead
 └── Employee

HR
 ├── Team Lead
 └── Employee

Team Lead
 └── Employee
```

### Leave Approval Rules

- Users can approve or reject only eligible employees' leave requests.
- Users cannot approve or reject their own leave requests.
- The company head (`admin`) cannot apply for leave.
- Leave approval permissions are validated on the backend.

---

## 📊 Dashboards

EMS provides separate dashboards based on user roles.

### Management Dashboard

Available to:

```text
Admin
Manager
HR
Team Lead
```

Provides access to company management functionality according to the authenticated user's permissions.

### Employee Dashboard

Available to:

```text
Employee
```

Employee dashboard features:

- Dashboard overview
- Personal profile
- Salary information
- Apply for leave
- My leave requests
- Edit eligible pending leave requests
- Personal settings

---

## 🤖 Google Gemini AI Assistant

EMS includes **Google Gemini AI** as an AI assistant integration.

The integration provides AI-powered assistance through Google's Gemini models.

### AI Capabilities

- AI-powered conversational assistance
- Intelligent response generation
- AI integration using the Gemini API

### AI Technology

| Technology | Purpose |
|---|---|
| Google Gemini AI | AI-powered assistant |
| Gemini API | Communication with Gemini models |

### Environment Configuration

Add the Gemini API key to the backend environment file:

```env
GEMINI_API_KEY=your_gemini_api_key
```

**Security considerations:**

- Keep the Gemini API key on the backend.
- Never expose the API key through frontend environment variables.
- Never commit API keys or private credentials to GitHub.

---

## ☁️ Cloudinary Integration

EMS uses **Cloudinary** for employee profile image storage and management.

### Stored Information

```text
profileImage
profileImagePublicId
```

The Cloudinary public ID helps manage uploaded images and remove them when required.

---

## 🗄️ Database Architecture

EMS uses **MongoDB Atlas** as its cloud database.

### Main Database Models

```text
User
Company
Employee
Department
Salary
Leave
```

MongoDB ObjectIds maintain relationships between different database models.

### Database Relationship Overview

```text
Company
   │
   ├── Users
   │
   ├── Employees
   │
   ├── Departments
   │
   ├── Salaries
   │
   └── Leaves
```

Company-specific records are associated with their respective company.

---

## 🛠️ Technology Stack

### Frontend

- React
- Vite
- React Router
- Axios
- Tailwind CSS
- Clerk React

### Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- Clerk Express
- JWT
- Multer
- Cloudinary

### Artificial Intelligence

- Google Gemini AI
- Gemini API

### Database

- MongoDB Atlas

### Authentication

- Clerk
- JWT

### Cloud Storage

- Cloudinary

### Deployment & Version Control

- Render
- GitHub

---

## 📁 Project Structure

```text
EMS/
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── dashboard/
│   │   │   ├── departments/
│   │   │   ├── employee/
│   │   │   ├── leave/
│   │   │   ├── salary/
│   │   │   ├── settings/
│   │   │   └── EmployeeDashboard/
│   │   │
│   │   ├── context/
│   │   ├── pages/
│   │   ├── utils/
│   │   ├── api.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   │
│   ├── package.json
│   ├── vite.config.js
│   └── .env
│
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── utils/
│   ├── index.js
│   ├── package.json
│   └── .env
│
└── README.md
```

---

## ⚙️ Environment Variables

Configure environment variables separately for the frontend and backend.

### Frontend Configuration

Create:

```text
frontend/.env
```

Add:

```env
VITE_API_URL=https://your-backend.onrender.com
VITE_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key
```

**Important:** Variables prefixed with `VITE_` are exposed to the frontend. Never store private API keys or secrets in this file.

### Backend Configuration

Create:

```text
server/.env
```

Add:

```env
# MongoDB Atlas
ATLASDB_URL=your_mongodb_atlas_connection_string

# JWT
JWT_KEY=your_jwt_secret

# Cloudinary
CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret

# Clerk Authentication
CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key
CLERK_SECRET_KEY=your_clerk_secret_key

# Google Gemini AI
GEMINI_API_KEY=your_gemini_api_key

# Frontend URL
CLIENT_URL=https://your-frontend.onrender.com
```

Never commit `.env` files containing credentials or secrets to GitHub.

---

## 💻 Local Development Setup

Follow these steps to run EMS locally.

### Prerequisites

Install the following:

- Node.js
- npm
- MongoDB Atlas account
- Clerk account
- Cloudinary account
- Google Gemini API key

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/YOUR_REPOSITORY.git
```

Navigate to the project directory:

```bash
cd EMS
```

### 2. Install Frontend Dependencies

```bash
cd frontend
npm install
```

Start the frontend development server:

```bash
npm run dev
```

Frontend runs at:

```text
http://localhost:5173
```

### 3. Install Backend Dependencies

Open another terminal:

```bash
cd EMS/server
npm install
```

Start the backend:

```bash
npm start
```

Backend runs at:

```text
http://localhost:5000
```

Make sure the required environment variables are configured before starting the application.

---

## 🔌 API Configuration

EMS uses environment-based API configuration instead of hard-coded API URLs.

Example import:

```javascript
import API_URL from "../api";
```

### Local Development

```env
VITE_API_URL=http://localhost:5000
```

### Production

```env
VITE_API_URL=https://your-backend.onrender.com
```

This allows the frontend to communicate with the appropriate backend environment.

---

## 🌐 Production Deployment

EMS supports deployment using **Render**.

### Backend Deployment

Create a new Render Web Service.

Recommended configuration:

| Setting | Value |
|---|---|
| Root Directory | `server` |
| Build Command | `npm install` |
| Start Command | `npm start` |

The backend should use:

```javascript
const PORT = process.env.PORT || 5000;
```

For Render deployment, the server should listen on:

```text
0.0.0.0
```

Add all required backend environment variables through the Render dashboard.

### Frontend Deployment

Create a Render Static Site.

Recommended configuration:

| Setting | Value |
|---|---|
| Root Directory | `frontend` |
| Build Command | `npm install && npm run build` |
| Publish Directory | `dist` |

Configure the frontend environment variables:

```env
VITE_API_URL=https://your-backend.onrender.com
VITE_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key
```

---

## 🔄 React Router Configuration

EMS uses React Router with `BrowserRouter`.

To support direct navigation and page refreshes, configure a rewrite rule in Render.

| Setting | Value |
|---|---|
| Source | `/*` |
| Destination | `/index.html` |
| Action | Rewrite |

This ensures routes work correctly when accessed directly.

### Example Routes

```text
/login
/admin-dashboard
/admin-dashboard/employees
/admin-dashboard/salary
/employee-dashboard
/employee-dashboard/profile
```

---

## 🔒 Security Implementation

EMS implements multiple layers of security.

### Security Features

- Clerk authentication
- JWT-based backend authentication
- Protected frontend routes
- Backend authentication middleware
- Role-based authorization
- Role hierarchy validation
- Company-level data isolation
- Backend permission validation
- Secure environment variable management
- MongoDB Atlas
- Cloudinary image storage

**Important:** Frontend route protection alone is not sufficient. Backend APIs must independently validate authentication, authorization, and company ownership before providing access to protected resources.

---

## 🧪 Production Build

To generate the frontend production build:

```bash
cd frontend
npm run build
```

The production files are generated inside:

```text
frontend/dist/
```

A Vite bundle-size warning does not necessarily indicate a build failure if the build completes successfully.

---

## 📌 Important Notes

### Environment Variables

Never commit the following files:

```text
.env
.env.local
```

Never expose sensitive credentials such as:

- MongoDB passwords
- JWT secrets
- Clerk secret keys
- Cloudinary API secrets
- Gemini API keys

### Application URLs

**Local Development**

```text
Frontend: http://localhost:5173
Backend:  http://localhost:5000
```

**Production**

```text
Frontend: https://your-frontend.onrender.com
Backend:  https://your-backend.onrender.com
```

Replace these placeholder URLs with your actual deployment URLs.

---

## 🚧 Future Improvements

Potential enhancements for future versions:

- Advanced employee search and filtering
- Pagination
- Attendance management
- Payroll automation
- Email notifications
- Leave balance tracking
- Employee performance management
- Audit logs
- Advanced analytics and reporting
- Automated database backups
- More granular permissions
- Improved frontend bundle optimization
- Expanded AI assistant capabilities

---

## 🎯 Project Goals

The primary goal of EMS is to provide organizations with a centralized, secure, and scalable platform for managing employee-related operations.

By combining modern web technologies, role-based authorization, cloud services, and AI integration, EMS aims to simplify workforce management and improve organizational productivity.

---

## 👨‍💻 Author

Om Prakash

---

## ⭐ Support

If you find this project useful, consider giving it a ⭐ on GitHub.

Contributions, suggestions, and feedback are welcome!

---

**Built with ❤️ using React, Node.js, MongoDB, Clerk, Cloudinary, and Google Gemini AI.**




