import "./Header.css";

export default function Header() {
  return (
    <header className="header">
      <nav className="nav">
        <ul className="nav-list">
          <li>
            <a href="#Main">Home</a>
          </li>
          <li>
            <a href="#Sobre">Sobre</a>
          </li>
          <li>
            <a href="#projetos">Projetos</a>
          </li>
          <li>
            <a href="#Contatos">Contatos</a>
          </li>
        </ul>
      </nav>
    </header>
  );
}
