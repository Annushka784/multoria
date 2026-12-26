import { useState } from "react";

// собирает маску +7 (900) 123-45-67 из любых введённых символов,
// срезая ведущую 7/8, чтобы она не задваивалась
function maskPhone(value) {
  let d = value.replace(/\D/g, "");
  if (d.length > 0 && (d[0] === "7" || d[0] === "8")) d = d.slice(1);
  d = d.slice(0, 10);
  let out = "+7";
  if (d.length > 0) out += " (" + d.slice(0, 3);
  if (d.length >= 3) out += ")";
  if (d.length > 3) out += " " + d.slice(3, 6);
  if (d.length > 6) out += "-" + d.slice(6, 8);
  if (d.length > 8) out += "-" + d.slice(8, 10);
  return out;
}

const EMAIL_RE = /^[a-zA-Z0-9._%+\-]+@[a-zA-Z0-9.\-]+\.[a-zA-Z]{2,}$/;

export default function OrderForm() {
  const [form, setForm] = useState({ name: "", phone: "", email: "", story: "", agree: false });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const setField = (field, transform) => (e) =>
    setForm((f) => ({ ...f, [field]: transform ? transform(e.target.value) : e.target.value }));

  function handleSubmit(e) {
    e.preventDefault();
    const errs = {
      name: !form.name.trim(),
      story: !form.story.trim(),
      phone: form.phone.replace(/\D/g, "").length !== 11,
      email: !EMAIL_RE.test(form.email),
      agree: !form.agree,
    };
    setErrors(errs);
    if (!Object.values(errs).some(Boolean)) setSent(true);
  }

  return (
    <section id="apply">
      <div className="container">
        <div className="section-head center reveal">
          <span className="eyebrow">Свяжитесь с нами</span>
          <h2>Расскажите о воспоминании</h2>
          <p className="sub">Заполните форму — сценарист свяжется с вами в течение одного рабочего дня.</p>
        </div>
        <div className={"form-wrap reveal" + (sent ? " done" : "")}>
          <form noValidate onSubmit={handleSubmit}>
            <div className={errors.name ? "has-error" : ""}>
              <label htmlFor="name">Ваше имя</label>
              <input
                type="text"
                id="name"
                name="name"
                placeholder="Как к вам обращаться?"
                value={form.name}
                onChange={setField("name")}
                className={errors.name ? "error" : ""}
              />
              <p className="err-msg">Пожалуйста, укажите имя.</p>
            </div>
            <div className={errors.phone ? "has-error" : ""}>
              <label htmlFor="phone">Номер телефона</label>
              <input
                type="tel"
                id="phone"
                name="phone"
                placeholder="+7 (900) 000-00-00"
                inputMode="tel"
                value={form.phone}
                onChange={setField("phone", maskPhone)}
                className={errors.phone ? "error" : ""}
              />
              <p className="err-msg">Введите 10 цифр номера после +7.</p>
            </div>
            <div className={errors.email ? "has-error" : ""}>
              <label htmlFor="email">Электронная почта</label>
              <input
                type="email"
                id="email"
                name="email"
                placeholder="mail@example.ru"
                inputMode="email"
                value={form.email}
                onChange={setField("email", (v) => v.replace(/[^a-zA-Z0-9@._+\-]/g, ""))}
                className={errors.email ? "error" : ""}
              />
              <p className="err-msg">Почта — только латиница, цифры и обязательно знак @.</p>
            </div>
            <div className={errors.story ? "has-error" : ""}>
              <label htmlFor="story">Ваше воспоминание</label>
              <textarea
                id="story"
                name="story"
                rows="4"
                placeholder="Например: лето у бабушки в деревне, первый велосипед..."
                value={form.story}
                onChange={setField("story")}
                className={errors.story ? "error" : ""}
              />
              <p className="err-msg">Пара предложений о воспоминании — этого достаточно.</p>
            </div>
            <div className="consent" style={errors.agree ? { color: "#e01e5a" } : undefined}>
              <input
                type="checkbox"
                id="agree"
                checked={form.agree}
                onChange={(e) => setForm((f) => ({ ...f, agree: e.target.checked }))}
              />
              <label htmlFor="agree" style={{ margin: 0, fontWeight: 400 }}>
                Согласен(на) на обработку персональных данных. Мы используем их только для связи по вашей заявке.
              </label>
            </div>
            <button type="submit" className="btn btn-grad">Отправить заявку</button>
          </form>
          <div className="success">
            <div className="ok">✓</div>
            <h3>Заявка принята!</h3>
            <p>Спасибо, что доверили нам свою историю. Сценарист свяжется с вами в течение одного рабочего дня — а пока можно дописать в ответном письме любую деталь, которую хочется увидеть в мультфильме.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
