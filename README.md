# Testable Profile Card (Stage 1B)

This project is a responsive and accessible Profile Card built using React. It displays user information including name, bio, avatar, social links, hobbies, and dislikes.

---

## Overview

The Profile Card is designed to follow semantic HTML structure, accessibility best practices, and responsive design principles while ensuring all elements are testable using `data-testid`.

##  Features
- User name display
- Short biography section
- Live updating current time (milliseconds)
- Avatar image with proper alt text
- Social links (Twitter, GitHub, LinkedIn)
- Hobbies list
- Dislikes list
- Fully responsive layout
- Clean dark-themed UI

##  Time Handling
- Displays current time using `Date.now()`
- Updates every second using `setInterval`
- Wrapped with `aria-live="polite"` for accessibility

## Structure & Semantics

- `<article>` for the card container
- `<header>` for the name
- `<figure>` for avatar and caption
- `<nav>` for social links
- `<section>` for hobbies and dislikes
- `<ul>` and `<li>` for lists

##  Accessibility
- Meaningful `alt` text for avatar
- Keyboard navigable links
- Visible focus styles
- `aria-live` used for dynamic time updates
- Proper semantic HTML elements

##  Responsiveness
- Mobile-first design
- Stacks vertically on small screens
- Side-by-side layout on larger screens
- Handles long content without breaking layout

##  Technologies Used

- React (Vite)
- CSS3 (Flexbox)
- JavaScript (Hooks: `useState`, `useEffect`)


