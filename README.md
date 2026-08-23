# 🎯 Number Guessing Game (Web Application)

A modern, responsive, browser-based Number Guessing Game adapted from a classic C game implementation (`main.c`).

---

## 🎮 Game Rules & Features

* **Target Range**: Guess a secret integer between **1 and 50**.
* **Attempts Limit**: You have a maximum of **5 attempts**.
* **Interactive Hints**: 
  * If your guess is too high: `Think smaller! 😏 The secret number is below <guess>.`
  * If your guess is too low: `Think higher! 😜 The secret number is above <guess>.`
* **Input Validation**: Rejects empty inputs, text, decimals, and numbers outside 1–50 without consuming attempts.
* **Game Over & Restart**: Displays the secret number on game over and allows restarting via the **Play Again** button.
* **Modern UI**: Sleek dark-mode glassmorphic interface with responsive layout for mobile and desktop.

---

## 📁 Project Structure

```
.
├── index.html       # Game structure & accessible UI elements
├── style.css        # Sleek dark-mode design & animations
├── script.js        # Pure Vanilla JavaScript game logic
├── main.c           # Original C implementation
└── README.md        # Documentation
```

---

## 🚀 How to Run Locally

Open `index.html` directly in any web browser, or serve it using any local HTTP server:

```bash
# Using Python
python -m http.server 3000

# Using Node.js
npx serve .
```

Then visit [http://localhost:3000](http://localhost:3000) in your browser.
