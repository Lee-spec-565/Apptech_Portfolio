import { Link } from 'react-router-dom'
import { Button } from 'react-bootstrap'
import './Page.css'

export default function Home() {
  return (
    <section className="page">
      <div className="page-content">
        <span className="page-tag">Welcome</span>
        <h2 className="page-title">
          Crafting clean,<br />
          <span className="accent">modern</span> interfaces.
        </h2>
        <p className="page-text">
          I'm a front-end developer passionate about building responsive, user-friendly web
          applications using React and TypeScript. Explore my work and reach out — let's make
          something great together.
        </p>

        <div className="d-flex gap-3 flex-wrap align-items-center">
          <Link to="/portfolio">
            <Button variant="warning" className="rounded-pill fw-bold px-4 py-2 text-dark">
              View my work
            </Button>
          </Link>
          <Link to="/contact" className="text-light fw-medium text-decoration-none">
            Get in touch →
          </Link>
        </div>
      </div>
    </section>
  )
}
