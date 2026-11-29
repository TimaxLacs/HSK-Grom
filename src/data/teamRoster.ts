import { asset } from '../utils/asset';

export type TeamMember = {
  name: string;
  callsign: string;
  image: string;
};

/** Страница «Команда»: подзаголовок = specialty, на карточке опционально duty (должность) */
export type TeamSlot = {
  member: TeamMember;
  specialty: string;
  duty?: string;
};

export const commander: TeamMember = {
  name: 'Максим Горм',
  callsign: 'Лихо',
  image: asset('/avatars/likho.png'),
};

export const technician: TeamMember = {
  name: 'Серёжа Сергеев',
  callsign: 'Князь',
  image: asset('/avatars/knyaz.png'),
};

export const radar: TeamMember = {
  name: 'Владимир Степанов',
  callsign: 'Радар',
  image: asset('/avatars/radar.png'),
};

export const deputySquad1 = radar;

export const deputySquad2: TeamMember = {
  name: 'Тимур Шакиров',
  callsign: 'Горизонт',
  image: asset('/avatars/gorizont3.png'),
};

export const shershen: TeamMember = {
  name: 'Ярослав Цветков',
  callsign: 'Шершень',
  image: asset('/avatars/shershen2.png'),
};

export const narkoz: TeamMember = {
  name: 'Максим Полик',
  callsign: 'Наркоз',
  image: asset('/avatars/polsha3.png'),
};

export const polsha = narkoz;

export const valka: TeamMember = {
  name: 'Екатерина Федорова',
  callsign: 'Валка',
  image: asset('/avatars/valka2.png'),
};

export const goblin: TeamMember = {
  name: 'Даниил Баботин',
  callsign: 'Гоблин',
  image: asset('/avatars/goblin.png'),
};

export const muravey: TeamMember = {
  name: 'Денис Боровков',
  callsign: 'Муравей',
  image: asset('/avatars/muravey.png'),
};

export const demon: TeamMember = {
  name: 'Дмитрий Бойцов',
  callsign: 'Демон',
  image: asset('/avatars/demon.png'),
};

export const matros: TeamMember = {
  name: 'Юрий Игнатев',
  callsign: 'Матрос',
  image: asset('/avatars/matros.png'),
};

export const squad1Sergeant = matros;

export const molchun: TeamMember = {
  name: 'Алексей Петухов',
  callsign: 'Молчун',
  image: asset('/avatars/molchun2.png'),
};

export const radioman = molchun;

export const skinuha: TeamMember = {
  name: 'Виктория Сергеева',
  callsign: 'Скинуха',
  image: asset('/avatars/skinuha.png'),
};

export const ryzhiy: TeamMember = {
  name: 'Степан Ласточкин',
  callsign: 'Рыжий',
  image: asset('/avatars/ryzhiy.png'),
};

export const squad2Sergeant = ryzhiy;

export const ovod: TeamMember = {
  name: 'Максим Василенко',
  callsign: 'Овод',
  image: asset('/avatars/injir.png'),
};

export const ket: TeamMember = {
  name: 'Екатерина Крамскова',
  callsign: 'Кэт',
  image: asset('/avatars/ket.png'),
};

export const veles: TeamMember = {
  name: 'Влад Назаров',
  callsign: 'Велес',
  image: asset('/avatars/veles.jpg'),
};

/** Главная: командир, звенья (замы + старшины), техник */
export const homeSquads: {
  title: string;
  rows: { duty: string; member: TeamMember; specialty: string }[];
}[] = [
  {
    title: '1 звено',
    rows: [
      { duty: 'Заместитель командира', member: radar, specialty: 'Связист' },
      { duty: 'Старшина', member: squad1Sergeant, specialty: 'Штурмовик' },
    ],
  },
  {
    title: '2 звено',
    rows: [
      { duty: 'Заместитель командира', member: deputySquad2, specialty: 'Сапёр' },
      { duty: 'Старшина', member: squad2Sergeant, specialty: 'Марксман' },
    ],
  },
];

export const commanderSpecialtyHome = 'Штурмовик';

const recruitGekkon: TeamMember = {
  name: 'Юра Гейко',
  callsign: 'Геккон',
  image: asset('/avatars/gekkon.png'),
};
const recruitNota: TeamMember = {
  name: 'Иван Ковалда',
  callsign: 'Нота',
  image: asset('/avatars/nota.jpg'),
};
const recruitShchuka: TeamMember = {
  name: 'Олег Щукин',
  callsign: 'Щука',
  image: '',
};
const recruitDzhin: TeamMember = {
  name: 'Сергей Мицкевич',
  callsign: 'Джин',
  image: '',
};
const recruitFoma: TeamMember = {
  name: 'Иван Казьмиров',
  callsign: 'Фома',
  image: '',
};

/** Штаб: командир, военкор, техник */
export const teamStaffSlots: TeamSlot[] = [
  { member: commander, specialty: "Штурмовик", duty: "Командир" },
  { member: valka, specialty: "Штурмовик", duty: "Военкор" },
  { member: technician, specialty: "", duty: "Техник" },
];

export const teamSquad1Slots: TeamSlot[] = [
  { member: squad1Sergeant, specialty: "Штурмовик", duty: "Старшина" },
  { member: skinuha, specialty: "Штурмовик" },
  { member: recruitDzhin, specialty: "Штурмовик", duty: "Новобранец 1 звена" },
  { member: shershen, specialty: "Снайпер" },
  { member: goblin, specialty: "Пулемётчик" },
  { member: veles, specialty: "Гранатомётчик", duty: "Новобранец 1 звена" },
  { member: ovod, specialty: "Сапёр" },
  { member: radar, specialty: "Связист", duty: "Замком" },
  { member: narkoz, specialty: "Медик", duty: "Резерв 1 звена" },
];

export const teamSquad2Slots: TeamSlot[] = [
  { member: recruitFoma, specialty: "Штурмовик", duty: "Новобранец 2 звена" },
  { member: muravey, specialty: "Штурмовик", duty: "Резерв 2 звена" },
  { member: molchun, specialty: "Штурмовик", duty: "Резерв 2 звена" },
  { member: demon, specialty: "Гранатомётчик" },
  { member: ryzhiy, specialty: "Марксман", duty: "Старшина" },
  { member: recruitShchuka, specialty: "Марксман", duty: "Новобранец 2 звена" },
  { member: recruitNota, specialty: "Снайпер", duty: "Новобранец 2 звена" },
  { member: deputySquad2, specialty: "Сапёр", duty: "Замком" },
  { member: recruitGekkon, specialty: "Связист", duty: "Новобранец 2 звена" },
  { member: ket, specialty: "Медик", duty: "Резерв 2 звена" },
];

export const teamZvenoRowSpecialtyOrder: string[] = [
  'Штурмовик',
  'Пулемётчик',
  'Гранатомётчик',
  'Марксман',
  'Снайпер',
  'Сапёр',
  'Связист',
  'Медик',
];

