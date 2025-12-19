# Lab 3 Context API Implementation (Lab 10.3 - Context API)
# Author
Dewan Mahmud (Rocky)
Software Engineering Student - Per Scholas

# Project Overview
- This project is a React Todo application built to practice state management using the Context API. The app demonstrates how shared state can be managed efficiently across multiple components without excessive prop passing.
Through this lab, I focused on understanding component hierarchy, data flow, prop drilling, and how Context API solves common scaling issues in React applications.

# Key Concepts Learned

## Parent–Child Component Structure
- React applications are structured using a parent–child component hierarchy, where data flows from parent components down to child and sub-child components.

## Prop Drilling
- Prop drilling occurs when data is passed through multiple layers of components until it reaches the component that needs it. While this approach works for small applications, as explained by our instructor Tishana, it can become challenging and repetitive as the component tree grows.

## Context API
- The Context API allows shared state (such as todos, filters, or theme) to be accessed directly by components that need it—without prop drilling. This results in cleaner, more maintainable code.

# Visual Explanation (Diagram) - stored in the project root folder as flowchart.jpg (renamed from Image20251217110041.jpg for lab use)

## The following diagram was given by a flowchart shared by my instructor, Mr. Bryan, and helped me clearly understand the difference between prop drilling and Context API:

- Green path - Prop Drilling (props passed through each level)
- Red path - Context API (data accessed directly where needed)

# Diagram included in this lab submission for reference 
- When a value (such as theme or state) changes at the parent level, it automatically affects all child components-either through prop drilling or via Context.

# Features
- Add, edit, delete, and toggle todos
- Filter todos (All / Active / Completed)
- Clear completed todos
- Light/Dark theme toggle using Context API
- Clean and responsive UI

# Technologies Used
- React
- TypeScript
- Context API
- CSS

# Reflection
- This lab helped me understand how powerful and practical React is for building scalable applications. Learning the difference between prop drilling and the Context API made state management much clearer, and the visual flowchart provided by our instructor, Mr. Bryan, reinforced how data flows through a React application. I also applied the principle of Separation of Concerns by creating three focused contexts-TodoContext, FilterContext, and ThemeContext-as required by the lab. This approach allowed me to manage independent pieces of global state efficiently while keeping the component hierarchy clean and maintainable.

