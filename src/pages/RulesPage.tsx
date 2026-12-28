import { useMemo } from 'react'
import { AlertCircle, ArrowUpRight, CircleHelp, Download, FileText, Info, ShieldCheck } from 'lucide-react'
import { Reveal } from '../components/Reveal'
import { useManifest } from '../hooks/useManifest'
import { getMods } from '../lib/manifest'

const rules = [
  { number: '01', title: 'Уважайте игроков', text: 'Оскорбления, травля, угрозы и намеренное создание конфликтов не приветствуются. Спорные ситуации решайте спокойно.' },
  { number: '02', title: 'Не используйте читы', text: 'Запрещены модификации и сторонние инструменты, дающие нечестное преимущество или вмешивающиеся в работу сервера.' },
  { number: '03', title: 'Не мешайте игровому процессу', text: 'Не портите чужие постройки, не мешайте событиям и не используйте игровые механики для намеренного вреда другим.' },
  { number: '04', title: 'Соблюдайте правила общения', text: 'Не публикуйте спам, рекламу без разрешения, вредоносные ссылки и личную информацию других участников.' },
  { number: '05', title: 'Берегите аккаунт', text: 'Не передавайте пароль другим людям. Команда проекта не попросит отправить пароль в чате или личных сообщениях.' },
  { number: '06', title: 'Следуйте решениям команды', text: 'При разборе инцидента предоставляйте информацию честно. Если не согласны с решением, обратитесь к администрации без публичных конфликтов.' },
]

const faq = [
  { q: 'Нужна ли лицензия Minecraft?', a: 'Требования к авторизации зависят от серверной конфигурации. Сборка AnireilSAO рассчитана на Minecraft Java Edition 1.21.11 с Fabric. Актуальный способ входа будет указан в лаунчере перед запуском.' },
  { q: 'Куда загружать свой скин?', a: 'Открой личный кабинет, войди или создай аккаунт и загрузи PNG-скин в разделе персонажа. Допустимые размеры: 64×64, 64×32 или 128×128; максимум — 64 КБ.' },
  { q: 'Что делать, если API не отвечает?', a: 'Auth API размещён на Render Free и после простоя может запускаться не сразу. Подожди немного и повтори вход. Проверь подключение к интернету и статус сервиса.' },
  { q: 'Какие моды нужно установить вручную?', a: 'Обязательные компоненты и дополнительные моды показаны ниже. Лаунчер получает эти сведения из manifest.json, поэтому список на сайте обновляется вместе с ним.' },
]

export function RulesPage() {
  const { manifest, loading, error } = useManifest()
  const mods = useMemo(() => getMods(manifest), [manifest])
  const grouped = useMemo(() => mods.reduce<Record<string, typeof mods>>((groups, mod) => {
    const category = mod.source === 'required' ? 'Обязательные компоненты' : (mod.category || 'Дополнительно')
    ;(groups[category] ??= []).push(mod)
    return groups
  }, {}), [mods])

  return (
    <div className="page-width inner-page">
      <Reveal><div className="page-intro"><span className="section-overline"><ShieldCheck size={14} /> ПРАВИЛА АЙНКРАДА</span><h1>Общие правила</h1><p>Простые принципы, которые помогают сохранять мир комфортным для всех участников.</p></div></Reveal>
      <section className="rules-grid">
        {rules.map((rule, index) => <Reveal key={rule.number} delay={index * 0.035}><article className="glass-panel rule-card"><span className="rule-number">{rule.number}</span><div><h2>{rule.title}</h2><p>{rule.text}</p></div></article></Reveal>)}
      </section>
      <section className="content-section mods-section">
        <Reveal><div className="section-heading section-heading-row"><div><span className="section-overline">СБОРКА ЛАУНЧЕРА</span><h2>Одобренные моды</h2><p>Список синхронизируется с официальным manifest.json.</p></div><span className="manifest-live"><span className="server-dot" />{error ? 'Нет связи' : loading ? 'Загрузка' : 'Данные manifest'}</span></div></Reveal>
        {loading ? <div className="glass-panel loading-panel">Получаем список компонентов сборки…</div> : error ? (
          <div className="glass-panel notice-panel"><AlertCircle size={19} /><div><strong>Не удалось получить список модов</strong><p>Попробуй обновить страницу. Лаунчер использует тот же источник данных.</p></div></div>
        ) : Object.keys(grouped).length === 0 ? <div className="glass-panel loading-panel">Список пока пуст.</div> : (
          <div className="mods-groups">{Object.entries(grouped).map(([category, list]) => (
            <div className="mod-category" key={category}><div className="mod-category-title"><h3>{category}</h3><span>{list.length.toString().padStart(2, '0')}</span></div><div className="mod-grid">
              {list.map((mod) => <article className="glass-panel mod-card" key={`${mod.source}-${mod.id ?? mod.name}`}><div className="mod-card-top"><span className="mod-mod-icon"><Download size={17} /></span><span className={`mod-status ${mod.source === 'required' ? 'required' : 'optional'}`}>{mod.source === 'required' ? 'Обязательный' : mod.default_enabled ? 'Включён по умолчанию' : 'Дополнительный'}</span></div><h4>{mod.name}</h4><p>{mod.description || (mod.source === 'required' ? 'Компонент для работы сборки AnireilSAO.' : 'Дополнительный компонент сборки.')}</p>{mod.version && <small>Версия {mod.version}</small>}</article>)}
            </div></div>
          ))}</div>
        )}
        <p className="mods-footnote"><Info size={14} /> Список может меняться вместе с релизами лаунчера. Устанавливай моды только из официальной сборки проекта.</p>
      </section>
      <section className="content-section faq-section">
        <Reveal><div className="section-heading"><span className="section-overline"><CircleHelp size={14} /> ПОМОЩЬ</span><h2>Частые вопросы</h2><p>Короткие ответы на то, что обычно важно перед первым входом.</p></div></Reveal>
        <div className="faq-list">{faq.map((item, index) => <Reveal key={item.q} delay={index * 0.04}><details className="glass-panel faq-item"><summary>{item.q}<span>+</span></summary><p>{item.a}</p></details></Reveal>)}</div>
      </section>
      <div className="rules-bottom-link"><FileText size={17} /><span>Полная информация будет дополнена по мере развития сервера.</span><a href="https://anireilst.github.io/Anireil-Rules" target="_blank" rel="noreferrer">Правила проекта <ArrowUpRight size={13} /></a></div>
    </div>
  )
}
