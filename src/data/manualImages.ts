import { asset } from '../utils/asset';

export type ManualImage = { src: string; caption?: string | null };
export type ManualSection = { id: string; title: string; images: ManualImage[] };

export const manualSections: ManualSection[] = [
  {
    "id": "1",
    "title": "Пункт 1 – Об отличительных знаках",
    "images": [
      {
        "src": asset("/manual-images/sections/section-1-01.jpeg"),
        "caption": null
      },
      {
        "src": asset("/manual-images/sections/section-1-02.jpeg"),
        "caption": "Рис. 1"
      }
    ]
  },
  {
    "id": "2",
    "title": "Пункт 2 – О специальностях",
    "images": []
  },
  {
    "id": "3",
    "title": "Пункт 3 – Об экипировке",
    "images": [
      {
        "src": asset("/manual-images/sections/section-3-01.jpeg"),
        "caption": "Рис. 2"
      },
      {
        "src": asset("/manual-images/sections/section-3-02.jpeg"),
        "caption": "Рис. 3"
      },
      {
        "src": asset("/manual-images/sections/section-3-03.jpeg"),
        "caption": "Рис. 4"
      }
    ]
  },
  {
    "id": "4",
    "title": "Пункт 4 – О медицине и снаряжении",
    "images": [
      {
        "src": asset("/manual-images/sections/section-4-01.jpeg"),
        "caption": null
      },
      {
        "src": asset("/manual-images/sections/section-4-02.jpeg"),
        "caption": null
      },
      {
        "src": asset("/manual-images/sections/section-4-03.jpeg"),
        "caption": null
      },
      {
        "src": asset("/manual-images/sections/section-4-04.jpeg"),
        "caption": null
      },
      {
        "src": asset("/manual-images/sections/section-4-05.jpeg"),
        "caption": null
      },
      {
        "src": asset("/manual-images/sections/section-4-06.jpeg"),
        "caption": null
      },
      {
        "src": asset("/manual-images/sections/section-4-07.jpeg"),
        "caption": null
      },
      {
        "src": asset("/manual-images/sections/section-4-08.jpeg"),
        "caption": null
      },
      {
        "src": asset("/manual-images/sections/section-4-09.jpeg"),
        "caption": null
      },
      {
        "src": asset("/manual-images/sections/section-4-10.jpeg"),
        "caption": null
      },
      {
        "src": asset("/manual-images/sections/section-4-11.jpeg"),
        "caption": null
      }
    ]
  },
  {
    "id": "5",
    "title": "Пункт 5 – О вооружении",
    "images": [
      {
        "src": asset("/manual-images/sections/section-5-01.jpeg"),
        "caption": null
      },
      {
        "src": asset("/manual-images/sections/section-5-02.jpeg"),
        "caption": null
      },
      {
        "src": asset("/manual-images/sections/section-5-03.jpeg"),
        "caption": null
      },
      {
        "src": asset("/manual-images/sections/section-5-04.jpeg"),
        "caption": null
      },
      {
        "src": asset("/manual-images/sections/section-5-05.jpeg"),
        "caption": null
      },
      {
        "src": asset("/manual-images/sections/section-5-06.jpeg"),
        "caption": null
      },
      {
        "src": asset("/manual-images/sections/section-5-07.jpeg"),
        "caption": null
      },
      {
        "src": asset("/manual-images/sections/section-5-08.jpeg"),
        "caption": null
      },
      {
        "src": asset("/manual-images/sections/section-5-09.jpeg"),
        "caption": null
      },
      {
        "src": asset("/manual-images/sections/section-5-10.jpeg"),
        "caption": null
      },
      {
        "src": asset("/manual-images/sections/section-5-11.jpeg"),
        "caption": null
      },
      {
        "src": asset("/manual-images/sections/section-5-12.jpeg"),
        "caption": null
      },
      {
        "src": asset("/manual-images/sections/section-5-13.png"),
        "caption": null
      },
      {
        "src": asset("/manual-images/sections/section-5-14.png"),
        "caption": null
      },
      {
        "src": asset("/manual-images/sections/section-5-15.jpeg"),
        "caption": null
      },
      {
        "src": asset("/manual-images/sections/section-5-16.jpeg"),
        "caption": null
      },
      {
        "src": asset("/manual-images/sections/section-5-17.png"),
        "caption": null
      },
      {
        "src": asset("/manual-images/sections/section-5-18.png"),
        "caption": null
      },
      {
        "src": asset("/manual-images/sections/section-5-19.jpeg"),
        "caption": null
      },
      {
        "src": asset("/manual-images/sections/section-5-20.jpeg"),
        "caption": null
      },
      {
        "src": asset("/manual-images/sections/section-5-21.png"),
        "caption": null
      },
      {
        "src": asset("/manual-images/sections/section-5-22.jpeg"),
        "caption": null
      },
      {
        "src": asset("/manual-images/sections/section-5-23.jpeg"),
        "caption": null
      },
      {
        "src": asset("/manual-images/sections/section-5-24.jpeg"),
        "caption": null
      },
      {
        "src": asset("/manual-images/sections/section-5-25.jpeg"),
        "caption": null
      },
      {
        "src": asset("/manual-images/sections/section-5-26.jpeg"),
        "caption": null
      },
      {
        "src": asset("/manual-images/sections/section-5-27.jpeg"),
        "caption": null
      },
      {
        "src": asset("/manual-images/sections/section-5-28.jpeg"),
        "caption": null
      },
      {
        "src": asset("/manual-images/sections/section-5-29.jpeg"),
        "caption": null
      },
      {
        "src": asset("/manual-images/sections/section-5-30.jpeg"),
        "caption": null
      },
      {
        "src": asset("/manual-images/sections/section-5-31.jpeg"),
        "caption": null
      },
      {
        "src": asset("/manual-images/sections/section-5-32.jpeg"),
        "caption": null
      },
      {
        "src": asset("/manual-images/sections/section-5-33.jpeg"),
        "caption": null
      },
      {
        "src": asset("/manual-images/sections/section-5-34.jpeg"),
        "caption": null
      },
      {
        "src": asset("/manual-images/sections/section-5-35.png"),
        "caption": null
      },
      {
        "src": asset("/manual-images/sections/section-5-36.jpeg"),
        "caption": null
      },
      {
        "src": asset("/manual-images/sections/section-5-37.jpeg"),
        "caption": null
      },
      {
        "src": asset("/manual-images/sections/section-5-38.jpeg"),
        "caption": null
      },
      {
        "src": asset("/manual-images/sections/section-5-39.jpeg"),
        "caption": null
      }
    ]
  }
];
