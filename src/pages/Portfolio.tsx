import { Row, Col, Card } from 'react-bootstrap'
import './Page.css'

type Project = {
  title: string
  description: string
  tags: string[]
  link?: string
}

type Term = {
  label: string
  projects: Project[]
}

const terms: Term[] = [
  {
    label: 'Prelims',
    projects: [
      {
        title: 'UNIT1 Lesson A',
        description: 'Built my first React components following Unit 1, Lesson A — learned JSX syntax, props, and how to structure a component-based web page.',
        tags: ['React', 'Web Dev'],
        link: 'https://lee-spec-565.github.io/UNIT1_LESSON_A_LING-O/',
      },
      {
        title: 'APTECH FG Lab 2',
        description: 'First grading AppTech lab — developed a React application practicing component composition, props, and basic state management.',
        tags: ['React', 'Web Dev'],
        link: 'https://lee-spec-565.github.io/APTECH-FG-LAB-2-Ling-o/',
      },
      {
        title: 'APTECH FG Lab 3',
        description: 'First grading AppTech lab — built on Lab 2 by implementing React hooks (useState, useEffect) and rendering dynamic data within a multi-component layout.',
        tags: ['React', 'Web Dev'],
        link: 'https://lee-spec-565.github.io/APTECH-FG-LAB-3-Ling-o/',
      },
    ],
  },
  {
    label: 'Midterms',
    projects: [
      {
        title: 'MG Lab 4',
        description: 'Created a styled web page using HTML and CSS, applying layout techniques and vanilla JavaScript for basic interactivity.',
        tags: ['HTML', 'CSS', 'JavaScript'],
        link: 'https://lee-spec-565.github.io/MG_LAB4_LING-O/',
      },
      {
        title: 'MG Lab 5',
        description: 'Extended the MG lab series by adding dynamic behavior with JavaScript — practiced DOM manipulation and event handling.',
        tags: ['HTML', 'CSS', 'JavaScript'],
        link: 'https://lee-spec-565.github.io/MG_Lab-5/',
      },
      {
        title: 'Second Sem Mid Lab 3',
        description: 'Midterm lab for the second semester — designed and built a React UI applying routing, reusable components, and responsive styling.',
        tags: ['React', 'Web Dev'],
        link: 'https://lee-spec-565.github.io/Second-Sem-MID-LAB3/',
      },
    ],
  },
  {
    label: 'Finals',
    projects: [
      {
        title: 'Finals Lab 1',
        description: 'Built a full-stack web application using React on the front end, a REST API on the back end, and MongoDB as the database — handled CRUD operations and connected all three layers end-to-end.',
        tags: ['React', 'Web Dev', 'MongoDB', 'API'],
        link: 'https://lee-spec-565.github.io/Flab1/',
      },
      {
        title: 'Finals Lab 2',
        description: 'Completed in the school laboratory — continued building on full-stack concepts with React and a back-end API. Checked and graded on-site; not uploaded to GitHub.',
        tags: ['React', 'Web Dev', 'API'],
      },
      {
        title: 'Finals Lab 3',
        description: 'Completed in the school laboratory — final lab activity integrating all learned concepts. Checked and graded on-site; not uploaded to GitHub.',
        tags: ['React', 'Web Dev', 'API'],
      },
    ],
  },
]

function ProjectCard({ project }: { project: Project }) {
  const body = (
    <Card.Body className="d-flex flex-column p-0">
      <div className="project-thumb">
        <span className="project-thumb-letter">{project.title.charAt(0)}</span>
      </div>
      <Card.Title className="project-title">{project.title}</Card.Title>
      <Card.Text className="project-desc flex-grow-1">{project.description}</Card.Text>
      <div className="d-flex flex-wrap gap-1">
        {project.tags.map((tag) => (
          <span key={tag} className="project-tag">{tag}</span>
        ))}
        {!project.link && (
          <span className="project-tag project-tag--muted">Not on GitHub</span>
        )}
      </div>
    </Card.Body>
  )

  if (project.link) {
    return (
      <Card
        as="a"
        href={project.link}
        target="_blank"
        rel="noopener noreferrer"
        className="project-card"
      >
        {body}
      </Card>
    )
  }

  return <Card className="project-card project-card--no-link">{body}</Card>
}

export default function Portfolio() {
  return (
    <section className="page">
      <div className="page-content">
        <span className="page-tag">Portfolio</span>
        <h2 className="page-title">
          Selected<br />
          <span className="accent">projects.</span>
        </h2>

        {terms.map((term) => (
          <div key={term.label} className="term-section">
            <h3 className="term-label">{term.label}</h3>
            <Row xs={2} className="g-3">
              {term.projects.map((project) => (
                <Col key={project.title}>
                  <ProjectCard project={project} />
                </Col>
              ))}
            </Row>
          </div>
        ))}
      </div>
    </section>
  )
}
