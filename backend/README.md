## 🎨 Frontend (React UI)

The frontend provides a modern, responsive interface for real-time password analysis and secure password generation.

---

### ✨ Features

* 🔐 Password input with show/hide toggle
* ⚡ Real-time strength analysis
* 📊 Dynamic strength meter (progress bar)
* ⏱ Crack time display
* ⚠ Warning messages for weak/common passwords
* 🔑 Password generator with customization
* 🎨 Clean cybersecurity-themed UI

---

### 🧠 Frontend Tech Stack

* React.js
* HTML5 / CSS3
* JavaScript (ES6+)
* Axios (for API calls)

---

### 📂 Frontend Structure

```bash
frontend/
│── src/
│   │── components/
│   │   ├── PasswordChecker.js
│   │   ├── PasswordGenerator.js
│   │── App.js
│   │── index.js
│── public/
│── package.json
```

---

### ⚙️ Frontend Setup

#### 1. Navigate to frontend folder

```bash
cd frontend
```

#### 2. Install dependencies

```bash
npm install
```

#### 3. Start development server

```bash
npm start
```

Frontend will run at:

```bash
http://localhost:3000
```

---

### 🔌 API Integration

Frontend communicates with backend using HTTP requests:

```javascript
axios.post("http://127.0.0.1:5000/analyze", {
  password: userInput
})
.then(res => {
  console.log(res.data);
});
```

---

### 🔄 Data Flow

```text
User Input → React UI → API Request → Flask Backend → JSON Response → UI Update
```

---

### 📸 UI Preview (Optional)

*Add screenshots here to showcase your UI*

Example:

```
![App Screenshot](screenshots/app.png)
```

---

### ⚠️ Notes

* Ensure backend is running before starting frontend
* Update API URL if deployed online
* Use `.env` file for production API endpoints

---

### 🚀 Future Frontend Improvements

* Dark mode toggle 🌙
* Animated strength meter
* Password history tracking
* Accessibility improvements

---
