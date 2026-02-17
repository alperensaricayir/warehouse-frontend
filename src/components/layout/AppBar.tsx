import './AppBar.css';

interface AppBarProps {
  userName?: string;
  userRole?: string;
}

export const AppBar = ({
  userName = "Mehmet Yılmaz",
  userRole = "Depo Sorumlusu"
}: AppBarProps) => {
  return (
    <header className="appbar">
      <div className="appbar-inner">
        <div className="brand">
          <div className="logo" aria-hidden="true"></div>
          <div>
            <div className="title">Hızlı Satış</div>
            <div style={{ fontSize: '12px', color: 'var(--muted)', marginTop: '2px' }}>Logo ERP entegre</div>
          </div>
        </div>

        <nav className="nav" aria-label="Üst menü">
          <a href="#">Ana Menü</a>
          <a href="#">Çıkış</a>
        </nav>

        <div className="spacer"></div>

        <div className="right">
          <div className="select" title="Şube / Depo">
            <span style={{ opacity: 0.8 }}>Depo</span>
            <select>
              <option>Merkez • D01</option>
              <option>Şube • D02</option>
              <option>Mağaza • D03</option>
              <option>Üretim • D04</option>
            </select>
          </div>

          <button className="iconbtn" aria-label="Bildirimler">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,.9)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M18 8a6 6 0 10-12 0c0 7-3 7-3 7h18s-3 0-3-7" />
              <path d="M13.73 21a2 2 0 01-3.46 0" />
            </svg>
          </button>

          <div className="user" aria-label="Kullanıcı bilgisi">
            <strong>{userName}</strong>
            <span>Rol: {userRole}</span>
          </div>
        </div>
      </div>
    </header>
  );
};
