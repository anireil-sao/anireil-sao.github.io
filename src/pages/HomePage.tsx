import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { ArrowDown, ArrowRight, Castle, Copy, Download, Gamepad2, MonitorCog, Shirt, Sparkles, Zap } from 'lucide-react'
import { Reveal } from '../components/Reveal'
import { useManifest } from '../hooks/useManifest'
import { useToast } from '../components/Toast'
import { getLauncherUrl } from '../lib/manifest'
import { SERVER_ADDRESS } from '../config'
import { news } from '../data/news'

const features = [
  { icon: MonitorCog, title: 'Живой игровой интерфейс', text: 'Собственный HUD и меню в эстетике системных панелей SAO.' },
  { icon: Shirt, title: 'Твоя внешность', text: 'Персональный скин, который виден другим игрокам в мире.' },
  { icon: Castle, title: 'Этаж 1 и рейд', text: 'Исследуй Айнкрад, готовься к испытаниям и встрече с боссом.' },
  { icon: Zap, title: 'Одобренные моды', text: 'Дополнительные инструменты для производительности и графики.' },
]

export function HomePage() {
  const { manifest, loading } = useManifest()
  const { showToast } = useToast()
  const versionLine = useMemo(() => {
    const minecraft = manifest?.minecraft ?? '1.21.11'
    const fabric = manifest?.fabric_loader
    return `Minecraft ${minecraft}${fabric ? ` · Fabric ${fabric}` : ' · Fabric'}`
  }, [manifest])

  const copyIp = async () => {
    const ip = manifest?.server_ip || SERVER_ADDRESS
    try {
      await navigator.clipboard.writeText(ip)
      showToast('IP скопирован')
    } catch {
      showToast(`Адрес сервера: ${ip}`, 'info')
    }
  }

  return (
    <>
      <section className="hero-section page-width">
        <div className="hero-content">
          <Reveal>
            <div className="eyebrow"><span className="eyebrow-line" /><Sparkles size={13} /><span>Тематический Minecraft-проект</span><span className="eyebrow-line" /></div>
            <h1 className="hero-title">Anireil<span>SAO</span></h1>
            <p className="hero-subtitle">Поднимись над облаками. Этаж 1 открыт.</p>
            <p className="hero-description">Мир Sword Art Online, созданный внутри Minecraft. Найди своё место в Айнкраде — и стань частью истории.</p>
            <div className="hero-actions">
              <a className="button button-primary" href={getLauncherUrl(manifest)} target={manifest?.launcher_download_url ? '_self' : '_blank'} rel="noreferrer"><Download size={17} />Скачать лаунчер</a>
              <Link className="button button-glass" to="/cabinet"><span className="button-user"><Gamepad2 size={16} /></span>Войти в кабинет</Link>
            </div>
            <div className="server-chip-row">
              <button className="server-chip" onClick={copyIp} title="Нажми, чтобы скопировать IP"><span className="server-dot" /><span>{manifest?.server_ip || SERVER_ADDRESS}</span><span className="chip-divider" /><span>{versionLine}</span><Copy size={14} /></button>
              {loading && <span className="manifest-status">Сверяем данные сборки…</span>}
            </div>
          </Reveal>
        </div>
        <div className="hero-aside">
          <Reveal delay={0.12}>
            <div className="glass-panel start-panel">
              <div className="panel-heading"><span className="gold-index">01</span><h2>Как начать</h2></div>
              <p className="panel-caption">Три шага до первого входа в Айнкрад.</p>
              <div className="start-step"><span className="step-number">1</span><div><strong>Скачай лаунчер</strong><small>Установи сборку проекта</small></div><Download size={17} /></div>
              <div className="start-step"><span className="step-number">2</span><div><strong>Создай аккаунт и скин</strong><small>Подготовь свой образ</small></div><Shirt size={17} /></div>
              <div className="start-step"><span className="step-number">3</span><div><strong>Нажми LINK START</strong><small>И отправляйся в путь</small></div><ArrowRight size={17} /></div>
            </div>
          </Reveal>
        </div>
        <a className="hero-scroll" href="#world"><span>Исследовать</span><ArrowDown size={15} /></a>
      </section>

      <section id="world" className="page-width content-section world-section">
        <Reveal><div className="section-heading"><span className="section-overline">МИР ANIREILSAO</span><h2>Больше, чем просто сервер</h2><p>Каждая деталь работает на ощущение настоящего приключения.</p></div></Reveal>
        <div className="feature-grid items-stretch">
          {features.map(({ icon: Icon, title, text }, index) => (
            <Reveal key={title} delay={index * 0.06}>
              <article className="glass-panel feature-card h-full flex flex-col"><span className="feature-icon"><Icon size={22} strokeWidth={1.65} /></span><div><span className="feature-index">0{index + 1}</span><h3>{title}</h3><p>{text}</p></div><span className="feature-corner" /></article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="page-width content-section">
        <Reveal>
          <div className="welcome-panel glass-panel">
            <div className="welcome-art"><div className="welcome-art-label"><Castle size={17} />ПЕРВЫЙ ЭТАЖ</div></div>
            <div className="welcome-copy"><span className="section-overline">ТВОЯ ИСТОРИЯ НАЧИНАЕТСЯ ЗДЕСЬ</span><h2>За облаками ждёт целый мир.</h2><p>Исследуй локации, встречай других игроков, развивай персонажа и открывай новые возможности. Айнкрад строится шаг за шагом — вместе с его жителями.</p><Link className="text-link" to="/rules">Перед входом — правила <ArrowRight size={15} /></Link></div>
          </div>
        </Reveal>
      </section>

      <section className="page-width content-section news-preview-section">
        <Reveal><div className="section-heading section-heading-row"><div><span className="section-overline">ИЗ ЖИЗНИ ПРОЕКТА</span><h2>Последние записи</h2></div><Link className="text-link" to="/news">Все новости <ArrowRight size={15} /></Link></div></Reveal>
        <div className="news-preview-grid">
          {news.slice(0, 2).map((post, index) => (
            <Reveal key={post.id} delay={index * 0.08}><Link to="/news" className="glass-panel news-preview-card"><span className="news-date">{post.date} <span>·</span> {post.type}</span><h3>{post.title}</h3><p>{post.excerpt}</p><span className="news-arrow"><ArrowRight size={17} /></span></Link></Reveal>
          ))}
        </div>
      </section>

      <section className="page-width closing-section">
        <Reveal><div className="closing-inner"><div><span className="section-overline">СИСТЕМА ГОТОВА</span><h2>Твой путь начинается с LINK START.</h2><p>Скачай лаунчер, создай персонажа и присоединяйся к Айнкраду.</p></div><a className="button button-primary" href={getLauncherUrl(manifest)}><Download size={17} />Скачать лаунчер</a></div></Reveal>
      </section>
    </>
  )
}
