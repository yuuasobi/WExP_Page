import { useEffect, useState } from 'react';
import { Header } from './components/Header';
import { Menu } from './components/Menu';
import { Content } from './components/Content';
import { site } from './data/site';

export default function App() {
  const [current, setCurrent] = useState<string>(site.pages[0]?.id ?? '');
  const page = site.pages.find((p) => p.id === current);
  // 言語の切り替え（翻訳がない文字は、どちらの言語でも同じ表示）
  const [alt, setAlt] = useState(false);
  const name = (l: string) => (l === 'ja' ? '日本語' : 'English');
  const other = site.lang === 'ja' ? 'en' : 'ja';
  const tx = (t: string) => (alt ? site.tr[t.trim()] ?? t : t);
  const txHtml = (h: string) => (alt ? h.replace(/>([^<>]+)</g, (_m, t: string) => '>' + (site.tr[t.trim()] ? t.replace(t.trim(), () => site.tr[t.trim()]) : t) + '<') : h);

  // ヘッダーは、スクロールしても固定。メニューは、ヘッダーの下に固定
  useEffect(() => {
    const el = document.querySelector('.site-header') as HTMLElement | null;
    if (!el) return;
    const fit = () => document.documentElement.style.setProperty('--hdr-real', el.offsetHeight + 'px');
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div className="site">
      <Header title={tx(site.title)} subtitle={tx(site.subtitle)} langLabel={name(alt ? other : site.lang)} onLang={() => setAlt(!alt)} />
      <div className="site-body">
        <Menu pages={site.pages.map((p) => ({ ...p, label: tx(p.label) }))} current={current} onSelect={setCurrent} />
        <Content html={txHtml(page?.html ?? '')} />
      </div>
      {site.credit && <footer className="site-footer">{tx(site.credit)}</footer>}
    </div>
  );
}
