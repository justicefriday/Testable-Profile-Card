import React from 'react'
import { useState,useEffect } from 'react'

const ProfileCard = () => {

   const [time, setTime] = useState(Date.now());

  // to be updating the time every second
  useEffect(() => {
    const interval = setInterval(() => {
      setTime(Date.now());
    }, 1000);

    return () => clearInterval(interval);
  }, []);
 return (
  <article className="profile-card" data-testid="test-profile-card">

    <header>
      <h2 data-testid="test-user-name" >Friday Udo Justice</h2>
    </header>

    <div className="top-section">

      <figure>
        <img
          src="https://randomuser.me/api/portraits/men/32.jpg"
          alt="Profile picture of Justice Friday"
          data-testid="test-user-avatar"
        />
        <figcaption>Frontend Developer</figcaption>
      </figure>

      <div>
        <p className="bio" data-testid="test-user-bio">
          A frontend developer who enjoys building clean, user-friendly interfaces and improving user experience through simple and effective design.
        </p>

        <div className="time"
          data-testid="test-user-time"
          aria-live="polite">
          {time}
        </div>
      </div>

    </div>

    <nav data-testid="test-user-social-links">
      <ul>
        <li>
          <a href="https://twitter.com" target="_blank" rel="noopener noreferrer"
            data-testid="test-user-social-twitter">Twitter</a>
        </li>
        <li>
          <a href="https://github.com" target="_blank" rel="noopener noreferrer"
            data-testid="test-user-social-github">GitHub</a>
        </li>
        <li>
          <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer"
            data-testid="test-user-social-linkedin">LinkedIn</a>
        </li>
      </ul>
    </nav>

    <section className="section">
      <h3>Hobbies</h3>
      <ul data-testid="test-user-hobbies">
        <li>Coding</li>
        <li>Reading</li>
        <li>UI Design</li>
      </ul>
    </section>

    <section className="section">
      <h3>Dislikes</h3>
      <ul data-testid="test-user-dislikes">
        <li>Poor UI</li>
        <li>Slow apps</li>
        <li>Messy code</li>
      </ul>
    </section>

  </article>
);
}

export default ProfileCard



