import { useEffect, useState } from 'react'

type Lang = 'az' | 'en' | 'ru'

type Localized = Record<Lang, string>

type MenuItem = {
  image: string
  price: string
  name: Localized
  description: Localized
}

type Category = {
  id: string
  title: Localized
  subtitle: Localized
  items: MenuItem[]
}

const u = (photoId: string) =>
  `https://images.unsplash.com/photo-${photoId}?auto=format&fit=crop&w=280&q=80`

const menu: Category[] = [
  {
    id: 'seher',
    title: {
      az: 'Səhər yeməyi',
      en: 'Breakfast',
      ru: 'Завтрак',
    },
    subtitle: {
      az: 'Günə yüngül və dadlı başlanğıc',
      en: 'A light, flavourful start to the day',
      ru: 'Лёгкое и вкусное начало дня',
    },
    items: [
      {
        name: {
          az: 'Paris kruvasanı',
          en: 'Paris croissant',
          ru: 'Парижский круассан',
        },
        description: {
          az: 'Kərə yağı ilə qatlanmış xəmir, ev mürəbbəsi və qatıq yağı.',
          en: 'Butter-laminated dough, house jam and cultured butter.',
          ru: 'Слоёное тесто на сливочном масле, домашнее варенье и сливочное масло.',
        },
        price: '9 ₼',
        image: u('1555507036-ab1f4038808a'),
      },
      {
        name: {
          az: 'Florentin yumurtası',
          en: 'Eggs Florentine',
          ru: 'Яйца по-флорентийски',
        },
        description: {
          az: 'Yumşaq bişmiş yumurta, qızdırılmış ispanaq, brioche üzərində hollandez sousu.',
          en: 'Soft-cooked egg, wilted spinach, hollandaise on brioche.',
          ru: 'Яйцо, шпинат, голландский соус на бриоши.',
        },
        price: '18 ₼',
        image: u('1525351484163-7529414344d8'),
      },
      {
        name: {
          az: 'Tüstülənmiş qızılbalıq tartini',
          en: 'Smoked salmon tartine',
          ru: 'Тартин с копчёным лососем',
        },
        description: {
          az: 'Şimal çovdarı, smetana, kapari, şüyüd və limon qabığı.',
          en: 'Nordic rye, crème fraîche, capers, dill and lemon zest.',
          ru: 'Северный рожь, сметана, каперсы, укроп и цедра лимона.',
        },
        price: '21 ₼',
        image: u('1467003909585-2f8a72700288'),
      },
      {
        name: {
          az: 'Trüflü qarışıq yumurta',
          en: 'Truffle scrambled eggs',
          ru: 'Яичница-болтунья с трюфелем',
        },
        description: {
          az: 'Kənd yumurtası, qara trüf yağı ilə qatlanmış, göyərti ilə.',
          en: 'Farm eggs folded with black truffle butter and herbs.',
          ru: 'Деревенские яйца с чёрным трюфельным маслом и зеленью.',
        },
        price: '24 ₼',
        image:
          'https://images.immediate.co.uk/production/volatile/sites/30/2013/05/Eggs-on-toast-16f7239.jpg',
      },
      {
        name: {
          az: 'Mövsüm meyvəsi və yoqurt',
          en: 'Seasonal fruit & yogurt',
          ru: 'Сезонные фрукты и йогурт',
        },
        description: {
          az: 'Yunan yoqurdu, ağcaqovuq balı, qızardılmış fındıq, bəzək çiçəyi.',
          en: 'Greek yogurt, acacia honey, toasted hazelnuts, edible flowers.',
          ru: 'Греческий йогурт, акациевый мёд, фундук, съедобные цветы.',
        },
        price: '14 ₼',
        image:
          'https://www.getgreenmustache.com/cdn/shop/articles/yogurt-berries_cb5e434e-2097-41c5-8943-9150b8d5d21b.jpg?v=1448437156',
      },
    ],
  },
  {
    id: 'esas',
    title: {
      az: 'Əsas yeməklər',
      en: 'Main courses',
      ru: 'Основные блюда',
    },
    subtitle: {
      az: 'Şefin imzalı təqdimatları',
      en: "The chef's signature plates",
      ru: 'Фирменные блюда шефа',
    },
    items: [
      {
        name: {
          az: 'Göyərti örtüklü quzu',
          en: 'Herb-crusted lamb',
          ru: 'Ягнёнок в травяной корочке',
        },
        description: {
          az: 'Quzu kaburğası, rozmarin sousu, qızardılmış kök tərəvəz, nanə yağı.',
          en: 'Lamb rack, rosemary jus, roasted roots, mint oil.',
          ru: 'Каре ягнёнка, соус розмарин, запечённые коренья, мятное масло.',
        },
        price: '56 ₼',
        image: u('1544025162-d76694265947'),
      },
      {
        name: {
          az: 'Çəngəl balığı',
          en: 'Pan-seared snapper',
          ru: 'Рыба-лутян',
        },
        description: {
          az: 'Xırt-xırt dərisi, safran velute, rezene tozu, sitrus notları.',
          en: 'Crisp skin, saffron velouté, fennel pollen, citrus notes.',
          ru: 'Хрустящая кожа, шафрановый велуте, фенхель, цитрус.',
        },
        price: '48 ₼',
        image: u('1563379926898-05f4575a45d8'),
      },
      {
        name: {
          az: 'Porçini papardelle',
          en: 'Porcini pappardelle',
          ru: 'Паппарделле с белыми грибами',
        },
        description: {
          az: 'Əl ilə kəsilmiş pasta, meşə göbələyi, trüf kremi, pekorino pendiri.',
          en: 'Hand-cut pasta, porcini, truffle cream, pecorino.',
          ru: 'Ручная паста, белые грибы, трюфельный крем, пекорино.',
        },
        price: '36 ₼',
        image: u('1473093295043-cdd812d0e601'),
      },
      {
        name: {
          az: 'Ördək portağal ilə',
          en: 'Duck à l’orange',
          ru: 'Утка с апельсином',
        },
        description: {
          az: 'Konfi ördək budu, qan portağalı qlazur, endiviya, ədviyyatlı sous.',
          en: 'Confit duck leg, blood-orange glaze, endive, spiced jus.',
          ru: 'Конфи из утиной ножки, глазурь из красного апельсина, эндивий.',
        },
        price: '52 ₼',
        image: u('1567620905732-2d1ec7ab7445'),
      },
      {
        name: {
          az: 'Bağ təzəliyi kasası',
          en: 'Garden harvest bowl',
          ru: 'Овощная миска',
        },
        description: {
          az: 'Qədim taxıllar, qızardılmış tərəvəz, tahin-limon sousu.',
          en: 'Ancient grains, roasted vegetables, tahini-lemon dressing.',
          ru: 'Древние злаки, запечённые овощи, соус тахини-лимон.',
        },
        price: '28 ₼',
        image: u('1540189549336-e6e99c3679fe'),
      },
      {
        name: {
          az: 'Quru yaşlanmış ribay steyk',
          en: 'Dry-aged ribeye',
          ru: 'Рибай с сухой выдержкой',
        },
        description: {
          az: '28 gün yaşlanmış mal əti, sümük iliyi yağı, közlənmiş soğan.',
          en: '28-day aged beef, bone-marrow butter, charred onion.',
          ru: 'Говядина 28 дней выдержки, масло костного мозга, карамелизованный лук.',
        },
        price: '62 ₼',
        image: u('1544025162-d76694265947'),
      },
    ],
  },
  {
    id: 'kabablar',
    title: {
      az: 'Kabablar',
      en: 'Kebabs',
      ru: 'Кебабы',
    },
    subtitle: {
      az: 'Mangal üzərində ət seçimi',
      en: 'Charcoal-grilled meat selection',
      ru: 'Мясо на углях',
    },
    items: [
      {
        name: {
          az: 'Lülə kabab',
          en: 'Lyulya kebab',
          ru: 'Люля-кебаб',
        },
        description: {
          az: 'Quzu əti, sumaqa, soğan — lavaş və turşu ilə.',
          en: 'Minced lamb, sumac, onion — with lavash and pickles.',
          ru: 'Баранина фарш, сумах, лук — с лавашем и соленьями.',
        },
        price: '18 ₼',
        image: 'https://i.ytimg.com/vi/Qb6lAp0Xt6I/maxresdefault.jpg',
      },
      {
        name: {
          az: 'Tika kabab',
          en: 'Tika kebab',
          ru: 'Тика-кебаб',
        },
        description: {
          az: 'Quzu filesi, ədviyyat marinadı, qril tərəvəz.',
          en: 'Lamb fillet, spiced marinade, grilled vegetables.',
          ru: 'Филе баранина, маринад со специями, овощи гриль.',
        },
        price: '22 ₼',
        image: u('1544025162-d76694265947'),
      },
      {
        name: {
          az: 'Təndir kabab',
          en: 'Tandoor kebab',
          ru: 'Тандыр-кебаб',
        },
        description: {
          az: 'Mal əti dilimləri, təndir notu, qırmızı soğan salatı.',
          en: 'Beef slices, tandoor aroma, red-onion salad.',
          ru: 'Ломтики говядины, аромат тандыра, салат из красного лука.',
        },
        price: '24 ₼',
        image: 'https://imageproxy.wolt.com/assets/67d81845829e4a2306e00b7f',
      },
      {
        name: {
          az: 'Quzu qabırğası',
          en: 'Lamb chops',
          ru: 'Каре ягнёнка',
        },
        description: {
          az: 'Nəbzə kabab, rozmarin, limon, nar ərişdəsi.',
          en: 'Rib chops, rosemary, lemon, pomegranate reduction.',
          ru: 'Рёбрышки, розмарин, лимон, соус из граната.',
        },
        price: '32 ₼',
        image:
          'https://evdar.az/wp-content/uploads/Dad%C4%B1na-Doyum-Olmayan-Sobada-Quzu-Qab%C4%B1r%C4%9Fas%C4%B1.jpg',
      },
    ],
  },
  {
    id: 'baliglar',
    title: {
      az: 'Balıqlar',
      en: 'Fish',
      ru: 'Рыба',
    },
    subtitle: {
      az: 'Dəniz və çay balıqları',
      en: 'Sea and freshwater fish',
      ru: 'Морская и пресноводная рыба',
    },
    items: [
      {
        name: {
          az: 'Qril çəngəl balığı',
          en: 'Grilled sea bream',
          ru: 'Дорада на гриле',
        },
        description: {
          az: 'Limon yağı, göyərti, sitrus sousu.',
          en: 'Olive oil, herbs, citrus dressing.',
          ru: 'Оливковое масло, зелень, цитрусовый соус.',
        },
        price: '28 ₼',
        image:
          'https://bonduelle.az/storage/posts/1cd98cbf56f4624ed967d4261dbbe780.jpeg',
      },
      {
        name: {
          az: 'Levrek filesi',
          en: 'Sea bass fillet',
          ru: 'Филе сибаса',
        },
        description: {
          az: 'Kərəviz püresi, ağ şərab sousu, kapari.',
          en: 'Celery purée, white wine sauce, capers.',
          ru: 'Пюре из сельдерея, соус из белого вина, каперсы.',
        },
        price: '32 ₼',
        image:
          'https://t4.ftcdn.net/jpg/00/42/49/95/360_F_42499558_CIh8B8cQxGwpHxdoVftdS5j6jgmDHsRK.jpg',
      },
      {
        name: {
          az: 'Som balığı steyki',
          en: 'Salmon steak',
          ru: 'Стейк из лосося',
        },
        description: {
          az: 'Yüngül tüstü, ispanaq, limon-kapers sousu.',
          en: 'Light smoke, spinach, lemon-caper sauce.',
          ru: 'Лёгкое копчение, шпинат, соус лимон-каперсы.',
        },
        price: '34 ₼',
        image:
          'https://i.pinimg.com/736x/63/df/d9/63dfd9a0ab282ab1fe09da0074ac77a0.jpg',
      },
      {
        name: {
          az: 'Qızardılmış kalamar',
          en: 'Fried calamari',
          ru: 'Жареный кальмар',
        },
        description: {
          az: 'Xırt-xırt örtük, ailoli, limon.',
          en: 'Crisp coating, aioli, lemon.',
          ru: 'Хрустящая панировка, айоли, лимон.',
        },
        price: '20 ₼',
        image:
          'https://i0.wp.com/www.kalofagas.ca/wp-content/uploads/2008/02/20200617_123716-01.jpeg?resize=800%2C586&ssl=1',
      },
    ],
  },
  {
    id: 'qelyanalti',
    title: {
      az: 'Qəlyanaltı',
      en: 'Starters',
      ru: 'Закуски',
    },
    subtitle: {
      az: 'Masaya yüngül başlanğıc',
      en: 'Light bites to begin',
      ru: 'Лёгкое начало трапезы',
    },
    items: [
      {
        name: {
          az: 'Humus və lavaş',
          en: 'Hummus & lavash',
          ru: 'Хумус и лаваш',
        },
        description: {
          az: 'Noxud püresi, tahin, zeytun yağı, sumaqa.',
          en: 'Chickpea purée, tahini, olive oil, sumac.',
          ru: 'Нутовое пюре, тахини, оливковое масло, сумах.',
        },
        price: '10 ₼',
        image: u('1540189549336-e6e99c3679fe'),
      },
      {
        name: {
          az: 'Brusketta',
          en: 'Bruschetta',
          ru: 'Брускетта',
        },
        description: {
          az: 'Qızardılmış çörək, pomidor, bazilik, balzamik.',
          en: 'Toasted bread, tomato, basil, balsamic.',
          ru: 'Гренки, помидор, базилик, бальзамик.',
        },
        price: '12 ₼',
        image: u('1504674900247-0877df9cc836'),
      },
      {
        name: {
          az: 'Pendir lövhəsi',
          en: 'Cheese plate',
          ru: 'Сырная тарелка',
        },
        description: {
          az: 'Seçilmiş pendirlər, qoz, məcun.',
          en: 'Selected cheeses, walnuts, jam.',
          ru: 'Ассорти сыров, грецкий орех, варенье.',
        },
        price: '22 ₼',
        image: u('1486297678162-eb2a19b0a32d'),
      },
      {
        name: {
          az: 'Qril tərəvəz',
          en: 'Grilled vegetables',
          ru: 'Овощи гриль',
        },
        description: {
          az: 'Badımcan, kabak, bolqar bibəri, zeytun yağı.',
          en: 'Aubergine, courgette, bell pepper, olive oil.',
          ru: 'Баклажан, кабачок, перец, оливковое масло.',
        },
        price: '14 ₼',
        image: u('1540189549336-e6e99c3679fe'),
      },
    ],
  },
  {
    id: 'isti_yemekler',
    title: {
      az: 'İsti yeməklər',
      en: 'Hot dishes',
      ru: 'Горячие блюда',
    },
    subtitle: {
      az: 'Ev üsulu və klassik dadlar',
      en: 'Homestyle classics',
      ru: 'Домашняя классика',
    },
    items: [
      {
        name: {
          az: 'Şah plov',
          en: 'Shah pilaf',
          ru: 'Шах-плов',
        },
        description: {
          az: 'Düyü, quzu əti, quru meyvə, zəfəran notu.',
          en: 'Rice, lamb, dried fruit, saffron note.',
          ru: 'Рис, баранина, сухофрукты, шафран.',
        },
        price: '18 ₼',
        image:
          'https://anadolu.az/wp-content/uploads/2025/03/Sah-plov-746x746-1.jpg',
      },
      {
        name: {
          az: 'Üzüm yarpağında dolma',
          en: 'Stuffed vine leaves',
          ru: 'Долма в виноградных листьях',
        },
        description: {
          az: 'Ət və düyü dolması, qatıq ilə.',
          en: 'Meat & rice filling, served with yogurt.',
          ru: 'Фарш мяса и риса, с йогуртом.',
        },
        price: '14 ₼',
        image: u('1540189549336-e6e99c3679fe'),
      },
      {
        name: {
          az: 'Mantı',
          en: 'Manti dumplings',
          ru: 'Манты',
        },
        description: {
          az: 'Ətli xəmir, sarımsaqlı qatıq sousu.',
          en: 'Meat-filled dough, garlic yogurt sauce.',
          ru: 'Тесто с мясом, йогуртовый соус с чесноком.',
        },
        price: '16 ₼',
        image: u('1473093295043-cdd812d0e601'),
      },
      {
        name: {
          az: 'Gürcü ət sacı',
          en: 'Spiced meat sizzler',
          ru: 'Жареное мясо со специями',
        },
        description: {
          az: 'Tərəvəzlə birlikdə qızardılmış ət, isti sacda.',
          en: 'Seared meat with vegetables on a hot platter.',
          ru: 'Обжаренное мясо с овощами на горячей сковороде.',
        },
        price: '26 ₼',
        image: u('1544025162-d76694265947'),
      },
    ],
  },
  {
    id: 'salatlar',
    title: {
      az: 'Salatlar',
      en: 'Salads',
      ru: 'Салаты',
    },
    subtitle: {
      az: 'Təzə tərəvəz və yüngül souslar',
      en: 'Fresh greens & light dressings',
      ru: 'Свежая зелень и лёгкие заправки',
    },
    items: [
      {
        name: {
          az: 'Çoban salatı',
          en: 'Shepherd salad',
          ru: 'Салат «Чобан»',
        },
        description: {
          az: 'Pomidor, xiyar, göy soğan, göyərti, zeytun yağı.',
          en: 'Tomato, cucumber, spring onion, herbs, olive oil.',
          ru: 'Помидор, огурец, зелёный лук, зелень, оливковое масло.',
        },
        price: '9 ₼',
        image: u('1540189549336-e6e99c3679fe'),
      },
      {
        name: {
          az: 'Sezar salatı',
          en: 'Caesar salad',
          ru: 'Салат «Цезарь»',
        },
        description: {
          az: 'Qızdırılmış toyuq, romaine, parmezan, ançue sousu.',
          en: 'Warm chicken, romaine, parmesan, anchovy dressing.',
          ru: 'Тёплая курица, романо, пармезан, заправка с анчоусами.',
        },
        price: '16 ₼',
        image: u('1546069901-ba9599a7e63c'),
      },
      {
        name: {
          az: 'Yunanca salat',
          en: 'Greek salad',
          ru: 'Греческий салат',
        },
        description: {
          az: 'Pomidor, xiyar, feta, zeytun, oreqano.',
          en: 'Tomato, cucumber, feta, olives, oregano.',
          ru: 'Помидор, огурец, фета, оливки, орегано.',
        },
        price: '12 ₼',
        image: u('1540189549336-e6e99c3679fe'),
      },
      {
        name: {
          az: 'Paytaxt salatı',
          en: 'Capital salad',
          ru: 'Столичный салат',
        },
        description: {
          az: 'Kartof, yumurta, turşu, mayonez — klassik resept.',
          en: 'Potato, egg, pickles, mayo — classic recipe.',
          ru: 'Картофель, яйцо, соленья, майонез — классический рецепт.',
        },
        price: '10 ₼',
        image: u('1525351484163-7529414344d8'),
      },
    ],
  },
  {
    id: 'sirniyyat',
    title: {
      az: 'Şirniyyatlar',
      en: 'Desserts',
      ru: 'Десерты',
    },
    subtitle: {
      az: 'Axşamın şirin finalı',
      en: 'A sweet finale',
      ru: 'Сладкое завершение вечера',
    },
    items: [
      {
        name: {
          az: 'Krem brüle',
          en: 'Crème brûlée',
          ru: 'Крем-брюле',
        },
        description: {
          az: 'Madaqaskar vanili, karamelizə şəkər qabığı, giləmeyvə kompotu.',
          en: 'Madagascar vanilla, caramelised sugar crust, berry compote.',
          ru: 'Ваниль Мадагаскара, карамельная корочка, ягодный компот.',
        },
        price: '16 ₼',
        image: u('1551024506-0bccd828d307'),
      },
      {
        name: {
          az: 'Armud tarte tateni',
          en: 'Pear tarte tatin',
          ru: 'Грушевый тарт татен',
        },
        description: {
          az: 'Karamelizə armud, xırt-xırt xəmir, smetana kremi.',
          en: 'Caramelised pear, crisp pastry, crème fraîche.',
          ru: 'Карамелизированная груша, хрустящее тесто, сметанный крем.',
        },
        price: '17 ₼',
        image: u('1504674900247-0877df9cc836'),
      },
      {
        name: {
          az: 'Əsəlim-limon sorbe',
          en: 'Basil & lime sorbet',
          ru: 'Сорбет базилик-лайм',
        },
        description: {
          az: 'Təmizləyici desert: mikro əsəlim və sitrus qabığı ilə.',
          en: 'Refreshing dessert with micro basil and citrus zest.',
          ru: 'Освежающий десерт с микробазиликом и цедрой цитруса.',
        },
        price: '12 ₼',
        image: u('1578985545062-69928b1d9587'),
      },
      {
        name: {
          az: 'Sənətkar pendir lövhəsi',
          en: 'Artisan cheese board',
          ru: 'Сырная тарелка',
        },
        description: {
          az: 'Mövsüm pendirləri, bal petəyi, əncir, qozlu tost.',
          en: 'Seasonal cheeses, honeycomb, fig, walnut toast.',
          ru: 'Сезонные сыры, соты мёда, инжир, тост с грецким орехом.',
        },
        price: '26 ₼',
        image: u('1486297678162-eb2a19b0a32d'),
      },
    ],
  },
  {
    id: 'ickiler',
    title: {
      az: 'İçkilər',
      en: 'Drinks',
      ru: 'Напитки',
    },
    subtitle: {
      az: 'Soyuq içkilər — Fanta, Kola, Slavyanka düşəs, Sprite, qazlı su',
      en: 'Cold drinks — Fanta, cola, Slavyanka lemonade, Sprite, sparkling water',
      ru: 'Холодные напитки — Fanta, кола, лимонад Slavyanka, Sprite, газированная вода',
    },
    items: [
      {
        name: {
          az: 'Fanta',
          en: 'Fanta',
          ru: 'Fanta',
        },
        description: {
          az: 'Portağal dadlı qazlı içki — sərinləndirici və şirin notlar.',
          en: 'Orange sparkling soft drink — crisp and sweet.',
          ru: 'Апельсиновый газированный напиток — освежающий и сладкий.',
        },
        price: '4 ₼',
        image:
          'https://www.coca-cola.com/content/dam/onexp/gb/en/product/fanta-orange-2025.jpg',
      },
      {
        name: {
          az: 'Kola (Coca-Cola)',
          en: 'Cola (Coca-Cola)',
          ru: 'Кола (Coca-Cola)',
        },
        description: {
          az: 'Klassik kola dadı — buz ilə xidmət olunur.',
          en: 'Classic cola flavour — served with ice.',
          ru: 'Классический вкус колы — подаётся со льдом.',
        },
        price: '4 ₼',
        image: u('1554866585-cd94860890b7'),
      },
      {
        name: {
          az: 'Slavyanka düşəs',
          en: 'Slavyanka lemonade',
          ru: 'Лимонад Slavyanka',
        },
        description: {
          az: 'Limonad — təzə sitrus dadı, sərin və yüngül qazlı içki.',
          en: 'Lemonade — fresh citrus, light sparkling refreshment.',
          ru: 'Лимонад — свежий цитрус, лёгкая газировка.',
        },
        price: '4 ₼',
        image:
          'https://slavyanka.az/uploads/2024/10/1-5-l-duses-limonadi.jpg',
      },
      {
        name: {
          az: 'Sprite',
          en: 'Sprite',
          ru: 'Sprite',
        },
        description: {
          az: 'Limon və laym dadlı, yüngül və sərin qazlı içki.',
          en: 'Lemon-lime sparkling drink — light and crisp.',
          ru: 'Лимон-лайм — лёгкий освежающий газированный напиток.',
        },
        price: '4 ₼',
        image:
          'https://nosherz.com/cdn/shop/products/Sprite-e1537139444640_grande.jpg?v=1643130263',
      },
      {
        name: {
          az: 'Qazlı su',
          en: 'Sparkling water',
          ru: 'Газированная вода',
        },
        description: {
          az: 'Sirab qazlı mineral su — təmiz və sərin.',
          en: 'Sirab sparkling mineral water — clean and crisp.',
          ru: 'Минеральная газированная вода Sirab — чистая и освежающая.',
        },
        price: '4 ₼',
        image:
          'https://www.sirab.az/assets/images/products_items/qazli_suse_075.webp',
      },
    ],
  },
]

