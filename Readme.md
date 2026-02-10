# React Destructured 🚀

> A handcrafted mini React + ReactDOM implementation built to understand what really happens under the hood of JSX and rendering.

## 🎯 Project Goal
This project recreates the heart of React in a simplified way to demonstrate:
- How JSX becomes JavaScript objects
- How `createElement` builds a virtual structure
- How a custom renderer converts that structure into real DOM
- Why recursion is essential for nested components

---

## 📁 Project Structure
```
React-destructured/
├── index.html      # HTML entry point
├── app.js          # Sample usage of custom React
├── Myreact.js      # Custom React (createElement)
├── reactDom.js     # Custom ReactDOM (render)
├── package.json    # Dependencies & scripts
└── README.md       # Documentation
```

---

## ⚙ Prerequisites
- Node.js
- npm or yarn

---

## 🚀 Installation

```bash
# Clone the repo
git clone <your-repo-url>

# Navigate to folder
cd React-destructured

# Install dependencies
npm install
```

### Run the project
```bash
npm start
```
Open → **http://localhost:1234**

---

## 🧩 Core Features

### 1. Custom React – `createElement()`
- Builds a React-like element object
- Stores:
  - type
  - props
  - children
- Mimics JSX output

### 2. Custom ReactDOM – `render()`
- Converts virtual elements → real DOM
- Handles:
  - Text nodes
  - Nested elements
  - Props except `children`
- Uses recursion to walk the tree

---

## 🧠 What You Will Learn
- Difference between:
  - JSX vs JavaScript objects
  - DOM nodes vs React elements
- How `props.children` actually behaves
- Why React needs recursion
- Mental model of React Fiber basics
- How real ReactDOM.render works internally

---

## 💻 Example

```javascript
import React from "./Myreact"
import { render } from "./reactDom"

const div = <div>hi there <b>hii</b></div>

render(div, document.getElementById("root"))
```

---

## 🛠 Built With
- Parcel – bundler
- Babel – JSX transpiler
  - @babel/core
  - @babel/preset-react

---

## 🚧 Future Enhancements
- Event handling (onClick, onChange)
- className → class mapping
- Basic diffing algorithm
- Functional component support
- Fragment support

---

## 👤 Author
**Durgaprasad**  
Built as a learning project to truly understand React i