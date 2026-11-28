export default function Register() {
  return (
    <div className="register">
      <div className="wrap register-inner">
        <span className="reg-label">Survey report / 2026</span>
        <div className="reg-inks">
          <span className="reg-ink">
            <i style={{ background: "var(--blue)" }} />
            Chess
          </span>
          <span className="reg-ink">
            <i style={{ background: "var(--verm)" }} />
            Ames
          </span>
          <span className="reg-ink">
            <i style={{ background: "var(--yellow)" }} />
            Titanic
          </span>
        </div>
        <div className="reg-links">
          <a href="https://github.com/foxsys1" target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          <a href="#contact">Contact</a>
        </div>
      </div>
    </div>
  );
}
