Absolutely — I’ll generate a **professional, recruiter-friendly README.md** specifically tailored to the MERN Authentication project you built (with email verification, protected routes, HTTP-only cookie auth, dashboard, etc.).

Below is a **complete README.md** you can copy–paste directly into your repo.

---

# ✅ **README.md — MERN Authentication System**

```markdown
# MERN Authentication System (Email Verification + HTTP-Only Cookies)

A full-stack authentication system built with the **MERN stack** featuring:

✔ Secure login & signup  
✔ Email verification  
✔ JWT authentication using **HTTP-only cookies**  
✔ Protected routes (backend + frontend)  
✔ Minimal dashboard with logout  
✔ Clean folder structure for frontend + backend inside one repo  

This project is ideal for learning and real-world reference, and serves as a strong portfolio example for full-stack authentication.

---

## 🚀 Tech Stack

### **Frontend (React + TypeScript + Vite)**
- React 18
- TypeScript
- React Router
- Axios
- Tailwind CSS (if applicable)
- JWT handling via secure cookies

### **Backend (Node.js + Express + MongoDB)**
- Express.js
- MongoDB + Mongoose
- JSON Web Tokens (JWT)
- HTTP-only cookies for auth
- Nodemailer (for email verification)
- bcryptjs (password hashing)
- dotenv

---

## 📁 Folder Structure

```

react-authentication/
│
├── api/                 # Backend (Node + Express)
│   ├── config/
│   ├── controllers/
│   ├── routes/
│   ├── middlewares/
│   ├── models/
│   ├── email_templates/
│   ├── .env
│   └── index.js
│
├── src/                 # Frontend (React)
│   ├── components/
│   ├── pages/
│   ├── hooks/
│   ├── utils/
│   └── main.tsx
│
├── public/
├── package.json
├── vite.config.ts
├── README.md
└── .gitignore

````

---

## 🔐 Authentication Flow

1. **User registers**
   - Backend saves user
   - Sends email with verification link containing token

2. **User verifies email**
   - Token is validated  
   - User is marked as verified

3. **User logs in**
   - JWT is generated  
   - Sent to client as an **HTTP-only cookie** (more secure than localStorage)

4. **Protected routes**
   - Backend middleware reads cookie → validates token  
   - React redirects unauthorized users to `/login`

5. **Logout**
   - Backend clears cookie  
   - User is redirected to login page

---

## 📦 Installation & Setup

Clone the repository:

```bash
git clone https://github.com/Ajfranklin/mern-auth.git
cd mern-auth
````

---

## ⚙️ Backend Setup (api/)

```bash
cd api
npm install
```

Create `.env` file:

```
MONGO_URI=your_mongodb_url
JWT_SECRET=your_secret_key
EMAIL_USER=your_email
EMAIL_PASS=your_email_password
CLIENT_URL=http://localhost:5173
```

Start backend:

```bash
npm start
```

---

## 💻 Frontend Setup

From the project root:

```bash
npm install
npm run dev
```

---

## 🔥 API Routes (Backend)

| Method   | Endpoint                        | Protected  | Description                                                  |
| -------- | ------------------------------- | ---------  | ------------------------------------------------------------ |
| **POST** | `/api/auth/register`            | ❌ No      | Register a new user and send verification email              |
| **POST** | `/api/auth/verify-email`        | ❌ No      | Verify email using token sent to user                        |
| **POST** | `/api/auth/resend-verification` | ❌ No      | Resend verification email if token expired                   |
| **POST** | `/api/auth/login`               | ❌ No      | Login user and set JWT in an HTTP-only cookie                |
| **GET**  | `/api/auth/logout`              | ❌ No      | Logout user and clear authentication cookie                  |
| **GET**  | `/api/user/details`             | ✔️ Yes     | Fetch authenticated user details (requires valid JWT cookie) |

---

## 🛡️ Security Highlights

* Authentication handled with **HTTP-only cookies**
* JWT is not accessible via JavaScript → better protection against XSS
* Passwords hashed with bcrypt
* Email verification prevents unauthorized access
* Backend route middleware protects all secure endpoints

---

## 📝 License

This project is open-source and available under the **MIT License**.

---

## 👤 Author

**Franklin Rajadurai A**
Full Stack Web Developer
Crafting modern web experiences — front to back.

```
