export default function About() {
  return (
    <section className="about" id="about">
      <div className="container about-grid">
        <div className="reveal">
          <span className="eyebrow">О нас</span>
          <h2>Мы превращаем память в кино</h2>
          <p>Мультория — команда аниматоров, сценаристов и звукорежиссёров, которые с 2019 года делают короткие мультфильмы по личным историям людей.</p>
          <p>Вы вспоминаете, мы слушаем. Из разговоров, фотографий и мелочей рождается сценарий, а потом — мультфильм, который можно показать детям, друзьям и внукам.</p>
          <p>Каждый проект мы ведём как личную историю, а не заказ по прайсу: сюжет собирается из ваших слов, привычек, любимых фраз и деталей, о которых вы, возможно, даже не думали.</p>
        </div>
        <div className="stats reveal">
          <div className="stat"><b>120+</b><span>проектов в год</span></div>
          <div className="stat"><b>3–6</b><span>недель на мультфильм</span></div>
          <div className="stat"><b>2–10</b><span>минут длительность</span></div>
        </div>
      </div>
    </section>
  );
}
