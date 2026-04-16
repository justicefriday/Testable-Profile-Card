# Testable Profile Card (Stage 1B)

A responsive and accessible Profile Card built with React. This project focuses on semantic HTML, accessibility best practices, and testability using `data-testid` attributes.



## Live Demo  
https://testable-profile-card-sand.vercel.app/

##  GitHub Repository  
https://github.com/justicefriday/Testable-Profile-Card


## Overview

This Profile Card displays user information such as name, biography, avatar, social links, hobbies, and dislikes. It is designed to be fully responsive, accessible, and easily testable for automated checks.

##  Features

- Displays user name
- Short biography section
- Live updating current time (milliseconds)
- Avatar image with proper `alt` text
- Social links (Twitter, GitHub, LinkedIn)
- Hobbies list
- Dislikes list
- Fully responsive layout
- Clean dark-themed UI

## Time Handling

- Uses `Date.now()` to display current time in milliseconds
- Updates every second using `setInterval`
- Wrapped with `aria-live="polite"` for accessibility support

##  Structure & Semantics

The project uses proper semantic HTML elements:

- `<article>` — main card container  
- `<header>` — user name  
- `<figure>` — avatar and caption  
- `<nav>` — social links  
- `<section>` — hobbies and dislikes  
- `<ul>` and `<li>` — structured lists  

## Accessibility

- Meaningful `alt` text for avatar image  
- Keyboard-accessible links  
- Visible focus styles for navigation  
- `aria-live="polite"` for dynamic time updates  
- Semantic HTML for better screen reader support  
- Color contrast designed to meet WCAG AA standards  

##  Responsiveness

- Mobile-first design  
- Stacked layout on small screens  
- Flexible layout on larger screens  
- Handles long content without breaking layout  



## Technologies Used

- React (Vite)
- CSS3 (Flexbox)
- JavaScript (Hooks: `useState`, `useEffect`)

##  Getting Started

To run this project locally:

1. Clone the repository:
```bash
git clone https://github.com/justicefriday/Testable-Profile-Card.git