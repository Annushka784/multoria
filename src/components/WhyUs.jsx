const reasons = [
  {
    glow: "#ff2fb9",
    icon: "🎬",
    title: "Прокачанный 3D",
    text: "Качество анимации уровня короткого метра: живая пластика, свет и эмоция на лицах героев.",
  },
  {
    glow: "#00c2ff",
    icon: "🔒",
    title: "Ваша история остаётся вашей",
    text: "Материалы проекта не публикуем без письменного разрешения, исходники удаляем по запросу.",
  },
  {
    glow: "#ff7a1a",
    icon: "🎙️",
    title: "Ваши слова — в озвучке",
    text: "Диалоги пишем с ваших фраз, а голос главного героя подбираете вы из подружек-актёров и профессиональных дикторов.",
  },
  {
    glow: "#7b2ff7",
    icon: "⏱️",
    title: "Понятные сроки",
    text: "График с этапами и правками согласуем в день договора — и держим своё слово.",
  },
];

export default function WhyUs() {
  return (
    <section className="why" id="why">
      <div className="container">
        <div className="section-head reveal">
          <span className="eyebrow">Почему нас выбирают</span>
          <h2>Их истории попали в хорошие руки</h2>
          <p className="sub">Четыре причины, которые называют клиенты чаще всего.</p>
        </div>
        <div className="why-grid">
          {reasons.map((r) => (
            <div className="why-item" style={{ "--glow": r.glow }} key={r.title}>
              <div className="why-icon">{r.icon}</div>
              <h3>{r.title}</h3>
              <p>{r.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
