import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowDownRight, CalendarDays, ChevronDown, Newspaper } from 'lucide-react'
import { Reveal } from '../components/Reveal'
import { news } from '../data/news'

export function NewsPage() {
  const [expanded, setExpanded] = useState<string | null>(news[0]?.id ?? null)
  return (
    <div className="page-width inner-page">
      <Reveal><div className="page-intro"><span className="section-overline"><Newspaper size={14} /> ХРОНИКИ АЙНКРАДА</span><h1>Новости и обновления</h1><p>Здесь остаются заметки о развитии проекта, изменениях сборки и новых возможностях.</p></div></Reveal>
      <div className="news-feed">
        {news.map((post, index) => {
          const isOpen = expanded === post.id
          return (
            <Reveal key={post.id} delay={index * 0.04}>
              <article className={`glass-panel news-entry ${isOpen ? 'expanded' : ''}`}>
                <button className="news-entry-trigger" onClick={() => setExpanded(isOpen ? null : post.id)} aria-expanded={isOpen}>
                  <span className="news-entry-date"><CalendarDays size={14} />{post.date}</span>
                  <span className="news-entry-content"><span className="news-category">{post.type}</span><strong>{post.title}</strong><span className="news-entry-excerpt">{post.excerpt}</span></span>
                  <span className="news-entry-toggle"><ChevronDown size={18} /></span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div className="news-entry-body" initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -4 }} transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}>
                      <div className="news-body-inner">{post.body.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </article>
            </Reveal>
          )
        })}
      </div>
      <Reveal><div className="page-end-note"><ArrowDownRight size={18} /><span>Новые записи будут появляться по мере развития Айнкрада.</span></div></Reveal>
    </div>
  )
}