const ui: Record<
  Lang,
  {
    brand: string
    menuTitle: string
    menuTagline: string
    categories: string
    itemsLabel: string
    footerTag: string
    footerNote: string
    scrollToTop: string
  }
> = {
  az: {
    brand: 'Qara Ev',
    menuTitle: 'Menyu',
    menuTagline:
      'Kabablar, balıqlar, qəlyanaltı, isti yeməklər, salatlar, şirniyyat və içkilər',
    categories: 'Kateqorilər',
    itemsLabel: 'növ',
    footerTag: 'Restoran · Kafe · Şərab',
    footerNote:
      'Qiymətlər göstərici xarakter daşıyır; mövsümə uyğun dəyişə bilər. Ətraflı məlumat üçün heyətə müraciət edin.',
    scrollToTop: 'Yuxarı',
  },
  en: {
    brand: 'Qara Ev',
    menuTitle: 'Menu',
    menuTagline:
      'Kebabs, fish, starters, hot dishes, salads, desserts and drinks',
    categories: 'Categories',
    itemsLabel: 'items',
    footerTag: 'Restaurant · Cafe · Wine',
    footerNote:
      'Prices are indicative and may change with the season. Ask our team for details.',
    scrollToTop: 'Back to top',
  },
  ru: {
    brand: 'Qara Ev',
    menuTitle: 'Меню',
    menuTagline:
      'Кебабы, рыба, закуски, горячие блюда, салаты, десерты и напитки',
    categories: 'Категории',
    itemsLabel: 'поз.',
    footerTag: 'Ресторан · Кафе · Вино',
    footerNote:
      'Цены ориентировочные и могут меняться по сезону. Уточняйте у персонала.',
    scrollToTop: 'Наверх',
  },
}

