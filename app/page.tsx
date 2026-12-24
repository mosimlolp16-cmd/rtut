"use client";

import { useState } from "react";
import { ArrowUp, BookOpen, Check, ChevronDown, Compass, FileText, Globe2, LoaderCircle, Search, Sparkles, WandSparkles } from "lucide-react";

type Source = { title: string; url: string; domain?: string };
type Result = { title: string; answer: string; sources: Source[]; queries?: string[] };

const examples = [
  { icon: "🌿", label: "Подготовь доклад о листьях", text: "Подготовь интересный школьный доклад о листьях растений: строение, функции, виды и любопытные факты." },
  { icon: "🌌", label: "Почему светятся звёзды?", text: "Объясни, почему светятся звёзды, как они рождаются и умирают. Используй надёжные научные источники." },
  { icon: "🏛️", label: "История Древнего Рима", text: "Подготовь структурированный доклад об истории Древнего Рима с ключевыми датами и источниками." },
];

export default function Home() {
  const [prompt, setPrompt] = useState("");
  const [mode, setMode] = useState("Доклад");
  const [result, setResult] = useState<Result | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showSources, setShowSources] = useState(true);

  async function research(value = prompt) {
    const clean = value.trim();
    if (!clean || loading) return;
    setPrompt(clean); setLoading(true); setError(""); setResult(null);
    try {
      const response = await fetch("/api/research", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: clean, mode }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Не удалось выполнить исследование.");
      setResult(data);
      window.setTimeout(() => document.getElementById("answer")?.scrollIntoView({ behavior: "smooth", block: "start" }), 80);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Что-то пошло не так.");
    } finally { setLoading(false); }
  }

  return (
    <main className="shell">
      <header className="topbar">
        <a className="brand" href="#"><span className="brand-mark"><Sparkles size={19}/></span><span>rtut<span className="brand-ai">.ai</span></span></a>
        <div className="top-note"><span className="live-dot"/> ИИ-исследователь <span className="top-divider"/> Интернет + анализ</div>
        <a className="github-link" href="https://github.com/mosimlolp16-cmd/rtut" target="_blank" rel="noreferrer">Проект <span>↗</span></a>
      </header>

      <section className="hero">
        <div className="eyebrow"><WandSparkles size={14}/> НЕ ПРОСТО ПОИСК. ПОНИМАНИЕ.</div>
        <h1>Любопытство — это<br/><span>начало открытия.</span></h1>
        <p className="hero-copy">Расскажи, что хочешь узнать. RTUT изучит разные источники, сопоставит факты и соберёт из них понятный материал.</p>

        <div className="composer">
          <div className="composer-top"><span className="composer-label"><Compass size={15}/> ЧТО ИССЛЕДУЕМ?</span><span className="private-label"><Globe2 size={13}/> Поиск в интернете</span></div>
          <textarea value={prompt} onChange={e => setPrompt(e.target.value)} onKeyDown={e => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); research(); } }} placeholder="Например: подготовь доклад о листьях растений..." rows={3}/>
          <div className="composer-bottom">
            <label className="mode-select"><FileText size={15}/><select value={mode} onChange={e => setMode(e.target.value)}><option>Доклад</option><option>Краткое содержание</option><option>Подробное исследование</option><option>Объяснение простыми словами</option><option>План презентации</option></select><ChevronDown size={13}/></label>
            <button className="send-button" onClick={() => research()} disabled={!prompt.trim() || loading}>{loading ? <LoaderCircle className="spin" size={17}/> : <><span>Исследовать</span><ArrowUp size={17}/></>}</button>
          </div>
        </div>

        <div className="suggestions"><span className="suggestion-heading">ИДЕИ ДЛЯ СТАРТА</span><div className="suggestion-list">{examples.map(item => <button key={item.label} className="suggestion" onClick={() => { setPrompt(item.text); research(item.text); }}><span>{item.icon}</span>{item.label}<ArrowUp size={12}/></button>)}</div></div>
      </section>

      {loading && <section className="loading-panel"><div className="loader-orb"><Search size={22}/></div><div><h3>Изучаю тему</h3><p>Ищу материалы, проверяю источники и собираю главное в единый ответ.</p><div className="loading-steps"><span/><span/><span/></div></div></section>}
      {error && <div className="error-panel"><strong>Не получилось завершить исследование</strong><p>{error}</p><small>Проверь настройки API и попробуй ещё раз.</small></div>}

      {result && <section className="answer-section" id="answer">
        <div className="answer-kicker"><span className="answer-icon"><BookOpen size={16}/></span> РЕЗУЛЬТАТ ИССЛЕДОВАНИЯ <span className="verified"><Check size={12}/> Источники приложены</span></div>
        <article className="answer-card">
          <div className="answer-heading"><div><div className="answer-type">{mode.toUpperCase()}</div><h2>{result.title}</h2></div><span className="sparkle-large"><Sparkles size={22}/></span></div>
          <div className="answer-body" dangerouslySetInnerHTML={{ __html: renderMarkdown(result.answer) }}/>
          <div className="sources-head" onClick={() => setShowSources(!showSources)}><div><Globe2 size={16}/> <strong>Источники исследования</strong><span>{result.sources.length}</span></div><ChevronDown size={17} className={showSources ? "" : "rotate"}/></div>
          {showSources && <div className="sources-list">{result.sources.map((source, i) => <a className="source-item" href={source.url} target="_blank" rel="noreferrer" key={source.url}><span className="source-number">{String(i + 1).padStart(2, "0")}</span><span className="source-text"><strong>{source.title}</strong><small>{source.domain || new URL(source.url).hostname}</small></span><span className="source-arrow">↗</span></a>)}</div>}
        </article>
        <p className="disclaimer">RTUT AI помогает ориентироваться в информации. Для важных решений проверяй первоисточники.</p>
      </section>}

      <footer><span>rtut.ai</span><span>Меньше шума. Больше смысла.</span><span>Создано для любопытных <Sparkles size={12}/></span></footer>
    </main>
  );
}

function renderMarkdown(input: string) {
  const escaped = input.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  return escaped
    .replace(/^### (.+)$/gm, "<h3>$1</h3>")
    .replace(/^## (.+)$/gm, "<h2>$1</h2>")
    .replace(/^# (.+)$/gm, "<h2>$1</h2>")
    .replace(/^[-*] (.+)$/gm, "<li>$1</li>")
    .replace(/(<li>.*<\/li>\n?)+/g, "<ul>$&</ul>")
    .replace(/^\d+\. (.+)$/gm, "<li>$1</li>")
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/\*(.+?)\*/g, "<em>$1</em>")
    .replace(/\n\n/g, "</p><p>")
    .replace(/\n/g, "<br/>")
    .replace(/^/, "<p>").replace(/$/, "</p>");
}
