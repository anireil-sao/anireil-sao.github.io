import { ArrowUpRight, Heart, Sparkles, Users } from 'lucide-react'
import { Reveal } from '../components/Reveal'
import { SkinAvatar } from '../components/SkinAvatar'
import { credits } from '../data/credits'

const groupTitles = [
  { kind: 'tester', title: 'Друзья и первые тестеры', subtitle: 'Тем, кто помогал проверять, предлагал идеи и смотрел на проект со стороны.' },
  { kind: 'future', title: 'Строители и хранители Этажа 1', subtitle: 'Свободное место для тех, кто однажды оставит здесь часть своей работы.' },
  { kind: 'technology', title: 'Открытые технологии', subtitle: 'Инструменты и сообщества, благодаря которым проект становится реальностью.' },
] as const

export function CreditsPage() {
  const founder = credits.find((item) => item.kind === 'founder')!
  return (
    <div className="page-width inner-page credits-page">
      <Reveal><div className="page-intro"><span className="section-overline"><Heart size={14} /> ЛЮДИ ЗА ПРОЕКТОМ</span><h1>Благодарности</h1><p>Тем, кто помогает строить Айнкрад — своим временем, знаниями, идеями и доверием.</p></div></Reveal>
      <Reveal><section className="glass-panel founder-card"><div className="founder-emblem"><Sparkles size={30} /></div><div className="founder-details"><span className="section-overline">СОЗДАТЕЛЬ И ОСНОВАТЕЛЬ</span><h2>{founder.name}</h2><p className="founder-handle">{founder.note.split('·')[0].trim()}</p><p>{founder.note.split('·').slice(1).join('·').trim()}</p></div><SkinAvatar username="Mitsuki_Sempai" className="founder-avatar" /></section></Reveal>
      {groupTitles.map((group) => {
        const entries = credits.filter((item) => item.kind === group.kind)
        return (
          <section className="content-section credits-group" key={group.kind}>
            <Reveal><div className="section-heading section-heading-row"><div><span className="section-overline">{group.kind === 'technology' ? 'НА ЧЁМ СТОИТ ПРОЕКТ' : 'СООБЩЕСТВО'}</span><h2>{group.title}</h2><p>{group.subtitle}</p></div>{group.kind !== 'technology' && <Users size={21} />}</div></Reveal>
            <div className={`credits-grid ${group.kind === 'technology' ? 'tech-grid' : ''}`}>
              {entries.map((item, index) => <Reveal key={item.id} delay={index * 0.035}><article className={`glass-panel credit-card ${item.kind === 'future' ? 'future-credit' : ''}`}><span className="credit-small-mark">{item.kind === 'technology' ? '✧' : item.kind === 'future' ? '+' : '◇'}</span><h3>{item.name}</h3><strong>{item.role}</strong><p>{item.note}</p>{item.href && <a href={item.href} target="_blank" rel="noreferrer" aria-label={`Открыть ${item.name}`}><ArrowUpRight size={15} /></a>}</article></Reveal>)}
            </div>
          </section>
        )
      })}
      <Reveal><div className="credits-thanks"><Heart size={18} /><p>Айнкрад — не только место на карте. Это люди, которые вкладывают в него частичку себя.</p></div></Reveal>
    </div>
  )
}
