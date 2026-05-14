import { Row, Col, Card } from 'react-bootstrap'
import './Page.css'

const infoCards = [
  { label: 'Education', value: 'BS Information Technology', sub: 'University of Baguio' },
  { label: 'Location', value: 'Baguio City', sub: 'Philippines' },
  { label: 'Focus', value: 'React + TypeScript', sub: 'Modern web development' },
  { label: 'Interests', value: 'UI/UX, Networking', sub: 'Always learning' },
]

export default function About() {
  return (
    <section className="page">
      <div className="page-content">
        <span className="page-tag">About me</span>
        <h2 className="page-title">
          A short story<br />
          <span className="accent">about me.</span>
        </h2>
        <p className="page-text">
          I'm an Information Technology student at the University of Baguio with a strong interest
          in front-end development, UI design, and emerging web technologies. I enjoy turning
          ideas into clean, accessible interfaces and learning new frameworks along the way.
        </p>

        <Row xs={2} className="g-3">
          {infoCards.map((card) => (
            <Col key={card.label}>
              <Card className="info-card h-100">
                <Card.Body>
                  <div className="info-label">{card.label}</div>
                  <div className="info-value">{card.value}</div>
                  <div className="info-sub">{card.sub}</div>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </div>
    </section>
  )
}
