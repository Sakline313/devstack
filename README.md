# 🧱 Dev Stack Builder

**Dev Stack Builder** is an interactive web application designed to help developers explore modern frontend, backend, database, language, styling, and DevOps technologies side-by-side and assemble their ideal project tech stack.

🔗 **Live Demo:** [Dev Stack Builder on Vercel](https://devstackio-azure.vercel.app)

---

## 🛠️ Technologies Used

- **React.js** (with TypeScript)
- **Tailwind CSS**
- **Vite**
- **React-Toastify** (for real-time notifications)
- **Lucide React** (for clean UI icons)
- **JSON** (for structured technology data)

---

## ✨ Key Features

1. **Interactive Stack Builder & Live Sidebar:** Browse categorized technology cards with ratings and difficulty badges, and add selected tools directly into a live **Your Stack** sidebar panel.
2. **Duplicate Prevention & Toast Notifications:** Prevents adding the same technology more than once and displays instant toast alerts for adding, duplicate warnings, removing individual items, or clearing the entire stack.
3. **Fully Responsive UI & Shared Gradient Theme:** Adapts seamlessly across mobile (with a collapsible hamburger menu), tablet, and desktop screens, styled with a single customizable CSS gradient variable.

---

## ❓ React Core Questions & Answers

### 1. What is JSX, and why is it used in React?
JSX (JavaScript XML) is a syntax extension for JavaScript that allows us to write HTML-like code directly inside React components. It makes building and visualizing the UI structure much easier, cleaner, and more readable alongside JavaScript logic.

### 2. What is the difference between props and state?
- **Props** (short for properties) are read-only data passed down from a parent component to a child component. A child component cannot modify the props it receives.
- **State** is internal, mutable data managed inside a component itself. Whenever state changes, React automatically re-renders that component to update the UI.

### 3. What does the `useState` hook do, and where did you use it in this project?
The `useState` hook lets functional components store and update state variables. In this project, I used `useState` to:
- Store the fetched `technologies` array from the JSON file.
- Keep track of the user's `selectedStack` items.
- Manage the `loading` spinner state while data is being fetched.
- Toggle the mobile hamburger navigation menu (`isMobileMenuOpen`).

### 4. What does the `useEffect` hook do, and why did you need it to load the JSON data?
The `useEffect` hook allows components to perform side effects such as fetching data, updating the DOM, or setting up timers after rendering. I needed `useEffect` with an empty dependency array (`[]`) to fetch `/technologies.json` once when the component first mounts, preventing infinite re-render loops.

### 5. Why does every item in a `.map()` list need a unique `key` prop?
A unique `key` prop helps React identify which specific items in a list have been added, changed, or removed. This allows React to update only the modified elements in the DOM efficiently instead of re-rendering the entire list.

### 6. What is conditional rendering? Show one place you used it.
Conditional rendering means showing or hiding different UI elements depending on a specific condition. In `StackSidebar.tsx`, I used conditional rendering (`selectedStack.length === 0 ? (...) : (...)`) to display an empty stack message when no technology is selected, and render the list of selected technologies along with the "Remove All" button once items are added.

### 7. How do you pass data from a parent component to a child component, and how does a child send something back to the parent?
- **Parent to Child:** Data is passed down via **props** as attributes on the child component tag (e.g., `<TechCard tech={tech} isAdded={...} />`).
- **Child to Parent:** The parent passes a callback function down as a prop (e.g., `onAddToStack={handleAddToStack}`), and the child calls that function with the relevant data when an event (like a button click) happens.