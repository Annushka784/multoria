export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer>
      <div className="container">
        <div className="footer-grid">
          <div>
            <a className="logo" href="#top">
              <span className="logo-mark">▶</span>
              <span>Муль<b>тория</b></span>
            </a>
            <p style={{ marginTop: 16, fontSize: ".92rem" }}>
              Студия мультфильмов по личным воспоминаниям. С 2019 года превращаем память в кино, которое смотрят всей семьёй.
            </p>
          </div>
          <div>
            <h4>Разделы</h4>
            <ul>
              <li><a href="#about">О нас</a></li>
              <li><a href="#works">Примеры работ</a></li>
              <li><a href="#why">Почему мы</a></li>
              <li><a href="#apply">Оставить заявку</a></li>
            </ul>
          </div>
          <div>
            <h4>Контакты</h4>
            <ul>
              <li><a href="mailto:[почта]">[почта]</a></li>
              <li><a href="tel:[телефон]">[телефон]</a></li>
              <li><a href="[ссылки]">Telegram</a></li>
              <li><a href="[ссылки]">ВКонтакте</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {year} Мультория. Все права защищены.</span>
          <span>Сделано с любовью к воспоминаниям</span>
        </div>
      </div>
    </footer>
  );
}
