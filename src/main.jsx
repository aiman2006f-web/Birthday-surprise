import React, { useState } from 'react'
import { createRoot } from 'react-dom/client'
import { content } from './data/content'
import './styles.css'

function Photo({ n, className = '', caption = '' }) {
  return <figure className={'photo ' + className}><img src={content.photos[n - 1]} alt="A favourite memory together" loading={n < 5 ? 'eager' : 'lazy'} /><figcaption>{caption}</figcaption></figure>
}
function App() {
  const [page, setPage] = useState(() => Math.max(1, Math.min(8, Number(new URLSearchParams(location.search).get('page')) || 1)))
  const [music, setMusic] = useState(false)
  function go(next) { const value = Math.max(1, Math.min(8, next)); history.pushState({}, '', '?page=' + value); setPage(value); window.scrollTo({ top: 0, behavior: 'smooth' }) }
  React.useEffect(() => { const pop = () => setPage(Math.max(1, Math.min(8, Number(new URLSearchParams(location.search).get('page')) || 1))); addEventListener('popstate', pop); return () => removeEventListener('popstate', pop) }, [])
  function toggleMusic() { const audio = document.getElementById('song'); if (music) audio.pause(); else audio.play().catch(() => {}); setMusic(!music) }
  const nextButton = (label = 'CONTINUE') => <button className="pill page-next" onClick={() => go(page + 1)}>{label} <span>↗</span></button>
  return <main>
    <header className="masthead"><span className="eyebrow">A LITTLE SOMETHING FOR YOU</span><span className="mast-title">birthday <i>love note</i></span><span className="rule" /></header>
    {page === 1 && <section className="opening panel page-panel"><div className="stars">✦ <span>✧</span> ✦</div><p className="eyebrow">A NOTE FROM YOUR PERSON</p><h1>{content.opening}</h1><button className="pill" onClick={() => go(2)}>{content.openingButton}<span>↘</span></button><b className="open-heart">♥</b></section>}
    {page === 2 && <section className="surprise panel page-panel"><span className="sticker">✿</span><p className="eyebrow">JUST FOR YOU</p><h2>{content.surprise}</h2><button className="pill" onClick={() => go(3)}>{content.yes} ♥</button><span className="tiny">A LITTLE LOVE, WRAPPED UP JUST FOR YOU</span></section>}
    {page === 3 && <section className="memories panel page-panel"><div className="feature"><Photo n={3} caption="one of my favourite days" /></div><div className="memory-copy"><p className="eyebrow">MY FAVOURITE PERSON</p><h2>{content.birthday}</h2><p>More laughs, more little adventures, more us.</p><b>♥</b></div><div className="mini-photos"><Photo n={10}/><Photo n={12}/><Photo n={18}/></div>{nextButton('MORE MEMORIES')}</section>}
    {page === 4 && <section className="scrap panel page-panel"><div className="vertical"><Photo n={14} caption="our kind of happy" /></div><div className="film"><span className="eyebrow">LITTLE MOMENTS, BIG LOVE</span>{[2,7,9,11,16,17].map(n => <Photo n={n} key={n}/>)}</div><div className="tilt"><Photo n={5} caption="always cheering you on" /></div>{nextButton('A LETTER FOR YOU')}</section>}
    {page === 5 && <section className="letter panel page-panel"><Photo n={15} className="letter-photo" caption="my person, always"/><article><p className="eyebrow">A BIRTHDAY LETTER</p><h2>{content.letterTitle}</h2><p className="letter-text">{content.letter}</p><span className="signature">with all my love <b>♥</b></span></article>{nextButton('MORE MEMORIES')}</section>}
    {page === 6 && <section className="gallery panel page-panel"><div className="gallery-head"><div><p className="eyebrow">OUR LITTLE UNIVERSE</p><h2>More memories together</h2></div><span>01 — 08</span></div><div className="gallery-grid">{[1,4,6,8,13,3,10,18].map((n,i) => <Photo n={n} key={i} className={'g' + (i+1)} caption={['the good days','my favourite smile','little things','just us'][i%4]}/>)}</div>{nextButton('ONE LAST QUESTION')}</section>}
    {page === 7 && <section className="question panel page-panel"><p className="eyebrow">ONE LAST QUESTION…</p><b>♥</b><h2>{content.question}</h2><button className="pill yes-date" onClick={() => go(8)}>♥ &nbsp; YES &nbsp; ♥</button></section>}
    {page === 8 && <section className="final panel page-panel"><div className="floating">✦　♥　✧　♥　✦</div><p className="eyebrow">THE BEST IS YET TO COME</p><h2>{content.final}</h2><p>{content.finalNote}</p><div className="final-line"/><h3>{content.finalBirthday}</h3><button className="text-button" onClick={() => go(1)}>REPLAY OUR LITTLE STORY ↗</button><div className="final-bottom">MADE WITH LOVE, JUST FOR YOU ♥</div></section>}
    <nav className="page-nav"><button onClick={() => go(page - 1)} disabled={page === 1}>← BACK</button><span>PAGE {page} <i>OF 8</i></span>{page < 8 && <button onClick={() => go(page + 1)}>NEXT →</button>}</nav>
    <footer>FOR YOU, ALWAYS <span>♥</span></footer>
  </main>
}
createRoot(document.getElementById('root')).render(<App />)
