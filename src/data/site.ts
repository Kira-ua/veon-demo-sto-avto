// Facts for the homepage. Source: veon/client.json only (ids in comments). Nothing here is invented.

export interface Phone { display: string; href: string; short: string; }

// company.contacts.phones[0..1], B-F007. The 067 number is not confirmed and is not shown.
export const phoneMain: Phone = { display: "+38 063 392 82 97", short: "063 392 82 97", href: "tel:+380633928297" };
export const phoneSecond: Phone = { display: "+38 093 375 33 76", short: "093 375 33 76", href: "tel:+380933753376" };

// company.contacts.emails[0]
export const email = { display: "info@sto-avto.lviv.ua", href: "mailto:info@sto-avto.lviv.ua" };

// company.contacts.addresses[0..2], B-F008. Skniliv / Okruzhna 9 is not confirmed and is not shown.
export const addresses = [
  { street: "Личаківська, 150", full: "вул. Личаківська, 150" },
  { street: "Стрийська, 109", full: "вул. Стрийська, 109" },
  { street: "Промислова, 9", full: "вул. Промислова, 9" },
];

export interface ServiceGroup { id: string; name: string; items: string[]; }

// company.products_services[0..11], B-F003
export const services: ServiceGroup[] = [
  { id: "to", name: "Технічне обслуговування", items: ["Заміна фільтрів", "Заміна охолоджувальної рідини", "Заміна масла в двигуні", "Заміна ременя і ланцюга ГРМ"] },
  { id: "diag", name: "Діагностика", items: ["Електронна діагностика сканером", "Діагностика інжектора", "Діагностика АКПП", "Діагностика заднього моста"] },
  { id: "hodova", name: "Ходова частина", items: ["Діагностика ходової", "Шиномонтаж", "Заміна амортизаторів", "Ремонт пневмопідвіски"] },
  { id: "dvygun", name: "Двигун", items: ["Діагностика двигуна", "ТО двигуна", "Ремонт системи охолодження", "Ремонт паливної системи"] },
  { id: "dyzel", name: "Дизельні двигуни", items: ["Діагностика", "Капітальний ремонт", "Обслуговування", "Промивання форсунок"] },
  { id: "elektro", name: "Електрообладнання", items: ["Система запалювання", "Стартер", "Автокондиціонер", "Електропроводка"] },
  { id: "kermo", name: "Рульове управління", items: ["ABS", "Гідропідсилювач керма", "Рульова рейка", "Заміна кульової опори"] },
  { id: "galma", name: "Гальмівна система", items: ["Діагностика гальм", "Заміна колодок", "Заміна дисків", "Ремонт супорта"] },
  { id: "transmisiya", name: "Трансмісія", items: ["Заміна зчеплення", "Ремонт заднього моста", "Ремонт МКПП", "Заміна ШРУСа"] },
  { id: "kuzov", name: "Кузовний ремонт", items: ["Стапельні роботи", "Рихтування", "Ремонт сколів і подряпин", "Ремонт бамперів"] },
  { id: "farbuvannya", name: "Фарбування", items: ["Фарбування авто", "Аерографія", "Полірування фар", "Полірування кузова"] },
  { id: "dodatkovo", name: "Мийка, тонування, скло", items: ["Автомийка", "Тонування авто", "Заміна автомобільного скла"] },
];

export const futureNote = "Розділ у розробці";
