import { Icons } from '../components/Icons';

export function AuthLayout({ children }) {
  return (
    <div className="auth-shell">
      <div className="auth-hero">
        <div className="auth-hero-brand">
          <span className="brand-mark">CC</span>
          <span>CampusConnect</span>
        </div>

        <div className="auth-hero-content">
          <div className="auth-hero-pill">
            <Icons.sparkles size={14} /> Your College Problem-Solving Hub
          </div>
          <h1 className="auth-hero-title">Solve campus problems together, in one bright place.</h1>
          <p className="auth-hero-subtitle">
            Track facility complaints, ask questions in the student community, share study PDFs,
            and reunite lost belongings — all inside one modern workspace.
          </p>

          <div className="auth-feature-list">
            <div className="auth-feature-item">
              <span className="auth-feature-icon">
                <Icons.complaint size={15} />
              </span>
              <span>Track Wi-Fi, classroom, library, and washroom issues live</span>
            </div>
            <div className="auth-feature-item">
              <span className="auth-feature-icon">
                <Icons.community size={15} />
              </span>
              <span>Discuss, like, and answer questions with classmates</span>
            </div>
            <div className="auth-feature-item">
              <span className="auth-feature-icon">
                <Icons.notes size={15} />
              </span>
              <span>Upload, preview, and download study materials anytime</span>
            </div>
            <div className="auth-feature-item">
              <span className="auth-feature-icon">
                <Icons.lostFound size={15} />
              </span>
              <span>Report and recover lost or found items across campus</span>
            </div>
          </div>
        </div>

        <div className="auth-hero-footer">CampusConnect • MERN Stack Platform</div>
      </div>

      <div className="auth-panel">
        <div className="auth-panel-blob" aria-hidden="true" />
        {children}
      </div>
    </div>
  );
}
