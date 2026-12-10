import type { LanguageCode } from "@/i18n/languages";
import type { FaqEntry } from "@/content/blog/types";

// Copy for the standalone, crawlable pages that sit next to the one-page
// homepage. Product claims are limited to what the homepage already states:
// €49/month before VAT, 30 days free, no installation fee, 15% off a 2-year
// contract, and the feature list in the locale files.

export type ContentSection = {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
};

export type KeywordPageContent = {
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  eyebrow: string;
  h1: string;
  lead: string;
  primaryCta: string;
  secondaryCta: string;
  sections: ContentSection[];
  faqHeading: string;
  faq: FaqEntry[];
  relatedHeading: string;
  relatedSlugs: string[];
  breadcrumb: string;
};

export const KEYWORD_PAGE: Record<LanguageCode, KeywordPageContent> = {
  bg: {
    metaTitle: "Дигитално меню за ресторант с QR код — 49 €/месец",
    metaDescription:
      "Дигитално меню с QR код за ресторанти, кафенета и барове. Гостите сканират, поръчват и плащат от телефона си. 49 € на месец, първите 30 дни безплатно, без такса за инсталация.",
    keywords: [
      "дигитално меню",
      "дигитално меню за ресторант",
      "QR меню",
      "QR код меню",
      "електронно меню",
      "онлайн меню за ресторант",
      "меню с QR код",
      "дигитално меню цена",
    ],
    eyebrow: "Дигитално меню · QR меню · Поръчки от масата",
    h1: "Дигитално меню за ресторант с QR код",
    lead: "ChargeM3 превръща менюто ви в дигитално QR меню, което гостите отварят с камерата на телефона си. Разглеждат, поръчват и плащат директно от масата — без приложение, без чакане и без препечатване на менюта. Всичко това за 49 € на месец, а първите 30 дни са безплатни.",
    primaryCta: "Заявете безплатно демо",
    secondaryCta: "Вижте цените",
    sections: [
      {
        heading: "Какво е дигитално меню?",
        paragraphs: [
          "Дигиталното меню (наричано още QR меню, електронно меню или онлайн меню) е менюто на вашето заведение, публикувано като уеб страница. На всяка маса има QR код. Гостът го сканира с камерата на телефона си и менюто се отваря веднага в браузъра — не е нужно да сваля приложение или да се регистрира.",
          "За разлика от снимка на хартиено меню в PDF, истинското дигитално меню е интерактивно: артикулите имат описания и цени, могат да се маркират като изчерпани за секунди, а гостът може да направи поръчка и да плати от същия екран.",
        ],
      },
      {
        heading: "Как работи дигиталното меню на ChargeM3",
        paragraphs: [
          "Процесът е толкова прост, че гостите не се нуждаят от обяснения, а персоналът свиква за един ден.",
        ],
        bullets: [
          "Сканиране — гостът сканира QR кода на масата с камерата на телефона си.",
          "Разглеждане — дигиталното меню се отваря мигновено, в цветовете и с логото на вашия ресторант.",
          "Поръчка — гостът избира артикули, персонализира ги и изпраща поръчката директно от телефона.",
          "Плащане — сметката се плаща сигурно от телефона, без да се чака сервитьор.",
        ],
      },
      {
        heading: "Защо ресторантите преминават към дигитално меню",
        paragraphs: [
          "Хартиеното меню остарява в момента, в който смените цена или свърши продукт. Дигиталното меню се обновява в реално време, така че гостите винаги виждат актуалната информация.",
        ],
        bullets: [
          "Промени в менюто за минути — добавяте, редактирате или премахвате артикули без печат и без чакане.",
          "Наличност в реално време — маркирате артикул като изчерпан и той изчезва от менюто във всички обекти.",
          "По-бързо обслужване — поръчките стигат директно до персонала и намаляват грешките при приемане.",
          "Меню на няколко езика — туристите разглеждат менюто на своя език с едно докосване.",
          "Табло с анализи — виждате кои артикули се продават най-добре и как се движат поръчките.",
          "Безконтактно и хигиенично — по-малко физически контакт без компромис с обслужването.",
        ],
      },
      {
        heading: "Какво включва абонаментът",
        paragraphs: [
          "ChargeM3 е един всеобхватен план, без скрити модули и без доплащане за функции. Получавате:",
        ],
        bullets: [
          "Дигитално QR меню с вашия бранд — цветове, шрифтове и лого",
          "Поръчки и плащане от телефона на госта",
          "Мобилно приложение за наблюдение на продажбите и статистика",
          "Мобилно приложение за приемане на поръчки в движение",
          "Неограничен брой работни станции",
          "Автоматичен облачен бекъп на базата данни",
          "Автоматични обновявания, поддръжка 24/7 и отдалечен достъп",
          "Обучение на персонала и помощ при въвеждане на продуктовия каталог",
        ],
      },
      {
        heading: "Колко струва дигиталното меню?",
        paragraphs: [
          "Цената е 49 € на месец без ДДС, без такса за инсталация. Първите 30 дни са напълно безплатни и не е нужна кредитна карта, за да започнете. При 2-годишен договор получавате 15% отстъпка от месечната цена.",
          "Безплатните генератори на QR меню обикновено показват само статично меню. С ChargeM3 плащате една фиксирана сума и получавате менюто, поръчките, плащанията, мобилните приложения и поддръжката заедно.",
        ],
      },
      {
        heading: "Подходящо за ресторанти, кафенета, барове и хотели",
        paragraphs: [
          "Дигиталното меню работи навсякъде, където гостите седят на маса: ресторанти, кафенета, барове, бистра, плажни заведения и хотелски ресторанти. Базирани сме в София и обслужваме заведения в цяла България, с поддръжка на български език.",
        ],
      },
    ],
    faqHeading: "Често задавани въпроси за дигиталното меню",
    faq: [
      {
        question: "Колко струва дигитално меню за ресторант?",
        answer:
          "ChargeM3 струва 49 € на месец без ДДС, без такса за инсталация. Първите 30 дни са безплатни, а при 2-годишен договор получавате 15% отстъпка.",
      },
      {
        question: "Трябва ли гостите да свалят приложение, за да видят QR менюто?",
        answer:
          "Не. Гостите сканират QR кода с камерата на телефона и дигиталното меню се отваря директно в браузъра.",
      },
      {
        question: "Колко бързо мога да сменя цена или да махна изчерпан продукт?",
        answer:
          "Веднага. Промените в дигиталното меню се виждат в реално време от всички гости, без печат и без повторно публикуване.",
      },
      {
        question: "Може ли менюто да е на няколко езика?",
        answer:
          "Да. Дигиталното меню поддържа няколко езика и гостите превключват между тях с едно докосване.",
      },
      {
        question: "Помагате ли с въвеждането на менюто?",
        answer:
          "Да. Включени са помощ при настройка на продуктовия каталог, обучение на персонала и поддръжка 24/7.",
      },
    ],
    relatedHeading: "Полезни статии за дигиталните менюта",
    relatedSlugs: [
      "what-is-a-qr-digital-menu",
      "how-to-create-a-digital-menu",
      "best-digital-menu-systems-buyers-guide",
      "digital-menu-hidden-costs",
      "digital-menus-vs-printed-menus",
      "are-qr-code-menus-worth-it-for-small-restaurants",
    ],
    breadcrumb: "Дигитално меню",
  },
  en: {
    metaTitle: "Digital Menu for Restaurants with QR Code — €49/month",
    metaDescription:
      "A QR code digital menu for restaurants, cafés and bars. Guests scan, order and pay from their phones. €49/month, first 30 days free, no installation fee.",
    keywords: [
      "digital menu",
      "digital menu for restaurants",
      "QR code menu",
      "QR menu",
      "online restaurant menu",
      "contactless menu",
      "digital menu price",
    ],
    eyebrow: "Digital menu · QR menu · Order at the table",
    h1: "Digital Menu for Restaurants with QR Code",
    lead: "ChargeM3 turns your menu into a QR digital menu guests open with their phone camera. They browse, order and pay right from the table — no app, no waiting and no reprinting. All for €49 per month, with the first 30 days free.",
    primaryCta: "Request a free demo",
    secondaryCta: "See pricing",
    sections: [
      {
        heading: "What is a digital menu?",
        paragraphs: [
          "A digital menu (also called a QR menu, online menu or contactless menu) is your venue's menu published as a web page. Each table has a QR code. Guests scan it with their phone camera and the menu opens instantly in the browser — no app download or sign-up needed.",
          "Unlike a PDF photo of a paper menu, a real digital menu is interactive: items carry descriptions and prices, can be marked sold out in seconds, and guests can order and pay from the same screen.",
        ],
      },
      {
        heading: "How the ChargeM3 digital menu works",
        paragraphs: [
          "The flow is simple enough that guests need no explanation and staff are comfortable within a day.",
        ],
        bullets: [
          "Scan — the guest scans the QR code on the table with their phone camera.",
          "Browse — the digital menu opens instantly, in your restaurant's colors and logo.",
          "Order — the guest picks items, customizes them and sends the order from their phone.",
          "Pay — the bill is paid securely from the phone, without waiting for a server.",
        ],
      },
      {
        heading: "Why restaurants switch to a digital menu",
        paragraphs: [
          "A paper menu is out of date the moment a price changes or an item runs out. A digital menu updates in real time, so guests always see current information.",
        ],
        bullets: [
          "Menu changes in minutes — add, edit or remove items with no printing and no waiting.",
          "Real-time availability — mark an item sold out and it disappears across all your locations.",
          "Faster service — orders reach staff directly and reduce order-taking mistakes.",
          "Multi-language menus — tourists read the menu in their own language with one tap.",
          "Analytics dashboard — see best-sellers and order trends.",
          "Contactless and hygienic — less physical contact without compromising service.",
        ],
      },
      {
        heading: "What the subscription includes",
        paragraphs: [
          "ChargeM3 is one all-in-one plan, with no hidden modules and no paid add-ons. You get:",
        ],
        bullets: [
          "A branded QR digital menu — your colors, fonts and logo",
          "Ordering and payment from the guest's phone",
          "A mobile app for monitoring sales and statistics",
          "A mobile app for taking orders on the go",
          "Unlimited workstations",
          "Automatic cloud backup of your database",
          "Automatic updates, 24/7 support and remote access",
          "Staff training and help setting up your product catalog",
        ],
      },
      {
        heading: "How much does a digital menu cost?",
        paragraphs: [
          "The price is €49 per month before VAT, with no installation fee. Your first 30 days are completely free and no credit card is needed to start. Sign a 2-year contract and you get 15% off the monthly price.",
          "Free QR menu generators usually show a static menu only. With ChargeM3 you pay one fixed price and get the menu, ordering, payments, mobile apps and support together.",
        ],
      },
      {
        heading: "Built for restaurants, cafés, bars and hotels",
        paragraphs: [
          "A digital menu works anywhere guests sit at a table: restaurants, cafés, bars, bistros, beach venues and hotel restaurants. We are based in Sofia, Bulgaria, and support venues in English and Bulgarian.",
        ],
      },
    ],
    faqHeading: "Digital menu FAQ",
    faq: [
      {
        question: "How much does a digital menu for a restaurant cost?",
        answer:
          "ChargeM3 costs €49 per month before VAT, with no installation fee. The first 30 days are free, and a 2-year contract gets you 15% off.",
      },
      {
        question: "Do guests need to download an app to see the QR menu?",
        answer:
          "No. Guests scan the QR code with their phone camera and the digital menu opens straight in the browser.",
      },
      {
        question: "How quickly can I change a price or remove a sold-out item?",
        answer:
          "Instantly. Changes to the digital menu are visible to every guest in real time, with no reprinting or republishing.",
      },
      {
        question: "Can the menu be in several languages?",
        answer:
          "Yes. The digital menu supports multiple languages and guests switch between them with one tap.",
      },
      {
        question: "Do you help set up the menu?",
        answer:
          "Yes. Product catalog setup guidance, staff training and 24/7 support are all included.",
      },
    ],
    relatedHeading: "Helpful guides about digital menus",
    relatedSlugs: [
      "what-is-a-qr-digital-menu",
      "how-to-create-a-digital-menu",
      "best-digital-menu-systems-buyers-guide",
      "digital-menu-hidden-costs",
      "digital-menus-vs-printed-menus",
      "are-qr-code-menus-worth-it-for-small-restaurants",
    ],
    breadcrumb: "Digital menu",
  },
};