const LANG_OPTIONS: { id: Lang; label: string }[] = [
  { id: 'az', label: 'Az' },
  { id: 'en', label: 'English' },
  { id: 'ru', label: 'Рус' },
]

/** Inline SVG flags — emoji regional flags often fail on Windows. */
function LangFlagIcon({ lang }: { lang: Lang }) {
  const cls =
    'h-3.5 w-[1.75rem] shrink-0 overflow-hidden rounded-[3px] border border-white/20 shadow-sm sm:h-4 sm:w-8'
  if (lang === 'ru') {
    return (
      <svg className={cls} viewBox="0 0 9 6" aria-hidden>
        <rect fill="#fff" width="9" height="2" />
        <rect fill="#0039a6" y="2" width="9" height="2" />
        <rect fill="#d52b1e" y="4" width="9" height="2" />
      </svg>
    )
  }
  if (lang === 'az') {
    return (
      <svg className={cls} viewBox="0 0 12 8" aria-hidden>
        <rect fill="#0098c3" width="12" height="2.667" />
        <rect fill="#e4002b" y="2.667" width="12" height="2.666" />
        <rect fill="#00af66" y="5.333" width="12" height="2.667" />
        <circle cx="5.1" cy="4" r="1.2" fill="#fff" />
        <circle cx="5.85" cy="4" r="1" fill="#e4002b" />
        <polygon
          fill="#fff"
          points="7.15,4 7.32,4.45 7.82,4.45 7.42,4.75 7.58,5.25 7.15,5 6.72,5.25 6.88,4.75 6.48,4.45 6.98,4.45"
        />
      </svg>
    )
  }
  return (
    <svg className={cls} viewBox="0 0 60 30" aria-hidden>
      <path fill="#012169" d="M0 0h60v30H0z" />
      <path stroke="#fff" strokeWidth="6" d="M0 0l60 30M60 0L0 30" />
      <path stroke="#C8102E" strokeWidth="4" d="M0 0l60 30M60 0L0 30" />
      <path stroke="#fff" strokeWidth="10" d="M30 0v30M0 15h60" />
      <path stroke="#C8102E" strokeWidth="6" d="M30 0v30M0 15h60" />
    </svg>
  )
}

