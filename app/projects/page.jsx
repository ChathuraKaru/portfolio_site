import Link from 'next/link';

export const metadata = {
  title: 'Projects | Chathura Karunasekara',
  description:
    'Portfolio of projects by Chathura Karunasekara: e-commerce backends, semantic search, bio-medical CMS, ETL, and POS platforms.',
};

const projects = [
  {
    name: 'Blaklader',
    domain: 'Workwear e-commerce, Sweden',
    description:
      'Backend and search for international workwear e-commerce. Delivered multilingual semantic search (vector + LLM), high-traffic APIs, and mission-critical payment and discovery systems integrated with Adyen.',
    role: 'Associate Technical Lead',
    company: 'Calcey Technologies',
    period: 'Oct 2022 — Present',
    tags: ['C#', '.NET', 'ASP.NET Web API', 'Elasticsearch', 'Elastic Cloud', 'Klevu', 'Hangfire', 'Azure DevOps', 'Microservices', 'Adyen', 'Entity Framework'],
  },
  {
    name: 'NellyBE',
    domain: "Women's fashion e-commerce, Sweden",
    description:
      'Backend and search initiatives for a high-traffic women\'s fashion platform. Focus on scalable APIs, semantic search, and seamless integration with front-end and third-party services.',
    role: 'Associate Technical Lead',
    company: 'Calcey Technologies',
    period: 'Oct 2022 — Present',
    tags: ['C#', '.NET', 'ASP.NET Web API', 'Elasticsearch', 'Klevu', 'Microservices', 'Entity Framework'],
  },
  {
    name: 'VP Search',
    domain: 'Bio-medical CMS, California',
    description:
      'Core search and discovery for a high-scale bio-medical content platform (2M+ monthly visitors, 300M+ products). Architected and built semantic search, performance tuning, and self-managed Kubernetes on AWS. Later led multilingual semantic search (vector + LLM) and discovery systems.',
    role: 'Senior Software Engineer → Associate Technical Lead',
    company: 'Calcey Technologies',
    period: 'Mar 2019 — Present',
    tags: ['C#', '.NET', 'Elasticsearch', 'NEST', 'Elastic Cloud', 'Klevu', 'MSSQL', 'MongoDB', 'Redis', 'AWS', 'Kubernetes', 'KEDA', 'Docker', 'Vector Search', 'Semantic Search'],
  },
  {
    name: 'VP Rapid',
    domain: 'ETL platform',
    description:
      'ETL platform for the VP ecosystem. Designed and built data pipelines and processing jobs to support the bio-medical CMS and related systems at scale.',
    role: 'Senior Software Engineer',
    company: 'Calcey Technologies',
    period: 'Mar 2019 — Oct 2022',
    tags: ['C#', '.NET', 'Elasticsearch', 'MSSQL', 'MongoDB', 'Redis', 'AWS', 'Kubernetes', 'Docker', 'ETL'],
  },
  {
    name: 'VP Archive',
    domain: 'Data migration',
    description:
      'Data migration and archiving solution for the VP platform. Ensured safe, auditable migration of large datasets and long-term archival strategies.',
    role: 'Senior Software Engineer',
    company: 'Calcey Technologies',
    period: 'Mar 2019 — Oct 2022',
    tags: ['C#', '.NET', 'MSSQL', 'MongoDB', 'AWS', 'Docker', 'ETL'],
  },
  {
    name: 'ANCON BE',
    domain: 'POS platform, Sweden',
    description:
      'Backend for a modern POS platform supporting 2,000+ restaurants. Designed database and persistence layer, implemented custom RBAC, and drove adoption of Clean Architecture, CQRS, Mediator, and comprehensive unit testing.',
    role: 'Software Engineer',
    company: 'Calcey Technologies',
    period: 'Jul 2017 — Mar 2019',
    tags: ['C#', '.NET Core', 'ASP.NET Web API', 'Entity Framework', 'Clean Architecture', 'CQRS', 'Mediator', 'xUnit', 'Moq', 'RBAC'],
  },
];

export default function ProjectsPage() {
  return (
    <>
      <nav className="nav-bar">
        <div className="nav-inner">
          <Link href="/" className="nav-logo" style={{ fontWeight: 700, color: 'var(--zelda-gold)', fontSize: '1.1rem' }}>
            CK
          </Link>
          <div className="nav-links">
            <Link href="/">Home</Link>
            <Link href="/#about">About</Link>
            <Link href="/#timeline">Timeline</Link>
            <a href="/projects" aria-current="page" style={{ color: 'var(--zelda-gold)', borderBottomColor: 'var(--zelda-gold)' }}>
              Projects
            </a>
          </div>
        </div>
      </nav>

      <section className="section">
        <h1 className="section-title">Projects</h1>
        <p className="timeline-entry-intro" style={{ marginBottom: '2rem' }}>
          A selection of projects I&apos;ve worked on at Calcey Technologies—e-commerce backends, semantic search, bio-medical CMS, ETL, and POS systems.
        </p>
        <div className="card-list" style={{ flexDirection: 'column', gap: '1.75rem' }}>
          {projects.map((project) => (
            <article key={project.name} className="card timeline-card" style={{ padding: '1.5rem 1.75rem' }}>
              <p className="timeline-date-badge">{project.period}</p>
              <h2 className="timeline-entry-title">{project.name}</h2>
              <p className="timeline-entry-meta">
                {project.domain} · {project.company} · {project.role}
              </p>
              <p className="card-desc" style={{ marginBottom: '1rem' }}>
                {project.description}
              </p>
              <div className="timeline-tags">
                {project.tags.map((tag) => (
                  <span key={tag} className="skill-tag">
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
        <p style={{ marginTop: '2rem', textAlign: 'center' }}>
          <Link href="/" className="card-link" style={{ color: 'var(--zelda-gold)', fontWeight: 600 }}>
            ← Back to home
          </Link>
        </p>
      </section>

      <footer className="footer">
        © {new Date().getFullYear()} Chathura Karunasekara · Built with Next.js · Theme: The Legend of Zelda: Tears of the Kingdom
      </footer>
    </>
  );
}
