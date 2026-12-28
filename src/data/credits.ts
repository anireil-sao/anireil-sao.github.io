export interface CreditEntry {
  id: string
  name: string
  role: string
  note: string
  kind: 'founder' | 'tester' | 'future' | 'technology'
  href?: string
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
  { id: 'fabric', name: 'Fabric', role: 'Мод-платформа', note: 'Основа клиентской модификации AnireilSAO.', kind: 'technology', href: 'https://fabricmc.net/' },
  { id: 'sodium', name: 'Sodium', role: 'Оптимизация графики', note: 'Более эффективный рендеринг Minecraft.', kind: 'technology', href: 'https://modrinth.com/mod/sodium' },
  { id: 'iris', name: 'Iris', role: 'Шейдеры', note: 'Поддержка шейдеров в Fabric-сборках.', kind: 'technology', href: 'https://irisshaders.dev/' },
  { id: 'lithium', name: 'Lithium', role: 'Оптимизация', note: 'Оптимизация игровых вычислений.', kind: 'technology', href: 'https://modrinth.com/mod/lithium' },
  { id: 'tauri', name: 'Tauri', role: 'Технология лаунчера', note: 'Лёгкая основа настольного приложения.', kind: 'technology', href: 'https://tauri.app/' },
  { id: 'skinview3d', name: 'skinview3d', role: '3D-просмотр скинов', note: 'Интерактивное отображение Minecraft-персонажа в браузере.', kind: 'technology', href: 'https://github.com/bs-community/skinview3d' },
]
