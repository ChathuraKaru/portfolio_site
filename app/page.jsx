'use client';

const navLinks = [
  { href: '#about', label: 'About' },
  { href: '#timeline', label: 'Timeline' },
  { href: '/projects', label: 'Projects' },
];

const summary = `Results-oriented Senior Backend Engineer with 7+ years of end-to-end ownership in designing and delivering production-critical systems. Expert in architecting scalable .NET backend architectures and Web APIs, translating complex business requirements into high-performance technical solutions. Adept at leading engineering teams, performance tuning, and integrating advanced AI/Semantic Search capabilities to drive measurable business value.`;

const skillsFlat = [
  'C#', 'TypeScript', 'JavaScript', 'SQL', '.NET 8/Core', 'ASP.NET Web API', 'Node.js',
  'Microservices', 'Entity Framework Core', 'Hangfire', 'DDD', 'Clean Architecture', 'CQRS',
  'Mediator', 'SOLID', 'xUnit/Moq', 'Repository Pattern', 'MSSQL', 'PostgreSQL', 'MySQL',
  'MongoDB', 'Redis', 'Elasticsearch', 'Elastic Cloud', 'Qdrant', 'pgvector', 'AWS', 'Azure',
  'Docker', 'Kubernetes', 'KEDA', 'CI/CD', 'RAG', 'Vector Search', 'Semantic Search', 'Klevu',
];

/* Career Systems Timeline – Devaka-style. Update dates from LinkedIn. */
const timelineNow = {
  dateLabel: 'Now',
  title: "Building What's Next",
  intro: 'Focused on scalable .NET backends, semantic search, and AI-powered discovery for e-commerce and bio-medical platforms. Open to senior backend and technical leadership opportunities.',
};

const timelineEntries = [
  {
    type: 'role',
    dateRange: 'Oct 2022 — Present',
    role: 'Associate Technical Lead',
    company: 'Calcey Technologies',
    location: 'Colombo, Sri Lanka',
    intro: 'Leading backend and search initiatives for international e-commerce and bio-medical platforms.',
    challenge: 'E-commerce and content platforms needed multilingual semantic search, high-traffic APIs, and mission-critical payment and discovery systems that could scale across regions.',
    system: 'Delivered multilingual semantic search (vector + LLM), high-traffic e-commerce backends, and discovery systems. Integrated Adyen and led backend architecture for Blaklader, NellyBE, and VP Search.',
    outcome: 'Enabled scalable search and payments for workwear and fashion e-commerce (Sweden) and continued delivery of the bio-medical CMS search platform.',
    architecture: 'Microservices + Elasticsearch / Klevu',
    product: 'E-commerce Backends & Bio-Medical Search',
    domain: 'E-commerce & Bio-Medical',
    scale: 'Multi-brand, international',
    projects: ['Blaklader (Workwear, Sweden)', 'NellyBE (Women\'s Fashion, Sweden)', 'VP Search (Bio-Medical CMS, California)'],
    tags: ['C#', '.NET', 'ASP.NET Web API', 'Elasticsearch', 'Elastic Cloud', 'Klevu', 'Hangfire', 'Azure DevOps', 'Microservices', 'Adyen', 'Entity Framework'],
  },
  {
    type: 'role',
    dateRange: 'Mar 2019 — Oct 2022',
    role: 'Senior Software Engineer',
    company: 'Calcey Technologies',
    location: 'Colombo, Sri Lanka',
    intro: 'Architected and built core search, ETL, and archiving systems for a high-scale bio-medical CMS.',
    challenge: 'A bio-medical content platform required search and data systems that could handle 2M+ monthly visitors and 300M+ products with reliable ETL and archival.',
    system: 'Built core search and indexing with Elasticsearch and NEST. Delivered VP Rapid (ETL) and VP Archive (migration). Implemented self-managed Kubernetes on AWS with KEDA for scaling.',
    outcome: 'Major performance gains, reliable data pipelines, and scalable infrastructure for the VP platform.',
    architecture: 'Microservices + Kubernetes on AWS',
    product: 'VP Search, VP Rapid, VP Archive',
    domain: 'Bio-Medical CMS',
    scale: '2M+ monthly visitors, 300M+ products',
    projects: ['VP Search (Bio-Medical CMS)', 'VP Rapid (ETL platform)', 'VP Archive (Data migration)'],
    tags: ['C#', '.NET', 'Elasticsearch', 'NEST', 'MSSQL', 'MongoDB', 'Redis', 'AWS', 'Kubernetes', 'KEDA', 'Docker', 'ETL'],
  },
  {
    type: 'role',
    dateRange: 'Jul 2017 — Mar 2019',
    role: 'Software Engineer',
    company: 'Calcey Technologies',
    location: 'Colombo, Sri Lanka',
    intro: 'Designed database and persistence layer for a modern POS platform supporting 2,000+ restaurants.',
    challenge: 'A POS platform needed a robust, maintainable backend with clear boundaries, role-based access, and comprehensive test coverage for thousands of venues.',
    system: 'Designed database and persistence layer. Implemented custom RBAC. Drove adoption of Clean Architecture, CQRS, Mediator, and unit testing with xUnit and Moq.',
    outcome: 'Reliable POS backend with standardized architecture and security model for ANCON (Sweden).',
    architecture: 'Clean Architecture + CQRS',
    product: 'ANCON BE (POS Platform)',
    domain: 'POS & Hospitality',
    scale: '2,000+ restaurants',
    projects: ['ANCON BE (POS Platform, Sweden)'],
    tags: ['C#', '.NET Core', 'ASP.NET Web API', 'Entity Framework', 'Clean Architecture', 'CQRS', 'Mediator', 'xUnit', 'Moq', 'RBAC'],
  },
  {
    type: 'education',
    dateRange: '2015 – 2017',
    role: 'B.Sc. in Information Technology',
    company: 'Sri Lankan Institute of Information Technology (SLIIT)',
    location: null,
    intro: 'Foundation in software engineering, databases, and information systems.',
  },
];

