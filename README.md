# Gym Management System

A full-stack web application developed using the MERN stack to simplify gym administration, member management and membership tracking.

## Overview

The Gym Management System provides a centralized platform for gym administrators to manage members, membership plans and membership status. It helps organize gym operations and makes member information easier to access and maintain.

## Features

### Authentication
- Gym administrator registration and login.
- JWT-based authentication.
- Protected API routes.
- Logout functionality.
- OTP-based password reset.

### Member Management
- Register new gym members.
- View all registered members.
- Search members.
- View individual member details.
- Update member information.
- Change member status.

### Membership Management
- Manage membership plans and pricing.
- Update member membership plans.
- View monthly members.
- Track memberships expiring within 3 days.
- Track memberships expiring within 4–7 days.
- View expired and inactive members.

### Backend Functionality
- RESTful API development.
- MongoDB database integration.
- Authentication middleware.
- Input validation and error handling.
- Database operations using Mongoose.

## Technology Stack

| Technology | Purpose |
|---|---|
| React.js | Frontend development |
| JavaScript | Application logic |
| Tailwind CSS | UI styling |
| Node.js | Backend runtime |
| Express.js | REST API development |
| MongoDB | Database |
| Mongoose | Database modelling |
| JWT | Authentication |
| Axios | API communication |
| Git & GitHub | Version control |

## Project Structure

```text
Gym-Management-System/
│
├── backend/
│   ├── Auth/
│   ├── Controllers/
│   ├── DBConn/
│   ├── Modals/
│   ├── Routes/
│   ├── index.js
│   └── package.json
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── Components/
│   │   ├── Pages/
│   │   └── ...
│   └── package.json
│
└── README.md
```

## Application Architecture

The application follows a client-server architecture.

```text
             React Frontend
                   |
                   |
              Axios API
                   |
                   |
             Express.js
                   |
            Authentication
               Middleware
                   |
                   |
              Controllers
                   |
                   |
              Mongoose
                   |
                   |
               MongoDB
```

- **Frontend:** React.js handles the user interface and user interactions.
- **Backend:** Node.js and Express.js handle API requests and application logic.
- **Authentication:** JWT-based authentication protects authorized routes.
- **Database:** MongoDB stores gym, member and membership information.

## Installation and Setup

### Prerequisites

- Node.js and npm
- MongoDB Community Server
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/Pranav29292/gym-management-mern
cd gym-management-mern
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Start the backend using the script configured in `backend/package.json`.

```bash
npm start
```

### 3. Frontend Setup

Open a separate terminal:

```bash
cd frontend
npm install
npm start
```

Ensure the frontend API configuration points to the running backend server.

## Database Configuration

- **Database:** MongoDB
- **Connection Type:** Local MongoDB Server
- **Database Name:** `gymBackend`
- **Port:** `27017`

### Setup

1. Install MongoDB Community Server.
2. Ensure the MongoDB service is running locally.
3. The application automatically connects to the `gymBackend` database.

**Connection String:**

```text
mongodb://localhost:27017/gymBackend
```

## Testing

The following application workflows are covered during testing:

- Gym registration and login.
- Valid and invalid login credentials.
- Protected API routes.
- Logout functionality.
- OTP verification and password reset.
- Member registration and retrieval.
- Member search and profile management.
- Membership plan updates.
- Member status changes.
- Membership expiry tracking.
- Database operations and API responses.

## AI-Assisted Development – Code0

**AI Development Tool:** [Code0 VS Code Extension](https://marketplace.visualstudio.com/items?itemName=frigga.code0)

Code0 was used as an AI-assisted development tool to support application development, debugging and code understanding.

### Development Activities

1. **Authentication and Error Handling:** Used Code0 to assist with login error handling and authentication workflow improvements. Verified successful and unsuccessful login scenarios.

2. **Backend API Development:** Used Code0 to assist with reviewing API implementation and backend request handling. Verified API endpoints and responses.

3. **Database Integration:** Used Code0 to review database-related implementation and operations. Verified data storage and retrieval.

4. **Input Validation:** Used Code0 to assist with reviewing validation and error-handling scenarios. Tested different input conditions.

5. **Debugging and Code Improvement:** Used Code0 to identify potential issues and review implementation. Tested suggested changes before applying them.

**Independent Verification:** AI-generated suggestions were reviewed, understood and independently tested before implementation to ensure correct application behaviour.

## Screenshots

Add screenshots demonstrating the following application functionalities:

- Login and registration.
- Dashboard.
- Member management.
- Member details.
- Membership management.

## Future Enhancements

- Role-based access control.
- Automated membership renewal notifications.
- Payment tracking and transaction history.
- Advanced analytics and reporting.

## Developer

**Pranav Karande**

Electronics and Computer Engineering | Final Year

GitHub: [Pranav29292](https://github.com/Pranav29292)

---

**Project:** Gym Management System  
**Technology:** MERN Stack