const categoryIconStroke = '#c9a227'

function CategoryIcon({
  categoryId,
  size = 'sm',
}: {
  categoryId: string
  size?: 'sm' | 'lg'
}) {
  const sizeCls =
    size === 'sm'
      ? 'h-3.5 w-3.5 sm:h-4 sm:w-4'
      : 'h-8 w-8 sm:h-9 sm:w-9'
  const sw = size === 'lg' ? 1.35 : 1.5

  const body = (() => {
    switch (categoryId) {
      case 'seher':
        return (
          <>
            <circle cx="12" cy="12" r="3.5" />
            <path d="M12 1.5v2M12 20.5v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1.5 12h2M20.5 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
          </>
        )
      case 'esas':
        return (
          <>
            <path d="M4 18h16" />
            <path d="M5 18Q12 7 19 18" />
            <path d="M12 7v2" />
          </>
        )
      case 'kabablar':
        return (
          <>
            <path d="M3 21L21 3" />
            <circle cx="7.5" cy="16.5" r="2" />
            <circle cx="12" cy="12" r="2" />
            <circle cx="16.5" cy="7.5" r="2" />
          </>
        )
      case 'baliglar':
        return (
          <>
            <path d="M2 12L6 7L6 10L14 8C18 5 22 9 22 12C22 15 18 19 14 16L6 14L6 17L2 12z" />
            <circle cx="17.5" cy="12" r="1" fill={categoryIconStroke} stroke="none" />
            <path d="M14.5 10.5c1-.4 2.2-.3 3 .4" />
          </>
        )
      case 'qelyanalti':
        return (
          <>
            <rect x="2" y="15" width="20" height="7" rx="1.5" />
            <circle cx="8" cy="9.5" r="2" />
            <circle cx="12" cy="7" r="2" />
            <circle cx="16" cy="9.5" r="2" />
            <path d="M8 11.5v3.5M12 9v5.5M16 11.5v3.5" />
          </>
        )
      case 'isti_yemekler':
        return (
          <>
            <path d="M4 19h16" />
            <path d="M6 19c0-5 2.5-8 6-8s6 3 6 8" />
            <path d="M9 6v2M12 4v2M15 6v2" />
          </>
        )
      case 'salatlar':
        return (
          <>
            <path d="M4 14h16" />
            <path d="M5 14c1-5 3-8 7-8s6 3 7 8" />
            <path d="M8 9c0-2 1.5-3.5 3-4M12 7c0-2.5 2-4 4-4M16 9c0-2-1.5-3.5-3-4" />
            <path d="M9 11l1.5 2M12 10l1 2.5M15 11l-1.5 2" />
          </>
        )
      case 'sirniyyat':
        return (
          <>
            <path d="M4 18h16v-3H4v3z" />
            <path d="M4 15h16l-2-6H6l-2 6z" />
            <path d="M8 9V6M12 8V5M16 9V6" />
            <path d="M6 12h12" />
          </>
        )
      case 'ickiler':
        return (
          <>
            <path d="M8 2h8l-1 8H9L8 2z" />
            <path d="M12 10v10" />
            <path d="M9 20h6" />
          </>
        )
      default:
        return <path d="M4 6h16M4 12h16M4 18h16" />
    }
  })()

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke={categoryIconStroke}
      strokeWidth={sw}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`shrink-0 ${sizeCls}`}
      aria-hidden
    >
      {body}
    </svg>
  )
}