const linkedinUrl = 'https://www.linkedin.com/in/chathura-karunasekara';

export default function HomePage() {
  return (
    <>
      <nav className="nav-bar">
        <div className="nav-inner">
          <a href="#" className="nav-logo" style={{ fontWeight: 700, color: 'var(--zelda-gold)', fontSize: '1.1rem' }}>
            CK
          </a>
          <div className="nav-links">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href}>
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </nav>

      <header className="hero">
        <h1>Chathura Karunasekara</h1>
        <p className="role">Senior Backend Engineer</p>
        <p className="hero-summary">{summary}</p>
        <div className="hero-cta">
          <a href="#timeline" className="btn btn-primary">
            Career Timeline
          </a>
          <a href={linkedinUrl} target="_blank" rel="noreferrer" className="btn">
            LinkedIn / CV
          </a>
        </div>
      </header>

      <section id="timeline" className="section scroll-mt-nav">
        <h2 className="section-title">Career Systems Timeline</h2>
        <div className="timeline career-timeline">
          <div className="timeline-now">
            <p className="timeline-date-badge">{timelineNow.dateLabel}</p>
            <h3 className="timeline-entry-title">{timelineNow.title}</h3>
            <p className="timeline-entry-intro">{timelineNow.intro}</p>
          </div>

          {timelineEntries.map((entry, i) => (
            <article key={`${entry.role}-${i}`} className="timeline-item">
              <div className="timeline-card">
                <p className="timeline-date-badge">{entry.dateRange}</p>
                <h3 className="timeline-entry-title">{entry.role}</h3>
                <p className="timeline-entry-meta">
                  {entry.company}
                  {entry.location ? `, ${entry.location}` : ''}
                </p>
                <p className="timeline-entry-intro">{entry.intro}</p>

                {entry.type === 'role' && (
                  <>
                    <div className="sys-block">
                      <h4 className="sys-block-heading">Challenge</h4>
                      <p>{entry.challenge}</p>
                    </div>
                    <div className="sys-block">
                      <h4 className="sys-block-heading">System</h4>
                      <p>{entry.system}</p>
                    </div>
                    <div className="sys-block">
                      <h4 className="sys-block-heading">Outcome</h4>
                      <p>{entry.outcome}</p>
                    </div>
                    <div className="meta-pills">
                      <span className="meta-pill"><span className="meta-pill-label">Architecture</span><span className="meta-pill-value">{entry.architecture}</span></span>
                      <span className="meta-pill"><span className="meta-pill-label">Product</span><span className="meta-pill-value">{entry.product}</span></span>
                      <span className="meta-pill"><span className="meta-pill-label">Domain</span><span className="meta-pill-value">{entry.domain}</span></span>
                      <span className="meta-pill"><span className="meta-pill-label">Scale</span><span className="meta-pill-value">{entry.scale}</span></span>
                    </div>
                    {entry.projects && (
                      <p className="timeline-projects" style={{ marginBottom: '0.75rem' }}>
                        {entry.projects.join(' · ')}
                      </p>
                    )}
                    <div className="timeline-tags">
                      {entry.tags.map((tag) => (
                        <span key={tag} className="skill-tag">{tag}</span>
                      ))}
                    </div>
                  </>
                )}

                {entry.type === 'education' && (
                  <p className="card-desc" style={{ marginBottom: 0 }}>{entry.intro}</p>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="about" className="section scroll-mt-nav">
        <h2 className="section-title">About</h2>
        <div className="about-block">
          <h2>Skills</h2>
          <div className="skill-tags">
            {skillsFlat.map((skill) => (
              <span key={skill} className="skill-tag">
                {skill}
              </span>
            ))}
          </div>
        </div>
      </section>

      <footer className="footer">
        © {new Date().getFullYear()} Chathura Karunasekara · Built with Next.js · Theme: The Legend of Zelda: Tears of the Kingdom
      </footer>
    </>
  );
}
