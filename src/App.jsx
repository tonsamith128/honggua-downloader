import { useMemo, useState } from 'react';

const copy = {
  en: {
    nav: [['home','Overview'],['discover','Discover'],['downloads','Downloads'],['library','Library'],['settings','Settings']],
    subtitle: 'Your drama collection, in one place', welcome: 'Welcome to Honggua', intro: 'Discover, organize and manage drama downloads from supported sources.',
    search: 'Search dramas, titles or keywords…', searchBtn: 'Search', quick: 'Quick access', browse: 'Browse dramas', queue: 'Download queue', recent: 'Recently played',
    browseDesc: 'Explore supported catalogs and categories.', queueDesc: 'Monitor active and completed tasks.', recentDesc: 'Your playback history will appear here.',
    status: 'Application foundation', statusDesc: 'The desktop shell is ready. Provider connections are not configured yet.',
    unavailable: 'Not connected yet', empty: 'No items to show', settingsTitle: 'Preferences', language: 'Language', theme: 'Appearance', dark: 'Dark', light: 'Light', downloadPath: 'Download folder', concurrency: 'Concurrent downloads', save: 'Preferences are saved automatically on this device.',
    downloadsTitle: 'Downloads', libraryTitle: 'Library', discoverTitle: 'Discover dramas', settingsNote: 'Download and source settings will become available as the provider and download services are integrated.',
    source: 'Source adapters', sourceDesc: 'Waiting for reviewed, supported provider adapters.', queueEmpty: 'Your download queue is empty.', libraryEmpty: 'Downloaded episodes will appear here after the download engine is connected.',
    online: 'Desktop edition', version: 'Version 0.0.1', ready: 'Foundation ready', noResults: 'No matching local items. Source search is not connected yet.'
  },
  km: {
    nav: [['home','ទិដ្ឋភាពទូទៅ'],['discover','ស្វែងរករឿង'],['downloads','ការទាញយក'],['library','បណ្ណាល័យ'],['settings','ការកំណត់']],
    subtitle: 'បណ្ណាល័យរឿងរបស់អ្នកនៅកន្លែងតែមួយ', welcome: 'សូមស្វាគមន៍មកកាន់ Honggua', intro: 'ស្វែងរក រៀបចំ និងគ្រប់គ្រងការទាញយករឿងពីប្រភពដែលគាំទ្រ។',
    search: 'ស្វែងរកឈ្មោះរឿង ឬពាក្យគន្លឹះ…', searchBtn: 'ស្វែងរក', quick: 'ចូលប្រើរហ័ស', browse: 'ស្វែងរករឿង', queue: 'ជួរទាញយក', recent: 'បានមើលថ្មីៗ',
    browseDesc: 'ស្វែងរកកាតាឡុក និងប្រភេទរឿងដែលគាំទ្រ។', queueDesc: 'តាមដានកិច្ចការដែលកំពុងដំណើរការ និងបានបញ្ចប់។', recentDesc: 'ប្រវត្តិការមើលរបស់អ្នកនឹងបង្ហាញនៅទីនេះ។',
    status: 'មូលដ្ឋានកម្មវិធី', statusDesc: 'ផ្ទាំងកម្មវិធី Desktop រួចរាល់។ មិនទាន់ភ្ជាប់ប្រភពរឿងទេ។',
    unavailable: 'មិនទាន់ភ្ជាប់', empty: 'មិនមានទិន្នន័យ', settingsTitle: 'ចំណូលចិត្ត', language: 'ភាសា', theme: 'រូបរាង', dark: 'ងងឹត', light: 'ភ្លឺ', downloadPath: 'ថតឯកសារទាញយក', concurrency: 'ចំនួនទាញយកក្នុងពេលតែមួយ', save: 'ការកំណត់ត្រូវបានរក្សាទុកដោយស្វ័យប្រវត្តិនៅលើឧបករណ៍នេះ។',
    downloadsTitle: 'ការទាញយក', libraryTitle: 'បណ្ណាល័យ', discoverTitle: 'ស្វែងរករឿង', settingsNote: 'ការកំណត់ការទាញយក និងប្រភពនឹងមាននៅពេលបញ្ចូលសេវាកម្មប្រភព និងទាញយក។',
    source: 'អាដាប់ទ័រប្រភព', sourceDesc: 'កំពុងរង់ចាំអាដាប់ទ័រប្រភពដែលបានពិនិត្យ និងគាំទ្រ។', queueEmpty: 'ជួរទាញយករបស់អ្នកទទេ។', libraryEmpty: 'ភាគដែលបានទាញយកនឹងបង្ហាញនៅទីនេះ បន្ទាប់ពីភ្ជាប់ប្រព័ន្ធទាញយក។',
    online: 'កំណែ Desktop', version: 'កំណែ 0.0.1', ready: 'មូលដ្ឋានរួចរាល់', noResults: 'មិនមានធាតុក្នុងតំបន់ដែលត្រូវគ្នាទេ។ មិនទាន់ភ្ជាប់ការស្វែងរកប្រភពទេ។'
  }
};

