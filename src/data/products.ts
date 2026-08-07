import type { Product } from "../types";

import icon1 from "../assets/images/2ce5b541ab91452b4e8213fca3280a88a317496c.jpg";
import icon2 from "../assets/images/93cb4e09db0eab48a6f2d11e9078fbb3d371082c.jpg";
import icon3 from "../assets/images/c25818a51e889515a6516c3d8f8657bce639a5ec.jpg";
import icon4 from "../assets/images/f59b71550aac165474911d5d44bf154381a23c80.jpg";

const detail = (width = 900): string => {
  return `https://picsum.photos/${width}/${width}`;
};

const products: Product[] = [
  {
    id: 1,
    title: "«Рождение Венеры»",
    artist: "Сандро Боттичелли",
    price: 1000000,
    oldPrice: 2000000,
    available: true,
    description:
      "Одна из самых узнаваемых картин эпохи Возрождения. Богиня любви Венера рождается из моря и на раковине приплывает к берегу — аллегория красоты и духовного очищения. Темпера, холст, 1485 год, галерея Уффици, Флоренция.",
    images: [icon2, detail(), detail()],
  },
  {
    id: 2,
    title: "«Тайная вечеря»",
    artist: "Леонардо да Винчи",
    price: 3000000,
    available: true,
    description:
      "Фреска изображает момент, когда Христос объявляет апостолам, что один из них предаст его. Работа знаменита новаторской передачей эмоций и точной перспективой. 1495–1498, монастырь Санта-Мария-делле-Грацие, Милан.",
    images: [icon4, detail(), detail()],
  },
  {
    id: 3,
    title: "«Сотворение Адама»",
    artist: "Микеланджело",
    price: 5000000,
    oldPrice: 6000000,
    available: true,
    description:
      "Центральная композиция плафона Сикстинской капеллы: Бог протягивает руку к Адаму, передавая ему искру жизни. Один из самых цитируемых образов в истории искусства. Фреска, 1508–1512, Ватикан.",
    images: [icon1, detail(), detail(), detail()],
  },
  {
    id: 4,
    title: "«Урок анатомии»",
    artist: "Рембрандт",
    price: 4200000,
    available: false,
    description:
      "Групповой портрет амстердамской гильдии хирургов во время публичного вскрытия. Рембрандт мастерски выстраивает свет и композицию вокруг фигуры доктора Тульпа. Холст, масло, 1632 год.",
    images: [icon3, detail()],
  },
];

export default products;
