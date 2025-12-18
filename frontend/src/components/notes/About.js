import React from 'react'
import './about.css'

function About() {
  return (
    <div className="about-container">
      <h1>About Us</h1>
      <p>Welcome to NoteDown, your personal notes keeper!</p>
      <p>This app helps you organize your thoughts, ideas, and reminders in a simple and efficient way.</p>
      <p>Features:</p>
      <ul>
        <li>Create, edit, and delete notes</li>
        <li>Secure user authentication</li>
        <li>Responsive design for all devices</li>
      </ul>
      <p>Built with React, Node.js, Express, and MongoDB.</p>
    </div>
  )
}

export default About