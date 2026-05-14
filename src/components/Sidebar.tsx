import { Link } from 'react-router-dom'
import meImage from '../public/photo_2026-05-01_14-55-33.jpg'
import './Sidebar.css'

export default function Sidebar() {
  return (
    <div className="sidebar">
      <Link to="/" className="logo" aria-label="Home">
        P
      </Link>

      <div className="profile-photo">
       <img src={meImage} alt="Profile" />
      </div>

      <div className="sidebar-content">
        <p className="hi-text">Hi, I am</p>
        <h1 className="name">Christain Ling-o</h1>
        <p className="role">Front-end Developer / UI Designer</p>

        <div className="socials">
          <a
            href="mailto:your.email@example.com"
            className="social-icon"
            aria-label="Email"
            target="_blank"
            rel="noreferrer"
          >
            {/* Email icon */}
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="5" width="18" height="14" rx="2" />
              <path d="M3 7l9 6 9-6" />
            </svg>
          </a>
          <a
            href="https://github.com/"
            className="social-icon"
            aria-label="GitHub"
            target="_blank"
            rel="noreferrer"
          >
            {/* GitHub icon */}
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 .5C5.7.5.5 5.7.5 12c0 5.1 3.3 9.4 7.9 10.9.6.1.8-.3.8-.6v-2c-3.2.7-3.9-1.4-3.9-1.4-.5-1.3-1.3-1.7-1.3-1.7-1.1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.6-.3-5.3-1.3-5.3-5.7 0-1.3.5-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.3 1.2.9-.3 2-.4 3-.4 1 0 2 .1 3 .4 2.3-1.5 3.3-1.2 3.3-1.2.7 1.6.2 2.8.1 3.1.8.8 1.2 1.9 1.2 3.1 0 4.4-2.7 5.4-5.3 5.7.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6 4.6-1.5 7.9-5.8 7.9-10.9C23.5 5.7 18.3.5 12 .5z" />
            </svg>
          </a>
          <a
            href="https://linkedin.com/"
            className="social-icon"
            aria-label="LinkedIn"
            target="_blank"
            rel="noreferrer"
          >
            {/* LinkedIn icon */}
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <path d="M20.5 2h-17A1.5 1.5 0 002 3.5v17A1.5 1.5 0 003.5 22h17a1.5 1.5 0 001.5-1.5v-17A1.5 1.5 0 0020.5 2zM8 19H5v-9h3v9zM6.5 8.3a1.7 1.7 0 110-3.4 1.7 1.7 0 010 3.4zM19 19h-3v-4.7c0-1.1 0-2.5-1.5-2.5S13 13 13 14.2V19h-3v-9h2.9v1.2h.1c.4-.7 1.4-1.5 2.9-1.5 3.1 0 3.7 2 3.7 4.7V19z" />
            </svg>
          </a>
        </div>
      </div>
    </div>
  )
}
