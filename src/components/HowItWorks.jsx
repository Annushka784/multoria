const steps = [
  { title: "Заявка", text: "Рассказываете, какое воспоминание хотите превратить в мультфильм." },
  { title: "Разговор", text: "Сценарист задает вопросы и собирает детали: лица, места, любимые фразы." },
  { title: "Сценарий", text: "Показываем сюжет и раскадровку — вы утверждаете до начала анимации." },
  { title: "Анимация", text: "Оживляем героев, добавляем озвучку, музыку и цветовые всплески." },
  { title: "Премьера", text: "Получаете файл в высоком качестве и устраиваете домашний показ." },
];

export default function HowItWorks() {
  return (
    <section id="how">
      <div className="container">
        <div className="section-head center reveal">
          <span className="eyebrow">Как это работает</span>
          <h2>От воспоминания до премьеры — пять шагов</h2>
        </div>
        <div className="steps reveal">
          {steps.map((s) => (
            <div className="step" key={s.title}>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