export type SimplePageContent = {
  metaTitle: string;
  metaDescription: string;
  h1: string;
  lead: string;
  breadcrumb: string;
  sections: ContentSection[];
  relatedHeading: string;
  relatedSlugs: string[];
  cta: string;
};

export const PRICING_PAGE: Record<LanguageCode, SimplePageContent> = {
  bg: {
    metaTitle: "Цени за дигитално меню — 49 € на месец, 30 дни безплатно",
    metaDescription:
      "Цена на дигитално QR меню ChargeM3: 49 € на месец без ДДС, без такса за инсталация, първите 30 дни безплатно и 15% отстъпка при 2-годишен договор.",
    h1: "Цени на ChargeM3: дигитално меню за 49 € на месец",
    lead: "Един план, една ясна цена. Дигитално QR меню, поръчки и плащания от масата, мобилни приложения и поддръжка 24/7 — без такса за инсталация и без скрити разходи.",
    breadcrumb: "Цени",
    sections: [
      {
        heading: "Какво плащате и какво не",
        paragraphs: [
          "Плащате 49 € на месец без ДДС. Няма такса за инсталация, няма доплащане за допълнителни работни станции и няма отделни модули. Първите 30 дни са безплатни и не е нужна кредитна карта.",
        ],
        bullets: [
          "49 € / месец без ДДС",
          "30 дни безплатен пробен период",
          "0 € такса за инсталация",
          "15% отстъпка при 2-годишен договор",
          "Неограничен брой работни станции",
        ],
      },
    ],
    relatedHeading: "Сравнете преди да изберете",
    relatedSlugs: [
      "digital-menu-hidden-costs",
      "free-vs-paid-digital-menu-creators",
      "are-qr-code-menus-worth-it-for-small-restaurants",
      "best-digital-menu-systems-buyers-guide",
    ],
    cta: "Започнете безплатните 30 дни",
  },
  en: {
    metaTitle: "Digital Menu Pricing — €49/month, 30 Days Free",
    metaDescription:
      "ChargeM3 QR digital menu pricing: €49 per month before VAT, no installation fee, first 30 days free and 15% off with a 2-year contract.",
    h1: "ChargeM3 pricing: a digital menu for €49 per month",
    lead: "One plan, one clear price. A QR digital menu, table ordering and payments, mobile apps and 24/7 support — with no installation fee and no hidden costs.",
    breadcrumb: "Pricing",
    sections: [
      {
        heading: "What you pay — and what you don't",
        paragraphs: [
          "You pay €49 per month before VAT. There is no installation fee, no charge for extra workstations and no separate modules. The first 30 days are free and no credit card is required.",
        ],
        bullets: [
          "€49 / month before VAT",
          "30-day free trial",
          "€0 installation fee",
          "15% off with a 2-year contract",
          "Unlimited workstations",
        ],
      },
    ],
    relatedHeading: "Compare before you choose",
    relatedSlugs: [
      "digital-menu-hidden-costs",
      "free-vs-paid-digital-menu-creators",
      "are-qr-code-menus-worth-it-for-small-restaurants",
      "best-digital-menu-systems-buyers-guide",
    ],
    cta: "Start your free 30 days",
  },
};

