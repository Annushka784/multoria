import heroImg from "../assets/hero.jpg";

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="container hero-grid">
        <div>
          <span className="eyebrow">Студия анимации воспоминаний</span>
          <h1>Ваши яркие воспоминания — <span>в мультфильме</span></h1>
          <p>Мультория превращает живые семейные истории в выразительные 3D-мультфильмы: первые шаги, лето у бабушки, день, который вы никогда не забудете.</p>
          <div className="hero-actions">
            <a href="#apply" className="btn btn-grad">Рассказать свою историю</a>
            <a href="#works" className="btn btn-ghost">Смотреть примеры</a>
          </div>
          <p className="hero-note">Первая консультация сценариста — бесплатно</p>
        </div>
        <div className="hero-media">
          <img src={heroImg} alt="Семья среди пузырей воспоминаний — кадр в стиле Pixar" />
        </div>
      </div>
    </section>
  );
}