function pick<T extends Localized>(obj: T, lang: Lang): string {
  return obj[lang]
}

export default function App() {
  const [lang, setLang] = useState<Lang>('az')
  const [showScrollTop, setShowScrollTop] = useState(false)

  useEffect(() => {
    document.documentElement.lang =
      lang === 'az' ? 'az' : lang === 'en' ? 'en' : 'ru'
  }, [lang])

  useEffect(() => {
    const onScroll = () => {
      setShowScrollTop(window.scrollY > 360)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const copy = ui[lang]

  return (
    <div className="relative overflow-x-hidden bg-[#070708] text-[#e8e4dc]">
      <div
        className="pointer-events-none fixed inset-0 -z-10 bg-[radial-gradient(ellipse_120%_80%_at_50%_-20%,rgba(212,175,55,0.18),transparent_55%),radial-gradient(ellipse_80%_50%_at_100%_50%,rgba(139,90,43,0.12),transparent_50%),radial-gradient(ellipse_60%_40%_at_0%_80%,rgba(212,175,55,0.08),transparent_45%)]"
        aria-hidden
      />
      <div
        className="pointer-events-none fixed inset-0 -z-10 opacity-[0.035]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23d4af37' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
        aria-hidden
      />

      <main id="menu" className="relative px-5 pb-16 pt-10 sm:px-8 sm:pb-24 sm:pt-14">
        <div className="mx-auto max-w-6xl">
          <div className="mb-10 border-b border-white/[0.08] pb-10 text-center sm:mb-12 sm:pb-12">
            <p className="font-display text-sm tracking-[0.35em] text-[#a89878]">
              {copy.brand}
            </p>
            <h1 className="font-display mt-3 text-3xl text-[#faf6ee] sm:text-4xl">
              {copy.menuTitle}
            </h1>
            <p className="mx-auto mt-3 max-w-lg text-sm text-[#9a9284]">
              {copy.menuTagline}
            </p>

            <div
              className="mx-auto mt-8 flex max-w-md flex-wrap items-center justify-center gap-2"
              role="group"
              aria-label="Language"
            >
              {LANG_OPTIONS.map(({ id, label }) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setLang(id)}
                  className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-medium tracking-wide transition sm:text-sm ${
                    lang === id
                      ? 'border-[#c9a227]/50 bg-[#c9a227]/15 text-[#f5e6c8] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.08)]'
                      : 'border-white/[0.12] bg-white/[0.03] text-[#9a9284] hover:border-[#c9a227]/25 hover:bg-white/[0.05] hover:text-[#e8e4dc]'
                  }`}
                >
                  <LangFlagIcon lang={id} />
                  <span>{label}</span>
                </button>
              ))}
            </div>

            <div className="mx-auto mt-8 max-w-3xl">
              <p className="mb-3 text-center text-[10px] uppercase tracking-[0.35em] text-[#6b6458]">
                {copy.categories}
              </p>
              <nav
                className="flex flex-wrap justify-center gap-2"
                aria-label={copy.categories}
              >
                {menu.map((cat) => (
                  <a
                    key={cat.id}
                    href={`#${cat.id}`}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.1] bg-white/[0.04] px-3 py-1.5 text-xs text-[#c9b896] transition hover:border-[#c9a227]/30 hover:bg-white/[0.07] hover:text-[#f0e8d8] sm:gap-2 sm:px-4 sm:text-sm"
                  >
                    <CategoryIcon categoryId={cat.id} size="sm" />
                    {pick(cat.title, lang)}
                  </a>
                ))}
              </nav>
            </div>
          </div>

          <div className="space-y-16 sm:space-y-24">
            {menu.map((category) => (
              <section
                key={category.id}
                id={category.id}
                className="scroll-mt-28"
                aria-labelledby={`heading-${category.id}`}
              >
                <div className="mb-10 flex flex-col gap-2 border-b border-white/[0.08] pb-6 sm:flex-row sm:items-end sm:justify-between">
                  <div>
                    <h3
                      id={`heading-${category.id}`}
                      className="font-display flex flex-wrap items-center gap-3 text-3xl text-[#f5e6c8] sm:text-4xl"
                    >
                      <span
                        className="inline-flex rounded-xl border border-[#c9a227]/25 bg-[#c9a227]/[0.08] p-1.5 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)] sm:p-2"
                        aria-hidden
                      >
                        <CategoryIcon categoryId={category.id} size="lg" />
                      </span>
                      <span>{pick(category.title, lang)}</span>
                    </h3>
                    <p className="mt-1 text-sm text-[#8a8274]">
                      {pick(category.subtitle, lang)}
                    </p>
                  </div>
                  <span className="text-[10px] uppercase tracking-[0.35em] text-[#6b6458]">
                    {category.items.length} {copy.itemsLabel}
                  </span>
                </div>

                <div className="grid gap-4 sm:grid-cols-2 lg:gap-5">
                  {category.items.map((item, index) => (
                    <div
                      key={`${category.id}-${index}`}
                      className="group relative overflow-hidden rounded-xl border border-white/[0.07] bg-white/[0.03] p-4 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)] backdrop-blur-sm transition duration-300 hover:border-[#c9a227]/20 hover:bg-white/[0.05] sm:p-5"
                    >
                      <div className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-[#c9a227]/[0.07] blur-2xl transition group-hover:bg-[#c9a227]/[0.12]" />
                      <div className="relative flex gap-4 sm:gap-5">
                        <div className="relative h-[5.5rem] w-[5.5rem] shrink-0 overflow-hidden rounded-xl border border-white/[0.12] bg-[#101012] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.04)] sm:h-28 sm:w-28">
                          <img
                            src={item.image}
                            alt={pick(item.name, lang)}
                            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                            loading="lazy"
                            decoding="async"
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-start justify-between gap-3">
                            <h4 className="font-display text-lg leading-snug text-[#f0e8d8] transition group-hover:text-[#faf6ee] sm:text-xl">
                              {pick(item.name, lang)}
                            </h4>
                            <span className="shrink-0 font-display text-base tabular-nums text-[#d4af37] sm:text-lg">
                              {item.price}
                            </span>
                          </div>
                          <p className="mt-2 text-sm leading-relaxed text-[#928a7c]">
                            {pick(item.description, lang)}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      </main>

      <footer className="border-t border-white/[0.06] px-5 py-10 sm:px-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 text-center text-sm text-[#6b6458] sm:flex-row sm:text-left">
          <div>
            <p className="font-display text-lg tracking-[0.2em] text-[#a89878]">
              QARA EV
            </p>
            <p className="mt-1 text-xs uppercase tracking-[0.25em]">
              {copy.footerTag}
            </p>
          </div>
          <p className="max-w-md text-xs leading-relaxed">{copy.footerNote}</p>
        </div>
      </footer>

      <button
        type="button"
        onClick={() =>
          window.scrollTo({ top: 0, behavior: 'smooth' })
        }
        className={`fixed bottom-6 right-5 z-50 flex h-12 w-12 items-center justify-center rounded-full border border-[#c9a227]/35 bg-[#0a0a0c]/90 text-[#d4af37] shadow-[0_8px_32px_rgba(0,0,0,0.45),inset_0_1px_0_0_rgba(255,255,255,0.06)] backdrop-blur-md transition-all duration-300 hover:border-[#c9a227]/55 hover:bg-[#c9a227]/12 hover:text-[#f5e6c8] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c9a227]/50 sm:bottom-8 sm:right-8 sm:h-14 sm:w-14 ${
          showScrollTop
            ? 'pointer-events-auto translate-y-0 opacity-100'
            : 'pointer-events-none translate-y-3 opacity-0'
        }`}
        aria-hidden={!showScrollTop}
        tabIndex={showScrollTop ? 0 : -1}
        title={copy.scrollToTop}
        aria-label={copy.scrollToTop}
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-6 w-6 sm:h-7 sm:w-7"
          aria-hidden
        >
          <path d="M12 19V5M5 12l7-7 7 7" />
        </svg>
      </button>
    </div>
  )
}
