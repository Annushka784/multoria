import { useState } from "react";

const links = [
  { href: "#about", label: "О нас" },
  { href: "#works", label: "Примеры работ" },
  { href: "#how", label: "Как это работает" },
  { href: "#why", label: "Почему мы" },
  { href: "#reviews", label: "Отзывы" },
  { href: "#faq", label: "Вопросы" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header>
      <div className="container nav">
        <a className="logo" href="#top">
          <span className="logo-mark">▶</span>
          <span>Муль<b>тория</b></span>
        </a>
        <nav>
          <ul id="menu" className={menuOpen ? "open" : ""}>
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} onClick={() => setMenuOpen(false)}>{l.label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <a href="#apply" className="btn btn-grad">Оставить заявку</a>
        <button className="burger" aria-label="Меню" onClick={() => setMenuOpen(!menuOpen)}>
          <span></span><span></span><span></span>
        </button>
      </div>
    </header>
  );
}
