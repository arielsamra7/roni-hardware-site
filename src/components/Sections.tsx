import {
  BadgeCheck,
  Clock3,
  Hammer,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  ShieldCheck,
  Star,
} from "lucide-react";
import { benefits, categories, reviews, trustItems } from "@/lib/content";

const faqItems = [
  {
    question: "יש אצלכם גם מוצרים לאנשי מקצוע וגם ללקוחות פרטיים?",
    answer:
      "כן. אנחנו עובדים עם בעלי מקצוע לצד לקוחות פרטיים, ומכוונים כל לקוח לפתרון שמתאים לרמת העבודה ולתקציב.",
  },
  {
    question: "אפשר לקבל ייעוץ לפני רכישה?",
    answer:
      "בהחלט. הייעוץ המקצועי הוא חלק מהשירות שלנו, כדי לעזור לבחור נכון ולחסוך זמן וניסיונות מיותרים.",
  },
  {
    question: "יש אצלכם גם מחלקת אינסטלציה, חשמל וצבע?",
    answer:
      "כן. החנות כוללת מגוון רחב של מחלקות, כולל אינסטלציה, חשמל, כלי עבודה, צבע, גינון ואספקה טכנית.",
  },
  {
    question: "איך הכי נוח ליצור קשר?",
    answer:
      "אפשר להתקשר, לשלוח הודעה, או להגיע לחנות בפיקוס 8 במודיעין. נשמח לעזור במהירות.",
  },
];

