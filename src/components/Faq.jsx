import { useState } from "react";

const faqs = [
  {
    q: "Сколько стоит мультфильм?",
    a: "Цена зависит от длительности и детализации: короткий мультфильм до 3 минут — от 40 000 ₽, полнометражная семейная история — от 90 000 ₽. Точную смету присылаем после бесплатной консультации.",
  },
  {
    q: "У меня есть только устные воспоминания — этого хватит?",
    a: "Да. Фотографии и записи ускоряют работу, но по сути нужен только ваш рассказ: сценарист соберёт из него сцены, героев и атмосферу.",
  },
  {
    q: "Можно ли посмотреть работу до финала?",
    a: "Обязательно. Вы утверждаете сценарий и раскадровку, а затем получаете черновую версию с возможностью внести правки.",
  },
  {
    q: "Как охраняется моя история?",
    a: "Подписываем соглашение о конфиденциальности, материалы не передаём третьим лицам и не публикуем без вашего согласия.",
  },
];

export default function Faq() {
  const [openIdx, setOpenIdx] = useState(null);

  return (
    <section id="faq">
      <div className="container">
        <div className="section-head center reveal">
          <span className="eyebrow">Частые вопросы</span>
          <h2>Спросили заранее</h2>
        </div>
        <div className="faq reveal">
          {faqs.map((f, i) => {
            const open = openIdx === i;
            return (
              <div className={"faq-item" + (open ? " open" : "")} key={f.q}>
                <button className="faq-q" onClick={() => setOpenIdx(open ? null : i)}>
                  {f.q}
                  <span className="plus">+</span>
                </button>
                <div
                  className="faq-a"
                  ref={(el) => {
                    if (el) el.style.maxHeight = open ? el.scrollHeight + "px" : null;
                  }}
                >
                  <p>{f.a}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
