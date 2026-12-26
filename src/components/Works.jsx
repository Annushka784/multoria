import grandmaImg from "../assets/grandma.jpg";
import bikeImg from "../assets/bike.jpg";
import kitchenImg from "../assets/kitchen.jpg";

const works = [
  {
    img: grandmaImg,
    alt: "Бабушка с внуками бегут по цветущему саду — кадр мультфильма",
    tag: "Летняя история · 6 мин",
    title: "«Каникулы у бабушки»",
    text: "Лето в деревне, лаванда за забором и бабушка, которая всегда успевает на самое важное. Сделали к её юбилею — смотрели всей семьёй.",
  },
  {
    img: bikeImg,
    alt: "Мальчик едет на красном велосипеде по солнечной дорожке — кадр мультфильма",
    tag: "Детское воспоминание · 4 мин",
    title: "«Первый велосипед»",
    text: "Дорога в парке, сорванные колёса и радость первой самостоятельной поездки. Украсили день рождения и переиграли сыну его же восторг.",
  },
  {
    img: kitchenImg,
    alt: "Мама с ребёнком месят тесто на уютной кухне — кадр мультфильма",
    tag: "Семейная классика · 5 мин",
    title: "«Мамина кухня»",
    text: "Тёплый хлеб, мука на щеках и запах детства, который не спутаешь ни с чем. Мультфильм стал семейным ритуалом на Новый год.",
  },
];

export default function Works() {
  return (
    <section id="works">
      <div className="container">
        <div className="section-head center reveal">
          <span className="eyebrow">Примеры работ</span>
          <h2>Истории, ставшие мультфильмами</h2>
          <p className="sub">Публикуем фрагменты проектов только с разрешения героев — имена изменены.</p>
        </div>
        <div className="works-grid">
          {works.map((w) => (
            <article className="card reveal" key={w.title}>
              <img src={w.img} alt={w.alt} />
              <div className="card-body">
                <span className="tag">{w.tag}</span>
                <h3>{w.title}</h3>
                <p>{w.text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
