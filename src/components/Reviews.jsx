const reviews = [
  {
    name: "Марина",
    work: "мультфильм «Мамина кухня»",
    text: "«Заказали мультфильм к 50-летию мамы. Когда на экране появилась её первая учительница со словом \"солнышко\", мама расплакалась — и все за ней. Лучший подарок, что мы делали».",
  },
  {
    name: "Андрей",
    work: "мультфильм «Первый велосипед»",
    text: "«Переживал, что из моих сумбурных воспоминаний ничего не выйдет. Сценарист за час разговора вытащил такие детали, что я вспомнил больше, чем за десять лет. Результат — восторг».",
  },
  {
    name: "Ксения",
    work: "мультфильм «Каникулы у бабушки»",
    text: "«Показали бабушкин мультфильм на юбилее — номер один из вечера, проверено всей роднёй. Отдельное спасибо за уважение к семейным фото и бережность с деталями».",
  },
];

export default function Reviews() {
  return (
    <section id="reviews">
      <div className="container">
        <div className="section-head center reveal">
          <span className="eyebrow">Отзывы</span>
          <h2>Что говорят наши герои</h2>
          <p className="sub">Отзывы публикуем с разрешения авторов. Имена изменены.</p>
        </div>
        <div className="reviews-grid">
          {reviews.map((r) => (
            <div className="review reveal" key={r.name}>
              <span className="stars">★★★★★</span>
              <p>{r.text}</p>
              <div className="review-author">
                <span className="avatar">{r.name[0]}</span>
                <div>
                  <b>{r.name}</b>
                  <span>{r.work}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
