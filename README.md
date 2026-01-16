# Queue Management Application (React Logic Practice)

This is a functional practice project focused on mastering **React Fundamentals** and **State Management**. The goal of this project was to build a robust queue system logic without focusing on UI/UX or CSS styling.

## 🚀 Key Learning Objectives
The main focus was to understand how data flows between components in a React application.

### 1. State Management & Lifting State Up
- Managed the global `queue` state in the parent component (`App.js`).
- This allows sibling components (`QueueForm` and `DisplayQueue`) to stay in sync.

### 2. Props & Callback Functions
- Passed functions like `addToQueue`, `updateFromQueue`, and `removeFromQueue` as props to child components.
- Practiced **"Communication from Child to Parent"** by triggering these functions from child buttons.

### 3. Immutable Data Patterns
- **Adding:** Used the spread operator `[...]` to add new objects to the state array.
- **Updating:** Implemented `.map()` to find a specific customer by `id` and update their status safely.
- **Deleting:** Used `.filter()` to remove customers from the list without mutating the original state.

### 4. Component Scope & Logic
- Solved JavaScript scope issues by passing specific `customer` objects into handler functions within a `.map()` loop.
- Implemented conditional button text and logic based on the current status of the customer (`Waiting`, `Serving`, `Completed`).

## 🛠️ Tech Stack
- **React.js** (Functional Components & Hooks)
- **Vite** (Build tool)
- **JavaScript (ES6+)**

## 📖 Functional Notes (Personal Reference)
- Always use an arrow function in `onClick` when passing arguments: `onClick={() => handler(id)}`.
- Unique IDs are generated using `Date.now()` for simple local practice.
- The `handleUpdate` function manages the lifecycle of a queue item from entry to removal.

---
*Note: This project is part of my 70-hour React & Next.js learning journey (Hitesh Choudhary). Focus is 100% on logic and 0% on CSS.*
