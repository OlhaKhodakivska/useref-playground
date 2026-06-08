# useRef Playground

## Overview

This project was created to practice and demonstrate the use of the React `useRef` Hook.

The application contains several practical examples that show how `useRef` works, how it differs from `useState`, and when it should be used in real-world React applications.

---

## Learning Objectives

The main goals of this project are:

* Working with DOM references using `useRef`
* Managing focus programmatically
* Implementing form validation with focus control
* Storing values without triggering re-renders
* Tracking component render counts
* Understanding the difference between `useRef` and `useState`

---

## Features

### 1. Focus Management

A text input is connected to a React Ref.

Features:

* Set focus to the input field
* Clear the input field and automatically restore focus

Concepts used:

* `useRef`
* DOM element references
* Programmatic focus control

---

### 2. Form Validation with useRef

A simple form contains:

* Name field
* Email field

Features:

* Automatic focus on the Name field when the component loads
* Focus jumps to the Name field if it is empty
* Focus jumps to the Email field if the email is missing
* Successful submission when all fields are completed

Concepts used:

* `useRef`
* `useEffect`
* Form validation
* Focus management

---

### 3. Storing Values Without Re-render

This section demonstrates that Ref values persist between renders but do not trigger UI updates.

Features:

* Note input field
* State value display
* Ref value storage
* Render counter
* Button to update only the Ref value

Concepts used:

* `useRef`
* `useState`
* Render tracking
* Persistent mutable values

---

### 4. useRef vs useState Comparison

Two counters are implemented:

#### State Counter

* Updates immediately in the UI
* Triggers a re-render

#### Ref Counter

* Updates internally
* Does not trigger a re-render
* Becomes visible only after manually displaying the stored value

Concepts used:

* `useRef`
* `useState`
* React rendering behavior

---

## Technologies

* React 19
* JavaScript (ES6+)
* Vite
* HTML5
* CSS3

---

## Project Structure

```text
src/
│
├── App.jsx
├── main.jsx
└── index.css
```

---

## Key Takeaways

### When to use State

Use `useState` when:

* The value should be displayed in the UI
* UI updates are required after changes
* React should trigger a re-render

Examples:

* Form fields
* Counters
* Loading states
* Error messages

### When to use Ref

Use `useRef` when:

* Accessing DOM elements
* Managing focus
* Storing timer IDs
* Keeping previous values
* Saving mutable values without re-rendering

Examples:

* Input references
* Timers
* External library instances
* Render counters

---

## Installation

Clone the repository:

```bash
git clone <repository-url>
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the application in your browser:

```text
http://localhost:5173
```

---

## Reflection

This project demonstrates the practical difference between `useRef` and `useState`.

The most important lesson is:

* `useState` updates the UI and triggers re-renders.
* `useRef` stores values between renders without triggering re-renders.

Understanding this distinction is essential for building efficient React applications.