const initial = { language: 'en', theme: 'dark', downloadPath: '', concurrency: 3 };
function loadPrefs() { try { return { ...initial, ...JSON.parse(localStorage.getItem('honggua.preferences') || '{}') }; } catch { return initial; } }

export default function App() {
  const [prefs, setPrefs] = useState(loadPrefs);
  const [page, setPage] = useState('home');
  const [query, setQuery] = useState('');
  const [seriesId, setSeriesId] = useState('');
  const [episodeResult, setEpisodeResult] = useState(null);
  const [lookupError, setLookupError] = useState('');
  const [lookupBusy, setLookupBusy] = useState(false);
  const lookupEpisodes = async () => {
    setLookupBusy(true); setLookupError(''); setEpisodeResult(null);
    try {
      if (!window.honggua?.fetchPublicEpisodes) throw new Error('Public source lookup is available in the desktop app.');
      const result = await window.honggua.fetchPublicEpisodes(seriesId);
      if (!result?.ok) throw new Error(result?.error || 'Unable to load public episode metadata.');
      setEpisodeResult(result.data);
    } catch (error) { setLookupError(error.message || 'Source lookup failed.'); }
    finally { setLookupBusy(false); }
  };
  const t = copy[prefs.language] || copy.en;
  const nav = t.nav;
  const title = nav.find(([key]) => key === page)?.[1] || t.welcome;
  const update = (key, value) => setPrefs(old => { const next = { ...old, [key]: value }; localStorage.setItem('honggua.preferences', JSON.stringify(next)); return next; });
  const platform = window.honggua?.platform || 'web';
  const filtered = useMemo(() => query.trim(), [query]);

  return <div className={`app theme-${prefs.theme}`} lang={prefs.language}>
    <aside className="sidebar">
      <div className="brand"><div className="brand-mark">H</div><div><strong>Honggua</strong><small>DRAMA DOWNLOADER</small></div></div>
      <div className="nav-label">{prefs.language === 'km' ? 'ម៉ឺនុយ' : 'MENU'}</div>
      <nav>{nav.map(([key, label]) => <button key={key} className={page === key ? 'nav-item active' : 'nav-item'} onClick={() => setPage(key)}><span className="nav-symbol">{({home:'⌂',discover:'⌕',downloads:'⇩',library:'▤',settings:'⚙'})[key]}</span>{label}</button>)}</nav>
      <div className="sidebar-bottom"><span className="status-dot"/><div><b>{t.ready}</b><small>{t.version}</small></div></div>
    </aside>
    <main className="main">
      <header className="topbar"><div><div className="eyebrow">{t.online}</div><h1>{title}</h1></div><div className="top-actions"><button className="language" onClick={() => update('language', prefs.language === 'en' ? 'km' : 'en')}>{prefs.language === 'en' ? 'ខ្មែរ' : 'English'}</button><div className="avatar">H</div></div></header>
      {page === 'home' && <section className="content">
        <div className="hero"><div className="hero-copy"><div className="pill"><span/> {t.status}</div><h2>{t.welcome}</h2><p>{t.intro}</p><div className="search"><span>⌕</span><input value={query} onChange={e => setQuery(e.target.value)} onKeyDown={e => e.key === 'Enter' && setPage('discover')} placeholder={t.search}/><button onClick={() => setPage('discover')}>{t.searchBtn}</button></div></div><div className="hero-art"><div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="play">▶</div><div className="art-caption">HONGGUA<br/><small>YOUR DRAMA SPACE</small></div></div></div>
        <div className="section-heading"><div><span className="eyebrow">{t.quick}</span><h3>{t.quick}</h3></div></div>
        <div className="quick-grid"><Quick icon="⌕" title={t.browse} desc={t.browseDesc} onClick={() => setPage('discover')}/><Quick icon="⇩" title={t.queue} desc={t.queueDesc} onClick={() => setPage('downloads')}/><Quick icon="▤" title={t.recent} desc={t.recentDesc} onClick={() => setPage('library')}/></div>
        <div className="notice"><div className="notice-icon">i</div><div><b>{t.status}</b><p>{t.statusDesc}</p></div><span className="tag">{t.unavailable}</span></div>
      </section>}
      {page === 'discover' && <section className="content page-content"><div className="page-intro"><h2>{t.discoverTitle}</h2><p>{t.browseDesc}</p></div><div className="settings-card source-lookup"><div className="setting-row"><label>{prefs.language === 'km' ? 'Hongguo លេខសម្គាល់រឿង' : 'Hongguo series ID'}</label><input value={seriesId} onChange={e => setSeriesId(e.target.value)} placeholder="e.g. 123456789"/></div><div className="lookup-actions"><button disabled={lookupBusy || !seriesId.trim()} onClick={lookupEpisodes}>{lookupBusy ? (prefs.language === 'km' ? 'កំពុងស្វែងរក…' : 'Loading…') : (prefs.language === 'km' ? 'ផ្ទុកបញ្ជីភាគ' : 'Load public episodes')}</button><span>Public website metadata only · no protected media access</span></div></div>{lookupError && <div className="error-message">{lookupError}</div>}{episodeResult && <div className="episode-panel"><div className="episode-heading"><div><span className="eyebrow">HONGGUO · PUBLIC WEBSITE</span><h3>{episodeResult.title}</h3></div><span className="tag">{episodeResult.episodes.length} episodes</span></div><div className="episode-list">{episodeResult.episodes.map(ep => <div className="episode-row" key={ep.id}><span className="episode-number">{String(ep.number).padStart(2,'0')}</span><span>{ep.title}</span><small>ID: {ep.id}</small></div>)}</div></div>}{!episodeResult && !lookupError && <Empty icon="⌕" text={t.sourceDesc} tag={t.unavailable}/>}</section>}
      {page === 'downloads' && <section className="content page-content"><div className="page-intro"><h2>{t.downloadsTitle}</h2><p>{t.queueDesc}</p></div><Empty icon="⇩" text={t.queueEmpty} tag={t.unavailable}/></section>}
      {page === 'library' && <section className="content page-content"><div className="page-intro"><h2>{t.libraryTitle}</h2><p>{t.recentDesc}</p></div><Empty icon="▤" text={t.libraryEmpty} tag={t.unavailable}/></section>}
      {page === 'settings' && <section className="content page-content"><div className="page-intro"><h2>{t.settingsTitle}</h2><p>{t.save}</p></div><div className="settings-card"><Setting label={t.language}><select value={prefs.language} onChange={e => update('language', e.target.value)}><option value="en">English</option><option value="km">ខ្មែរ (Khmer)</option></select></Setting><Setting label={t.theme}><select value={prefs.theme} onChange={e => update('theme', e.target.value)}><option value="dark">{t.dark}</option><option value="light">{t.light}</option></select></Setting><Setting label={t.downloadPath}><input value={prefs.downloadPath} onChange={e => update('downloadPath', e.target.value)} placeholder={platform === 'win32' ? 'C:\\Users\\…\\Downloads' : '~/Downloads'}/></Setting><Setting label={t.concurrency}><select value={prefs.concurrency} onChange={e => update('concurrency', Number(e.target.value))}>{[1,2,3,4,5,6,8].map(n => <option key={n} value={n}>{n}</option>)}</select></Setting></div><div className="notice"><div className="notice-icon">i</div><div><b>{t.source}</b><p>{t.settingsNote}</p></div></div></section>}
      <footer>Honggua Downloader <span>•</span> {t.version} <span>•</span> Ton Samith · <a href="https://tonsamith.com" target="_blank" rel="noreferrer">tonsamith.com</a></footer>
    </main>
  </div>;
}

function Quick({icon,title,desc,onClick}) { return <button className="quick-card" onClick={onClick}><span className="quick-icon">{icon}</span><b>{title}</b><p>{desc}</p><span className="card-arrow">↗</span></button>; }
function Empty({icon,text,tag}) { return <div className="empty-state"><div className="empty-icon">{icon}</div><p>{text}</p><span className="tag">{tag}</span></div>; }
function Setting({label,children}) { return <div className="setting-row"><label>{label}</label>{children}</div>; }
