import { Nav, Button } from 'react-bootstrap'
import './Navbar.css'
import { NavLink, useNavigate } from 'react-router-dom'

const links = [
  { to: '/about', label: 'About me' },
  { to: '/skills', label: 'Skills' },
  { to: '/portfolio', label: 'Portfolio' },
]

export default function Navbar() {
  const navigate = useNavigate()

  return (
    <Nav className="navbar d-flex align-items-center justify-content-end gap-4 pb-4">
      <ul className="nav-links">
        {links.map(({ to, label }) => (
          <li key={to}>
            <NavLink
              to={to}
              className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
            >
              {label}
            </NavLink>
          </li>
        ))}
      </ul>
      <Button
        variant="light"
        className="contact-btn border-0"
        onClick={() => navigate('/contact')}
      >
        CONTACT ME
      </Button>
    </Nav>
  )
}
