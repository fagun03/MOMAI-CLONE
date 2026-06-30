import "../styles/navbar.css";

function Navbar() {
  return (
    <header className="navbar">
      <div className="logo">MOMAI</div>

      <nav>
        <ul>
          <li><a href="#collections">COLLECTIONS</a></li>
          <li><a href="#journey">JOURNEY</a></li>
          <li><a href="#atelier">ATELIER</a></li>
          <li><a href="#contact">CONTACT</a></li>
        </ul>
      </nav>

      <button className="nav-btn">
        BOOK CONSULTATION
      </button>
    </header>
  );
}

export default Navbar;