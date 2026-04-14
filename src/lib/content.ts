import {
  Briefcase,
  Drill,
  Flower2,
  Lightbulb,
  PaintBucket,
  Plug,
  ShieldCheck,
  Sparkles,
  Wrench,
} from "lucide-react";

export const navLinks = [
  { label: "ראשי", href: "#hero" },
  { label: "על החנות", href: "#about" },
  { label: "שירותים ומחלקות", href: "#services" },
  { label: "למה אנחנו", href: "#benefits" },
  { label: "לקוחות מספרים", href: "#reviews" },
  { label: "שאלות נפוצות", href: "#faq" },
  { label: "יצירת קשר", href: "#contact" },
];

export const categories = [
  {
    title: "כלי עבודה",
    description: "כלים ידניים וחשמליים לאנשי מקצוע וללקוחות פרטיים.",
    icon: Drill,
  },
  {
    title: "חשמל",
    description: "אביזרי חשמל איכותיים לפרויקטים קטנים וגדולים.",
    icon: Plug,
  },
  {
    title: "תאורה",
    description: "פתרונות תאורה פונקציונליים ודקורטיביים לבית ולעסק.",
    icon: Lightbulb,
  },
  {
    title: "אינסטלציה",
    description: "ציוד אינסטלציה אמין עם התאמה נכונה לצורך שלך.",
    icon: Wrench,
  },
  {
    title: "פירזול",
    description: "ברגים, מחברים ופתרונות קיבוע למגוון עבודות.",
    icon: Briefcase,
  },
  {
    title: "כלי גינון",
    description: "מבחר כלי גינה שמאפשר עבודה נוחה ויעילה יותר.",
    icon: Flower2,
  },
  {
    title: "צבע",
    description: "מוצרים ואביזרים לצביעה מדויקת עם גימור נקי.",
    icon: PaintBucket,
  },
  {
    title: "השכרת כלי עבודה",
    description: "צריך כלי לפרויקט נקודתי? חוסכים עלות עם השכרה משתלמת.",
    icon: Sparkles,
  },
];

export const benefits = [
  {
    title: "שירות אישי ואדיב",
    description: "היכרות אמיתית עם הלקוחות וליווי סבלני עד שמוצאים פתרון.",
  },
  {
    title: "ייעוץ מקצועי",
    description: "ניסיון מקצועי שמכוון אותך למוצר הנכון כבר בפעם הראשונה.",
  },
  {
    title: "מחירים מעולים",
    description: "תמורה גבוהה במחיר הוגן שמתאים ללקוחות פרטיים ובעלי מקצוע.",
  },
  {
    title: "מגוון רחב של מוצרים",
    description: "כל מה שצריך לעבודות בית, תחזוקה ושיפוץ במקום אחד.",
  },
  {
    title: "פתרונות מהירים",
    description: "מגיעים עם בעיה, יוצאים עם דרך ברורה לטפל בה כבר היום.",
  },
  {
    title: "עסק מקומי במודיעין",
    description: "קרוב לבית, זמין, ומחויב לשירות איכותי לקהילה המקומית.",
  },
];

export const reviews = [
  "לקוחות מתארים חוויית קנייה מהירה ונעימה, עם שירות אדיב שמכבד את הזמן שלהם.",
  "חוזרת שוב ושוב הערכה לרמת מקצועיות גבוהה וליכולת לכוון למוצר מדויק לצורך.",
  "לקוחות מציינים מחירים נוחים והוגנים, במיוחד ביחס לאיכות ולשירות שמקבלים.",
  "רבים מספרים שקיבלו עזרה אמיתית בפתרון בעיות טכניות ולא רק מכירה של מוצר.",
  "היחס האישי בולט במיוחד: הקשבה, סבלנות וליווי שמייצר תחושת ביטחון.",
];

export const trustItems = [
  "דירוג גוגל 5.0",
  "18 ביקורות חיוביות",
  "שירות מקומי במודיעין",
];

export const shieldIcon = ShieldCheck;