export function HeroSection() {
  return (
    <section id="hero" className="relative min-h-[82vh] overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-[78%_center] md:bg-[70%_center]"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1581147036324-c6f1b1f7d6bf?auto=format&fit=crop&w=2200&q=80')",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-l from-[#03060d]/84 via-[#08162b]/68 to-[#123564]/42" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_38%,rgba(59,130,246,0.28),transparent_40%)]" />
      <div className="technical-blueprint absolute inset-0 opacity-15" />
      <div className="absolute right-[8%] top-[18%] h-64 w-64 rounded-full bg-brandOrange/15 blur-3xl" />
      <div className="absolute left-[10%] bottom-[12%] h-72 w-72 rounded-full bg-blue-300/20 blur-3xl" />

      <div className="section-shell relative z-10 flex min-h-[82vh] items-center py-24 sm:py-32">
        <div className="max-w-3xl space-y-7 text-white md:pr-6">
          <p className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-black/30 px-4 py-2 text-sm font-bold text-white shadow-lg shadow-black/40">
            <MapPin size={16} />
            חנות חומרי בניין ואספקה טכנית במודיעין
          </p>

          <h1 className="text-4xl font-black leading-[1.05] text-[#ffffff] drop-shadow-[0_8px_20px_rgba(0,0,0,0.7)] sm:text-7xl">
            חומרי בניין, כלי עבודה
            <span className="block text-[#ffffff]">וייעוץ מקצועי שמקדם את העבודה</span>
          </h1>

          <p className="max-w-2xl text-base font-semibold leading-relaxed text-[#ffffff] drop-shadow-[0_5px_16px_rgba(0,0,0,0.7)] sm:text-lg">
            הנישה של רוני מציעה שירות אישי, מקצועיות, מחירים הוגנים ומגוון רחב לכל
            עבודת בית, שיפוץ ותחזוקה - עם גישה מקומית, אמינה ונוחה.
          </p>

          <div className="flex flex-wrap gap-3 pt-1">
            <a
              href="tel:0559704424"
              className="inline-flex items-center gap-2 rounded-xl bg-brandOrange px-6 py-3 text-sm font-bold text-white shadow-[0_14px_30px_-8px_rgba(249,115,22,0.78)] ring-1 ring-orange-200/40 transition hover:-translate-y-0.5 hover:bg-orange-500"
            >
              <Phone size={18} />
              התקשרו עכשיו
            </a>
            <a
              href="https://wa.me/?text=%D7%94%D7%99%D7%99%20%D7%A8%D7%95%D7%A0%D7%99%2C%20%D7%90%D7%A9%D7%9E%D7%97%20%D7%9C%D7%A7%D7%91%D7%9C%20%D7%99%D7%99%D7%A2%D7%95%D7%A5"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-green-600 px-6 py-3 text-sm font-bold text-white shadow-[0_14px_30px_-8px_rgba(22,163,74,0.8)] ring-1 ring-green-200/35 transition hover:-translate-y-0.5 hover:bg-green-500"
            >
              <MessageCircle size={18} />
              שלחו וואטסאפ
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-xl border border-white/55 bg-black/30 px-6 py-3 text-sm font-bold text-white shadow-[0_12px_24px_-10px_rgba(0,0,0,0.75)] transition hover:-translate-y-0.5 hover:bg-black/40"
            >
              <Navigation size={18} />
              לפנייה מהירה
            </a>
          </div>

          <div className="flex flex-wrap gap-2 pt-5">
            {trustItems.map((item) => (
              <span
                key={item}
                className="inline-flex items-center gap-1 rounded-full border border-white/45 bg-black/30 px-3 py-1.5 text-xs font-bold text-white shadow-lg shadow-black/35"
              >
                <Star size={13} className="text-brandOrange" />
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function AboutSection() {
  return (
    <section id="about" className="section-divider relative bg-white py-24">
      <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-blue-100/30 to-transparent" />
      <div className="section-shell grid gap-8 lg:grid-cols-2">
        <div className="glass-card p-8 sm:p-10">
          <p className="text-sm font-bold text-brandOrange">על הנישה של רוני</p>
          <h2 className="mt-3 text-3xl font-black text-brandDark sm:text-4xl">
            עסק מקומי שמבין את העבודה בשטח
          </h2>
          <p className="mt-5 text-base leading-relaxed text-slate-600">
            אנחנו כאן כדי לחבר אותך לפתרון הנכון - לא רק למוצר. עם גישה פרקטית,
            יחס אישי וידע מקצועי, כל קנייה הופכת פשוטה, מדויקת וחכמה יותר.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {[
            {
              title: "מקצועיות אמינה",
              text: "ייעוץ ברור שמבוסס על ניסיון מעשי.",
              icon: ShieldCheck,
            },
            {
              title: "שירות אישי",
              text: "ליווי בגובה העיניים עם סבלנות והקשבה.",
              icon: BadgeCheck,
            },
            {
              title: "מבחר רחב",
              text: "כלי עבודה, צבע, חשמל, אינסטלציה ועוד.",
              icon: Hammer,
            },
            {
              title: "זמינות מקומית",
              text: "פיקוס 8, מודיעין מכבים רעות.",
              icon: MapPin,
            },
          ].map(({ title, text, icon: Icon }) => (
            <article key={title} className="glass-card p-6 transition duration-300 hover:-translate-y-1 hover:shadow-[0_25px_55px_-32px_rgba(15,23,42,0.5)]">
              <div className="inline-flex rounded-xl bg-blue-100 p-2 text-brandBlue">
                <Icon size={18} />
              </div>
              <h3 className="mt-4 text-lg font-bold text-brandDark">{title}</h3>
              <p className="mt-2 text-sm text-slate-600">{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ServicesSection() {
  return (
    <section id="services" className="section-divider relative bg-gradient-to-b from-blue-50/80 via-white to-blue-50/40 py-24">
      <div className="absolute -left-20 top-16 h-56 w-56 rounded-full bg-blue-200/30 blur-3xl" />
      <div className="section-shell">
        <h2 className="text-center text-3xl font-black text-brandDark sm:text-4xl">
          שירותים ומחלקות מובילות
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-center text-slate-600">
          כל מה שצריך לתחזוקה, שיפוץ ועבודה מקצועית במקום אחד, עם הכוונה פרקטית.
        </p>
        <div className="mt-14 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {categories.map((category) => {
            const Icon = category.icon;
            return (
              <article
                key={category.title}
                className="group glass-card p-6 transition duration-300 hover:-translate-y-1 hover:border-blue-300 hover:shadow-[0_26px_55px_-30px_rgba(20,58,102,0.42)]"
              >
                <div className="inline-flex rounded-xl bg-blue-100 p-2 text-brandBlue transition group-hover:bg-brandBlue group-hover:text-white">
                  <Icon size={18} />
                </div>
                <h3 className="mt-4 text-lg font-bold text-brandDark">{category.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {category.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function BenefitsSection() {
  return (
    <section id="benefits" className="section-divider relative overflow-hidden bg-slate-950 py-24 text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_15%,rgba(96,165,250,0.2),transparent_34%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_80%,rgba(246,139,31,0.16),transparent_30%)]" />
      <div className="section-shell">
        <h2 className="text-center text-3xl font-black sm:text-4xl">למה לבחור בנו?</h2>
        <p className="mx-auto mt-4 max-w-2xl text-center text-blue-100">
          שילוב של שירות אנושי, פתרונות מקצועיים ומחירים הוגנים שנותן שקט אמיתי.
        </p>
        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {benefits.map((item) => (
            <article
              key={item.title}
              className="rounded-2xl border border-blue-300/20 bg-gradient-to-b from-blue-900/35 to-blue-950/35 p-6 shadow-[0_18px_44px_-30px_rgba(0,0,0,0.65)] transition hover:-translate-y-0.5 hover:border-brandOrange/50"
            >
              <h3 className="text-xl font-bold text-white">{item.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-blue-100">{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ReviewsSection() {
  return (
    <section id="reviews" className="section-divider relative overflow-hidden bg-gradient-to-b from-[#163a69] to-[#102b4d] py-24">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(255,255,255,0.08),transparent_28%)]" />
      <div className="section-shell">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm font-bold text-orange-200">מה אומרים עלינו</p>
            <h2 className="text-3xl font-black text-white sm:text-4xl">הלקוחות שלנו מרוצים</h2>
            <p className="mt-3 text-blue-100">
              דירוג 5.0 בגוגל על בסיס 18 ביקורות המשקפות שירות עקבי ומקצועי.
            </p>
          </div>
          <div className="rounded-xl bg-white/10 px-4 py-2 text-sm font-bold text-blue-100">
            5.0 ★ בגוגל
          </div>
        </div>
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {reviews.map((review) => (
            <article
              key={review}
              className="rounded-2xl border border-blue-200/20 bg-white/10 p-6 shadow-[0_20px_45px_-32px_rgba(2,6,23,0.85)] backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:bg-white/15"
            >
              <div className="mb-4 flex gap-1 text-brandOrange">
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star key={index} size={16} fill="currentColor" />
                ))}
              </div>
              <p className="text-sm leading-relaxed text-blue-50">{review}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FAQSection() {
  return (
    <section id="faq" className="section-divider bg-gradient-to-b from-blue-50/80 to-white py-24">
      <div className="section-shell max-w-4xl">
        <h2 className="text-center text-3xl font-black text-brandDark sm:text-4xl">
          שאלות נפוצות
        </h2>
        <p className="mt-4 text-center text-slate-600">
          תשובות קצרות שיעזרו לכם להגיע מוכנים יותר ולבחור נכון מהר יותר.
        </p>
        <div className="mt-10 space-y-3">
          {faqItems.map((item) => (
            <details
              key={item.question}
              className="group rounded-2xl border border-blue-200 bg-gradient-to-b from-white to-blue-50/35 p-5 shadow-[0_12px_38px_-30px_rgba(20,58,102,0.5)] transition open:shadow-[0_18px_44px_-30px_rgba(20,58,102,0.6)]"
            >
              <summary className="cursor-pointer list-none text-base font-bold text-brandDark">
                {item.question}
              </summary>
              <p className="mt-3 border-t border-blue-100 pt-3 text-sm leading-relaxed text-slate-600">
                {item.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ContactSection() {
  return (
    <section id="contact" className="section-divider relative overflow-hidden bg-gradient-to-br from-brandBlue via-blue-900 to-slate-900 py-24">
      <div className="absolute -left-20 top-24 h-64 w-64 rounded-full bg-blue-300/20 blur-3xl" />
      <div className="absolute -right-16 bottom-10 h-56 w-56 rounded-full bg-brandOrange/20 blur-3xl" />
      <div className="section-shell grid gap-8 lg:grid-cols-2">
        <div className="rounded-3xl border border-white/25 bg-gradient-to-b from-white/15 to-white/5 p-8 text-white shadow-[0_24px_60px_-35px_rgba(0,0,0,0.7)] backdrop-blur-sm">
          <p className="text-sm font-bold text-orange-200">יצירת קשר מהירה</p>
          <h2 className="mt-2 text-3xl font-black sm:text-4xl">מוכנים לעזור לכם כבר עכשיו</h2>
          <p className="mt-4 text-blue-100">
            התקשרו או שלחו הודעה ונכוון אתכם לפתרון הנכון במהירות ובמקצועיות.
          </p>
          <ul className="mt-6 space-y-3 text-sm">
            <li className="flex items-center gap-2">
              <MapPin size={16} className="text-brandOrange" />
              פיקוס 8, מודיעין מכבים רעות
            </li>
            <li className="flex items-center gap-2">
              <Phone size={16} className="text-brandOrange" />
              055-970-4424
            </li>
            <li className="flex items-center gap-2">
              <Clock3 size={16} className="text-brandOrange" />
              שעות פעילות עשויות להשתנות
            </li>
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="tel:0559704424"
              className="inline-flex items-center gap-2 rounded-xl bg-brandOrange px-5 py-3 text-sm font-bold text-white transition hover:bg-orange-600"
            >
              <Phone size={16} />
              התקשרו
            </a>
            <a
              href="https://wa.me/?text=%D7%94%D7%99%D7%99%20%D7%A8%D7%95%D7%A0%D7%99%2C%20%D7%90%D7%A9%D7%9E%D7%97%20%D7%9C%D7%A7%D7%91%D7%9C%20%D7%99%D7%99%D7%A2%D7%95%D7%A5"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-green-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-green-700"
            >
              <MessageCircle size={16} />
              וואטסאפ
            </a>
            <a
              href="https://waze.com/ul?q=%D7%A4%D7%99%D7%A7%D7%95%D7%A1%208%20%D7%9E%D7%95%D7%93%D7%99%D7%A2%D7%99%D7%9F"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-5 py-3 text-sm font-bold text-white transition hover:bg-white/20"
            >
              <Navigation size={16} />
              נווטו לחנות
            </a>
          </div>
        </div>

        <form className="rounded-3xl border border-blue-200/80 bg-gradient-to-b from-white to-blue-50/45 p-8 shadow-[0_22px_52px_-30px_rgba(15,23,42,0.5)]">
          <h3 className="text-2xl font-black text-brandDark">השאירו פרטים ונחזור אליכם</h3>
          <p className="mt-2 text-sm text-slate-600">
            נשמח להבין מה אתם צריכים ולהציע פתרון מתאים.
          </p>
          <div className="mt-6 space-y-4">
            <label className="block">
              <span className="mb-2 block text-sm font-semibold text-slate-700">שם</span>
              <input
                type="text"
                className="w-full rounded-xl border border-blue-200 bg-white px-4 py-3 outline-none transition focus:border-brandBlue"
                placeholder="השם שלכם"
              />
            </label>
            <label className="block">
              <span className="mb-2 block text-sm font-semibold text-slate-700">טלפון</span>
              <input
                type="tel"
                className="w-full rounded-xl border border-blue-200 bg-white px-4 py-3 outline-none transition focus:border-brandBlue"
                placeholder="מספר טלפון לחזרה"
              />
            </label>
            <label className="block">
              <span className="mb-2 block text-sm font-semibold text-slate-700">
                במה אפשר לעזור?
              </span>
              <textarea
                rows={4}
                className="w-full rounded-xl border border-blue-200 bg-white px-4 py-3 outline-none transition focus:border-brandBlue"
                placeholder="כתבו בקצרה את הבקשה"
              />
            </label>
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-xl bg-brandBlue px-6 py-3 text-sm font-bold text-white transition hover:bg-blue-900"
            >
              שליחת פנייה
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="relative bg-slate-950 py-12 text-slate-200">
      <div className="section-shell flex flex-col gap-3 border-t border-blue-200/20 pt-6 text-sm sm:flex-row sm:items-center sm:justify-between">
        <p className="font-semibold">הנישה של רוני</p>
        <p>055-970-4424</p>
        <p>פיקוס 8, מודיעין מכבים רעות</p>
        <p className="text-slate-400">עסק מקומי במודיעין עם שירות אמין ומקצועי.</p>
      </div>
    </footer>
  );
}
