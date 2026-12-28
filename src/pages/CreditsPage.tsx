import { ArrowUpRight, Boxes, ExternalLink, Heart, Map, Package, Sparkles, Users } from 'lucide-react'
import { Reveal } from '../components/Reveal'
import { SkinAvatar } from '../components/SkinAvatar'
import { useManifest } from '../hooks/useManifest'
import {
  aincradMap,
  assetCredits,
  credits,
  fallbackApprovedMods,
  resourceGroups,
  type ApprovedModCredit,
} from '../data/credits'

const peopleGroups = [
  { kind: 'tester', title: 'Друзья и первые тестеры', subtitle: 'Тем, кто помогал проверять, предлагал идеи и смотрел на проект со стороны.' },
  { kind: 'future', title: 'Строители и хранители Этажа 1', subtitle: 'Свободное место для тех, кто однажды оставит здесь часть своей работы.' },
] as const

export function CreditsPage() {
  const founder = credits.find((item) => item.kind === 'founder')!
  const { manifest, loading: manifestLoading, error: manifestError } = useManifest()

  const manifestMods = (manifest?.optional_mods ?? []).filter(
    (mod) => typeof mod.id === 'string' && mod.id.trim().length > 0 && mod.name.trim().length > 0,
  )
  const useFallbackMods = manifestLoading || manifestError || !manifest || manifestMods.length === 0

  const approvedMods: ApprovedModCredit[] = useFallbackMods
    ? fallbackApprovedMods
    : manifestMods.map((mod) => ({
        id: mod.id!,
        name: mod.name,
        description: mod.description?.trim() || 'Описание пока не добавлено в manifest.json.',
        category: mod.category?.trim() || 'Одобренный мод',
      }))

  return (
    <div className="page-width inner-page credits-page">
      <Reveal>
        <div className="page-intro">
          <span className="section-overline"><Heart size={14} /> ЛЮДИ ЗА ПРОЕКТОМ</span>
          <h1>Благодарности</h1>
          <p>Тем, кто помогает строить Айнкрад — своим временем, знаниями, идеями и доверием.</p>
        </div>
      </Reveal>

      <Reveal>
        <section className="glass-panel founder-card">
          <div className="founder-emblem"><Sparkles size={30} /></div>
          <div className="founder-details">
            <span className="section-overline">СОЗДАТЕЛЬ И ОСНОВАТЕЛЬ</span>
            <h2>{founder.name}</h2>
            <p className="founder-handle">{founder.note.split('·')[0].trim()}</p>
            <p>{founder.note.split('·').slice(1).join('·').trim()}</p>
          </div>
          <SkinAvatar username="Mitsuki_Sempai" className="founder-avatar" />
        </section>
      </Reveal>

      {peopleGroups.map((group) => {
        const entries = credits.filter((item) => item.kind === group.kind)
        return (
          <section className="content-section credits-group" key={group.kind}>
            <Reveal>
              <div className="section-heading section-heading-row">
                <div>
                  <span className="section-overline">СООБЩЕСТВО</span>
                  <h2>{group.title}</h2>
                  <p>{group.subtitle}</p>
                </div>
                <Users size={21} />
              </div>
            </Reveal>
            <div className="credits-grid items-stretch">
              {entries.map((item, index) => (
                <Reveal key={item.id} delay={index * 0.035} className="h-full">
                  <article className={`glass-panel credit-card h-full flex flex-col ${item.kind === 'future' ? 'future-credit' : ''}`}>
                    <span className="credit-small-mark">{item.kind === 'future' ? '+' : '◇'}</span>
                    <h3>{item.name}</h3>
                    <strong>{item.role}</strong>
                    <p>{item.note}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </section>
        )
      })}

      <section className="content-section credits-group">
        <Reveal>
          <div className="section-heading section-heading-row">
            <div>
              <span className="section-overline">МИР, В КОТОРОМ МЫ ИГРАЕМ</span>
              <h2>Карта Айнкрада</h2>
              <p>Отдельная благодарность автору карты, которая стала местом действия AnireilSAO.</p>
            </div>
            <Map size={21} />
          </div>
        </Reveal>
        <div className="credits-grid items-stretch">
          <Reveal className="h-full">
            <article className="glass-panel credit-card map-credit-card h-full flex flex-col">
              <span className="credit-small-mark"><Map size={20} /></span>
              <h3>{aincradMap.name}</h3>
              <strong>Автор карты: {aincradMap.author}</strong>
              <p>{aincradMap.description}</p>
              <div className="map-credit-actions mt-auto pt-4">
                <a className="button button-primary" href={aincradMap.url} target="_blank" rel="noreferrer">
                  Открыть источник <ExternalLink size={15} />
                </a>
              </div>
            </article>
          </Reveal>
        </div>
      </section>

      <section className="content-section credits-group">
        <Reveal>
          <div className="section-heading section-heading-row">
            <div>
              <span className="section-overline">ОТКРЫТАЯ ЭКОСИСТЕМА</span>
              <h2>Ресурсы, моды и технологии</h2>
              <p>Мы благодарны авторам инструментов и дополнений, которые помогают создавать и поддерживать проект.</p>
            </div>
            <Boxes size={21} />
          </div>
        </Reveal>

        <section className="credits-resource-group" aria-labelledby="approved-mods-title">
          <Reveal>
            <div className="section-heading section-heading-row">
              <div>
                <span className="section-overline">
                  {useFallbackMods ? 'РЕЗЕРВНЫЙ СПИСОК' : 'ИЗ MANIFEST.JSON'}
                </span>
                <h2 id="approved-mods-title">Одобренные моды (Modrinth)</h2>
                <p>Список дополнительных модов синхронизируется с manifest.json проекта.</p>
              </div>
              <ExternalLink size={18} />
            </div>
          </Reveal>
          <div className="credits-grid tech-grid items-stretch">
            {approvedMods.map((mod, index) => (
              <Reveal key={mod.id} delay={index * 0.025} className="h-full">
                <article className="glass-panel credit-card h-full flex flex-col">
                  <span className="credit-small-mark">✧</span>
                  <h3>{mod.name}</h3>
                  <strong>{mod.category}</strong>
                  <p>{mod.description}</p>
                  <div className="resource-credit-actions mt-auto pt-4">
                    <a
                      className="button button-soft"
                      href={`https://modrinth.com/mod/${mod.id}`}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`Открыть мод ${mod.name} на Modrinth`}
                    >
                      Страница Modrinth <ArrowUpRight size={14} />
                    </a>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        {resourceGroups.map((group) => (
          <section className="credits-resource-group" key={group.id}>
            <Reveal>
              <div className="section-heading section-heading-row">
                <div>
                  <span className="section-overline">ОТКРЫТЫЕ ИНСТРУМЕНТЫ</span>
                  <h2>{group.title}</h2>
                  <p>{group.subtitle}</p>
                </div>
                <ExternalLink size={18} />
              </div>
            </Reveal>
            <div className="credits-grid tech-grid items-stretch">
              {group.entries.map((item, index) => (
                <Reveal key={item.id} delay={index * 0.025} className="h-full">
                  <article className="glass-panel credit-card h-full flex flex-col">
                    <span className="credit-small-mark">✧</span>
                    <h3>{item.name}</h3>
                    <strong>{item.category}</strong>
                    <p>{item.note}</p>
                    <div className="resource-credit-actions mt-auto pt-4">
                      <a className="button button-soft" href={item.href} target="_blank" rel="noreferrer" aria-label={`Открыть официальную страницу: ${item.name}`}>
                        Открыть страницу <ArrowUpRight size={14} />
                      </a>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </section>
        ))}
      </section>

      <section className="content-section credits-group">
        <Reveal>
          <div className="section-heading section-heading-row">
            <div>
              <span className="section-overline">СОЗДАЁТСЯ ДЛЯ АЙНКРАДА</span>
              <h2>Ресурспаки и 3D-модели</h2>
              <p>Место для авторов визуальных ресурсов и игровых ассетов, которые появятся в следующих обновлениях.</p>
            </div>
            <Package size={21} />
          </div>
        </Reveal>
        <div className="credits-grid items-stretch">
          {assetCredits.map((item) => (
            <Reveal key={item.id} className="h-full">
              <article className="glass-panel credit-card future-credit h-full flex flex-col">
                <span className="credit-small-mark"><Package size={20} /></span>
                <h3>{item.name}</h3>
                <strong>{item.role}</strong>
                <p>{item.note}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <Reveal>
        <div className="credits-thanks">
          <Heart size={18} />
          <p>Айнкрад — не только место на карте. Это люди, которые вкладывают в него частичку себя.</p>
        </div>
      </Reveal>
    </div>
  )
}
