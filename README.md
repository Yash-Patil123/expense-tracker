# 💰 Expense Tracker (Full Stack Project)

## 🚀 Overview

This is a full-stack **Expense Tracker Web Application** built using **Node.js, Express, MongoDB, and EJS**.
It allows users to manage their income and expenses with authentication and visual analytics.

---

## ✨ Features

* 🔐 User Authentication (Signup/Login)
* 📊 Dashboard with balance overview
* ➕ Add transactions (income/expense)
* ✏️ Edit transactions
* ❌ Delete transactions
* 📅 Monthly analysis using charts
* 🌙 Modern dark UI
* 📱 Responsive design

---

## 🛠️ Tech Stack

* **Frontend:** HTML, CSS, EJS
* **Backend:** Node.js, Express.js
* **Database:** MongoDB
* **Authentication:** bcrypt, express-session
* **Charts:** Chart.js

---

## 📂 Project Structure

expense-tracker/
│── models/
│   ├── user.js
│   ├── transaction.js
│── views/
│   ├── login.ejs
│   ├── signup.ejs
│   ├── dashboard.ejs
│   ├── edit.ejs
│── public/
│   ├── style.css
│   ├── dashboard.css
│── index.js
│── package.json

---

## ⚙️ Installation & Setup

1. Clone the repository:

```bash
git clone https://github.com/your-username/expense-tracker.git
cd expense-tracker
```

2. Install dependencies:

```bash
npm install
```

3. Start MongoDB (local):

```bash
mongod
```

4. Run the app:

```bash
node index.js
```

5. Open in browser:

```bash
http://localhost:8080
```

---

## 🔑 Environment Variables (Optional for deployment)

```
MONGO_URL=your_mongodb_connection_string
```

---

## 📸 Screenshots

### 🔐 Login Page
![Login](screenshots/login.png)

### 📝 Signup Page
![Signup](screenshots/signup.png)

### 📊 Dashboard
![Dashboard](screenshots/dashboard.png)

### ⚙️ Operations (Add/Edit/Delete)
![Operations](screenshots/operations.png)

### 📈 Charts
![Charts](screenshots/charts.png)



## 📌 Future Improvements

* 📂 Category-based filtering
* 📈 Advanced analytics
* 🌐 Deployment (Render)

---

## 👨‍💻 Author

**Yash Patil**

---

## ⭐ Conclusion

This project demonstrates full-stack development including authentication, CRUD operations, and data visualization.

