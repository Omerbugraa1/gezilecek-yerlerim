function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-container">
        <div className="footer-brand">
          <p className="footer-title">🧭 Gezilecek Yerlerim</p>
          <p>Yeni yerler, yeni hikâyeler.</p>
        </div>

        <div className="footer-links">
          <a
            href="/gorsel-kaynaklari.txt"
            target="_blank"
            rel="noopener noreferrer"
          >
            Görsel Kaynakları
          </a>
        </div>

        <div className="footer-copyright">
          <p>
            © {new Date().getFullYear()} Gezilecek Yerlerim
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;