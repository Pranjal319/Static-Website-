const Availability = () => {
  return (
    <section style={{ padding: 'var(--spacing-3xl) 0', background: 'var(--bg-secondary)' }}>
      <div className="container">
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'auto 1fr auto',
          gap: 'var(--spacing-xl)',
          alignItems: 'center',
          background: 'var(--card-bg)',
          padding: 'var(--spacing-2xl)',
          borderRadius: 'var(--radius-xl)',
          border: '1px solid var(--border-color)'
        }}>
          <div style={{
            width: '80px',
            height: '80px',
            background: 'var(--accent-gradient)',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'var(--text-primary)',
            fontSize: 'var(--font-size-2xl)'
          }}>
            <i className="fas fa-check-circle"></i>
          </div>
          <div>
            <h3 style={{ fontSize: 'var(--font-size-xl)', color: 'var(--text-primary)', marginBottom: 'var(--spacing-sm)' }}>
              Available for New Projects
            </h3>
            <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6 }}>
              I'm currently available for freelance work and full-time opportunities. Let's discuss your project!
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Availability