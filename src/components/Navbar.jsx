function Navbar({ activePage, onNavigate }) {
  const links = [
    { id: 'home', label: 'Ana Sayfa' },
    { id: 'explore', label: 'Keşfet' },
    { id: 'my-places', label: 'Gezi Listem' }
  ];

  return (
    <header className="navbar">
      <div className="navbar-container">
        <button
          type="button"
          className="navbar-brand"
          onClick={() => onNavigate('home')}
        >
          <span className="brand-icon">🧭</span>
          Gezilecek Yerlerim
        </button>

        <nav className="navbar-links" aria-label="Ana menü">
          {links.map((link) => (
            <button
              key={link.id}
              type="button"
              className={`nav-link ${
                activePage === link.id ? 'active' : ''
              }`}
              aria-current={
                activePage === link.id ? 'page' : undefined
              }
              onClick={() => onNavigate(link.id)}
            >
              {link.label}
            </button>
          ))}
        </nav>
      </div>
    </header>
  );
}

export default Navbar;