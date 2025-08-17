
# Todo App with User Authentication

A full-stack **Todo application** where users can **sign up, log in, and manage their own tasks**. Each user can create, update, complete, and delete their personal todos. The app demonstrates **secure authentication** using JWT and bcrypt.

---

## **Tech Stack**

- **Frontend:** React.js  
- **Backend:** Node.js, Express.js  
- **Database:** MongoDB  
- **Authentication:** JWT (JSON Web Token), bcrypt (password hashing)  
- **HTTP Requests:** Axios  
- **Styling:** CSS

---

## **Features**

- **User Authentication**
  - Signup with username and password
  - Login with JWT authentication
  - Protected dashboard route accessible only to logged-in users

- **Todo Management**
  - Add new todos
  - Mark todos as complete/incomplete
  - Delete todos
  - User-specific todos (each user only sees their own)

- **UI / UX**
  - Responsive and simple dashboard
  - Aligned input and button for adding todos
  - Completed tasks visually marked (line-through)

---

## **Project Structure**

```

frontend/       # React app
├─ src/
├─ pages/
├─ Dashboard.jsx
├─ Login.jsx
├─ Signup.jsx
├─ App.js
└─ style.css
backend/        # Node.js + Express API
├─ models/
├─ Todo.js
├─ User.js
├─ routes/
├─ todoRoutes.js
├─ authRoutes.js
├─ middleware/
└─ authMiddleware.js
├─ server.js

````

---

## **Installation & Setup**

### Backend
1. Navigate to the `backend` folder:
```bash
cd backend
````

2. Install dependencies:

```bash
npm install
```

3. Create a `.env` file with:

```
MONGO_URI=<your-mongodb-uri>
JWT_SECRET=<your-jwt-secret>
PORT=5000
```

4. Start backend server:

```bash
npm run dev
```

### Frontend

1. Navigate to the `frontend` folder:

```bash
cd frontend
```

2. Install dependencies:

```bash
npm install
```

3. Start frontend server:

```bash
npm start
```

The frontend will run on `http://localhost:3000` and backend on `http://localhost:5000`.

---

## **Usage**

1. **Signup:** Create a new account with username and password
2. **Login:** Access your dashboard with JWT authentication
3. **Dashboard:** Add, complete, or delete your todos
4. **Logout:** Clear session (optional)

---

## **Security**

* Passwords are securely hashed using **bcrypt**
* JWT tokens ensure that only authenticated users can access their dashboard
* Each user can only see and modify their own todos

---

## **Screenshots**

**Signup Page**  
![Signup Page](images/Signup.png)

**Login Page**  
![Login Page](images/Login.png)

**Dashboard**  
![Dashboard](images/Dashboard.png)


---

## **Future Improvements**

* Add **due dates and reminders** for tasks
* Add **categories or tags** for todos
* Deploy frontend and backend for a **live demo**
* Add **dark mode toggle** for UI

---