export const FAQ_PAGE: Record<LanguageCode, SimplePageContent> = {
  bg: {
    metaTitle: "Често задавани въпроси за дигиталното меню",
    metaDescription:
      "Отговори на най-честите въпроси за дигиталното QR меню ChargeM3: цена, безплатен период, приложение за гостите, работни станции, сигурност и поддръжка.",
    h1: "Често задавани въпроси за дигиталното меню ChargeM3",
    lead: "Всичко, което ресторантьорите ни питат преди да започнат — цена, пробен период, как работи QR менюто и какво е включено.",
    breadcrumb: "ЧЗВ",
    sections: [],
    relatedHeading: "Още отговори в блога",
    relatedSlugs: [
      "what-is-a-qr-digital-menu",
      "do-customers-like-digital-menus",
      "keep-your-digital-menu-secure",
      "how-to-train-staff-on-your-digital-menu",
    ],
    cta: "Заявете безплатно демо",
  },
  en: {
    metaTitle: "Digital Menu FAQ — Pricing, Trial, Setup and Support",
    metaDescription:
      "Answers to the most common questions about the ChargeM3 QR digital menu: price, free trial, no app for guests, workstations, data safety and support.",
    h1: "Frequently asked questions about the ChargeM3 digital menu",
    lead: "Everything restaurant owners ask us before getting started — price, trial, how the QR menu works and what's included.",
    breadcrumb: "FAQ",
    sections: [],
    relatedHeading: "More answers on the blog",
    relatedSlugs: [
      "what-is-a-qr-digital-menu",
      "do-customers-like-digital-menus",
      "keep-your-digital-menu-secure",
      "how-to-train-staff-on-your-digital-menu",
    ],
    cta: "Request a free demo",
  },
};
