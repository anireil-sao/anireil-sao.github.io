export interface CreditEntry {
  id: string
  name: string
  role: string
  note: string
  kind: 'founder' | 'tester' | 'future'
}

export interface MapCredit {
  name: string
  author: string
  description: string
  url: string
}

export interface ResourceCredit {
  id: string
  name: string
  category: string
  note: string
  href: string
}

export interface ResourceGroup {
  id: string
  title: string
  subtitle: string
  entries: ResourceCredit[]
}

export interface AssetCreditSlot {
  id: string
  name: string
  role: string
  note: string
}

export const credits: CreditEntry[] = [
  {
    id: 'founder', name: 'Anireil', role: 'Создатель и основатель', note: 'Mitsuki_Sempai · идея, разработка и направление проекта.', kind: 'founder',
  },
  {
    id: 'tester-slot-1', name: 'Имя будет добавлено', role: 'Первый тестер', note: 'Место для тех, кто проверял игровые механики и делился наблюдениями.', kind: 'tester',
  },
  {
    id: 'tester-slot-2', name: 'Имя будет добавлено', role: 'Помощь с идеями', note: 'Место для участников, которые помогали советами и обратной связью.', kind: 'tester',
  },
  {
    id: 'future-builder', name: 'Твоё имя может быть здесь', role: 'Строитель или хранитель Этажа 1', note: 'Айнкрад создаётся не одним человеком. Впереди ещё много работы и открытых ролей.', kind: 'future',
  },
]

export const aincradMap: MapCredit = {
  name: 'SAO Map - Floor 1',
  author: 'Alyaaa',
  description: 'Карта первого этажа Айнкрада, на которой живёт сервер AnireilSAO.',
  url: 'https://www.curseforge.com/minecraft/worlds/sao-map-floor-1',
}

export const resourceGroups: ResourceGroup[] = [
  {
    id: 'mods',
    title: 'Моды и загрузчик',
    subtitle: 'Мод-платформа и проверенные дополнения, которые помогают миру работать плавно и выглядеть именно так, как задумано.',
    entries: [
      {
        id: 'fabric', name: 'Fabric Loader & Fabric API', category: 'Загрузчик и API',
        note: 'Основа клиентской модификации AnireilSAO и совместимых модов.',
        href: 'https://fabricmc.net/',
      },
      {
        id: 'sodium', name: 'Sodium', category: 'Оптимизация графики',
        note: 'Более эффективный рендеринг Minecraft.',
        href: 'https://modrinth.com/mod/sodium',
      },
      {
        id: 'iris', name: 'Iris Shaders', category: 'Шейдеры',
        note: 'Поддержка шейдеров в Fabric-сборках.',
        href: 'https://modrinth.com/mod/iris',
      },
      {
        id: 'lithium', name: 'Lithium', category: 'Оптимизация логики',
        note: 'Оптимизация игровых вычислений и тиков.',
        href: 'https://modrinth.com/mod/lithium',
      },
      {
        id: 'ferrite-core', name: 'FerriteCore', category: 'Оптимизация памяти',
        note: 'Помогает сократить использование оперативной памяти.',
        href: 'https://modrinth.com/mod/ferrite-core',
      },
      {
        id: 'immediatelyfast', name: 'ImmediatelyFast', category: 'Интерфейс и рендер',
        note: 'Ускоряет обработку интерфейса и отдельных элементов рендера.',
        href: 'https://modrinth.com/mod/immediatelyfast',
      },
      {
        id: 'entityculling', name: 'Entity Culling', category: 'Оптимизация рендера',
        note: 'Не отображает объекты, которые не видны игроку.',
        href: 'https://modrinth.com/mod/entityculling',
      },
      {
        id: 'modmenu', name: 'Mod Menu', category: 'Игровой интерфейс',
        note: 'Удобное меню установленных модификаций.',
        href: 'https://modrinth.com/mod/modmenu',
      },
    ],
  },
  {
    id: 'web-tech',
    title: 'Технологии лаунчера и сайта',
    subtitle: 'Открытые инструменты, на которых строятся приложение, сайт и интерфейсы проекта.',
    entries: [
      {
        id: 'tauri', name: 'Tauri', category: 'Технология лаунчера',
        note: 'Лёгкая основа настольного приложения AnireilSAO.',
        href: 'https://v2.tauri.app/',
      },
      {
        id: 'skinview3d', name: 'skinview3d', category: '3D-просмотр скинов',
        note: 'Интерактивное отображение Minecraft-персонажа в браузере.',
        href: 'https://github.com/bs-community/skinview3d',
      },
      {
        id: 'react', name: 'React', category: 'Интерфейс сайта',
        note: 'Библиотека для создания пользовательского интерфейса.',
        href: 'https://react.dev/',
      },
      {
        id: 'vite', name: 'Vite', category: 'Сборка и разработка',
        note: 'Инструменты разработки и production-сборки сайта.',
        href: 'https://vite.dev/',
      },
      {
        id: 'tailwind', name: 'Tailwind CSS', category: 'Стилизация интерфейса',
        note: 'Утилитарная система для адаптивной вёрстки.',
        href: 'https://tailwindcss.com/',
      },
      {
        id: 'framer-motion', name: 'Framer Motion', category: 'Анимации интерфейса',
        note: 'Плавные переходы и анимации компонентов.',
        href: 'https://www.framer.com/motion/',
      },
      {
        id: 'lucide', name: 'Lucide Icons', category: 'Иконки интерфейса',
        note: 'Набор лаконичных иконок с открытым исходным кодом.',
        href: 'https://lucide.dev/',
      },
    ],
  },
]

export const assetCredits: AssetCreditSlot[] = [
  {
    id: 'resource-packs-models',
    name: 'Ресурспаки и 3D-модели',
    role: 'Секция для будущих ассетов',
    note: 'Здесь будут указаны авторы ресурспаков, 3D-моделей оружия и других игровых ресурсов, которые появятся в AnireilSAO.',
  },
]
