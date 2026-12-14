export const STUDIO_HTML = `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>OCTAVE — Editorial Backend Studio</title>
  <style>
    :root {
      --khadi: #f7f3eb; --white: #fffdf9; --navy: #0b1538;
      --saffron: #ff671f; --green: #046a38; --border: rgba(11,21,56,0.16);
      --mark: #ffe28a;
    }
    * { box-sizing: border-box; }
    body { margin: 0; font-family: system-ui, -apple-system, sans-serif; background: var(--khadi); color: var(--navy); }
    header { background: var(--navy); color: var(--khadi); padding: 14px 20px; border-bottom: 3px solid var(--saffron); display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 10px; }
    .brand { font-weight: 900; font-size: 1.2rem; letter-spacing: 0.04em; text-transform: uppercase; display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
    .badge { font-family: monospace; font-size: 11px; padding: 4px 10px; border-radius: 999px; background: rgba(255,255,255,0.12); color: var(--khadi); text-decoration: none; }
    main { max-width: 1420px; margin: 0 auto; padding: 18px 16px 60px; }
    .tabs { display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 18px; }
    .tab { border: 1px solid var(--border); background: var(--white); color: var(--navy); padding: 10px 16px; border-radius: 999px; font-family: monospace; font-size: 12px; font-weight: 700; cursor: pointer; }
    .tab.active { background: var(--navy); color: var(--khadi); border-color: var(--navy); }
    .panel { display: none; }
    .panel.active { display: block; }
    .card { background: var(--white); border: 1px solid var(--border); border-radius: 16px; padding: 18px; margin-bottom: 16px; min-width: 0; }
    .grid-2 { display: grid; grid-template-columns: 1fr; gap: 16px; align-items: start; }
    @media (min-width: 920px) {
      .grid-2 { grid-template-columns: 1fr 1fr; }
      .split-pane { position: sticky; top: 14px; max-height: calc(100vh - 28px); display: flex; flex-direction: column; overflow: hidden; margin-bottom: 0; }
      .split-scroll { overflow-y: auto; flex: 1; padding-right: 4px; }
    }
    label { display: block; font-family: monospace; font-size: 11px; font-weight: 700; text-transform: uppercase; margin: 10px 0 4px; opacity: 0.78; }
    input, textarea, select { width: 100%; padding: 10px 12px; border: 1px solid var(--border); border-radius: 10px; font-size: 14px; font-family: inherit; background: var(--khadi); color: var(--navy); }
    textarea { min-height: 290px; font-family: monospace; font-size: 13px; line-height: 1.55; resize: vertical; }
    .url-row { display: flex; gap: 8px; align-items: stretch; }
    .url-row input { flex: 1; min-width: 0; }
    .btn { background: var(--saffron); color: #fff; border: 0; padding: 10px 16px; border-radius: 999px; font-family: monospace; font-size: 12px; font-weight: 800; cursor: pointer; white-space: nowrap; }
    .btn.green { background: var(--green); }
    .btn.navy { background: var(--navy); }
    .btn.ghost { background: transparent; color: var(--navy); border: 1px solid var(--border); }
    .btn.sm { padding: 6px 12px; font-size: 11px; }
    .btn:disabled { opacity: 0.55; cursor: wait; }
    .row { display: flex; gap: 8px; flex-wrap: wrap; align-items: center; margin-top: 10px; }
    .between { display: flex; justify-content: space-between; align-items: center; gap: 8px; flex-wrap: wrap; }
    .pill { display: inline-block; font-family: monospace; font-size: 10px; font-weight: 800; padding: 3px 8px; border-radius: 6px; background: #eee; color: var(--navy); text-decoration: none; }
    .pill.ok { background: var(--green); color: #fff; }
    .pill.warn { background: var(--saffron); color: #fff; }
    .pill.tab-btn { cursor: pointer; border: 1px solid var(--border); background: var(--khadi); padding: 6px 11px; font-size: 11px; }
    .pill.tab-btn.active { background: var(--navy); color: var(--khadi); border-color: var(--navy); }
    .list-item { border-bottom: 1px dashed var(--border); padding: 12px 0; }
    .list-item:last-child { border-bottom: 0; }
    .mono { font-family: monospace; font-size: 12px; }
    .src-box { background: var(--khadi); border: 1px solid var(--border); border-radius: 12px; padding: 14px 16px; margin-top: 10px; }
    .src-prose p { margin: 0 0 11px; line-height: 1.62; font-size: 14px; white-space: pre-line; }
    .src-prose h4 { margin: 14px 0 6px; font-size: 14px; text-transform: uppercase; letter-spacing: 0.02em; }
    .src-prose blockquote { margin: 8px 0; padding: 8px 12px; border-left: 3px solid var(--saffron); background: rgba(255,103,31,0.06); font-size: 13px; }
    mark { background: var(--mark); color: var(--navy); padding: 0 2px; border-radius: 3px; }
  </style>
</head>
<body>
  <header>
    <div class="brand">
      <span>OCTAVE // Editorial Studio</span>
      <span class="badge">WORKING TITLE · INTL</span>
    </div>
    <div class="row" style="margin:0">
      <a class="badge" href="http://localhost:4500" target="_blank">FRONTEND :4500 ↗</a>
      <span class="badge">BACKEND :4600</span>
    </div>
  </header>

  <main>
    <div class="tabs">
      <button class="tab active" onclick="showTab('ai', this)">AI WRITER &amp; COMPARE</button>
      <button class="tab" onclick="showTab('articles', this)">ARTICLES &amp; DRAFTS</button>
      <button class="tab" onclick="showTab('spotify', this)">SPOTIFY SYNC</button>
      <button class="tab" onclick="showTab('inbox', this)">PITCHES &amp; VOTES</button>
      <button class="tab" onclick="showTab('apis', this)">FREE API STATUS</button>
    </div>

    <!-- TAB 1: AI MULTI-SOURCE WRITER + SIDE-BY-SIDE SOURCE COMPARE -->
    <section id="tab-ai" class="panel active">
      <div class="grid-2">
        <div class="card">
          <div class="between">
            <h2 style="margin:0">International Music AI Writer</h2>
            <span class="pill">INVERTED PYRAMID · 300–500W</span>
          </div>
          <p class="mono" style="opacity:.78;margin-top:6px">Pick a global story lead or paste any URL. Open the original source article side-by-side on the right to fact-check and compare while editing.</p>
          <label>Source Article URL</label>
          <div class="url-row">
            <input id="srcUrl" placeholder="https://daily.bandcamp.com/... or any global music article" />
            <button type="button" class="btn navy sm" onclick="openSourceFromInput()">OPEN ON SIDE</button>
          </div>
          <label>Topic / Headline</label>
          <input id="topic" placeholder="e.g. Global debut album, Tiny Desk session, modular synth craft" />
          <label>Editorial Angle</label>
          <input id="angle" placeholder="Musicianship, studio gear, global scene context, and sonic craft" />
          <div class="row">
            <button id="aiRunBtn" class="btn" onclick="runAiWriter()">RESEARCH &amp; DRAFT (FREE LLM CASCADE)</button>
            <span id="aiStatus" class="mono"></span>
          </div>

          <hr style="border:0;border-top:1px dashed var(--border);margin:16px 0" />
          <label>Draft Title</label>
          <input id="artTitle" />
          <div class="row" style="margin-top:4px">
            <div style="flex:1;min-width:150px"><label>Artist / Subject</label><input id="artArtist" /></div>
            <div style="width:110px"><label>Score</label><input id="artScore" type="number" step="0.1" value="8.8" /></div>
          </div>
          <label>Excerpt</label>
          <input id="artExcerpt" />
          <div class="between" style="margin-top:10px">
            <label style="margin:0">Article Body (Markdown / MDX)</label>
            <span id="wordCountBadge" class="pill">0 words · target 300–500</span>
          </div>
          <textarea id="artBody" oninput="updateWordCount()"></textarea>
          <div id="origMeta" class="mono" style="margin-top:8px"></div>
          <div class="row">
            <button class="btn navy" onclick="saveArticle('draft')">SAVE DRAFT</button>
            <button class="btn green" onclick="saveArticle('published')">PUBLISH ARTICLE</button>
          </div>
        </div>

        <div class="card split-pane">
          <div class="between" style="padding-bottom:10px;border-bottom:1px dashed var(--border)">
            <div class="row" style="margin:0">
              <button id="paneBtnFeeds" type="button" class="pill tab-btn active" onclick="setRightPane('feeds')">GLOBAL FEEDS</button>
              <button id="paneBtnCompare" type="button" class="pill tab-btn" onclick="setRightPane('compare')">SOURCE COMPARE (0)</button>
              <button id="paneBtnDossier" type="button" class="pill tab-btn" onclick="setRightPane('dossier')">FACT DOSSIER</button>
            </div>
            <button class="btn sm navy" onclick="loadFeeds()">REFRESH FEEDS</button>
          </div>

          <div class="split-scroll">
            <div id="paneFeeds">
              <div id="rssList" style="margin-top:10px">
                <div class="mono" style="opacity:.75;padding:12px 0">Click <strong>REFRESH FEEDS</strong> to pull stories from Bandcamp Daily, NPR Music, MusicRadar, Mixmag, Pitchfork, NME, and Rolling Stone.</div>
              </div>
            </div>

            <div id="paneCompare" style="display:none;padding-top:10px">
              <div id="sourceTabs" class="row" style="margin-top:0"></div>
              <div id="compareHeader" class="src-box" style="display:none">
                <div class="between">
                  <div style="min-width:0;flex:1">
                    <div id="cmpTitle" style="font-weight:800;font-size:15px"></div>
                    <div id="cmpMeta" class="mono" style="opacity:.72;margin-top:3px"></div>
                  </div>
                  <div class="row" style="margin:0">
                    <a id="cmpExtLink" class="btn sm ghost" href="#" target="_blank" rel="noopener noreferrer" style="text-decoration:none">ORIGINAL TAB ↗</a>
                  </div>
                </div>
                <input id="cmpFind" placeholder="Highlight a name, gear, date, or quote in this source..." oninput="renderActiveSource()" style="margin-top:10px;background:var(--white);padding:7px 10px;font-size:12px" />
              </div>
              <div id="cmpBody" class="src-box src-prose">
                <div class="mono" style="opacity:.75">Open any URL with <strong>OPEN ON SIDE</strong> or click <strong>READ ON SIDE</strong> on a feed story to compare source text alongside your draft.</div>
              </div>
            </div>

            <div id="paneDossier" style="display:none;padding-top:10px">
              <div id="dossierBody" class="src-box mono" style="white-space:pre-wrap;line-height:1.55">Run <strong>RESEARCH &amp; DRAFT</strong> to inspect the neutral multi-source Fact Dossier here.</div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- TAB 2: ARTICLES -->
    <section id="tab-articles" class="panel">
      <div class="card">
        <h2 style="margin-top:0">Saved Drafts &amp; Published Features</h2>
        <div id="articlesList">Loading...</div>
      </div>
    </section>

    <!-- TAB 3: SPOTIFY -->
    <section id="tab-spotify" class="panel">
      <div class="card">
        <h2 style="margin-top:0">Spotify Playlist Sync</h2>
        <p class="mono">Connect your official Spotify playlist to sync frontend rotation and fetch metadata via @spotify/web-api-ts-sdk (or keyless OEmbed).</p>
        <label>Spotify Playlist / Album URL</label>
        <input id="spotifyUrl" placeholder="https://open.spotify.com/playlist/..." />
        <div class="row">
          <button class="btn green" onclick="saveSpotify()">SAVE &amp; SYNC TO FRONTEND</button>
        </div>
        <div id="spotifyPreview" style="margin-top:14px"></div>
      </div>
    </section>

    <!-- TAB 4: INBOX -->
    <section id="tab-inbox" class="panel">
      <div class="card">
        <h2 style="margin-top:0">Musician Pitches &amp; Live Counts</h2>
        <div id="inboxList">Loading...</div>
      </div>
    </section>

    <!-- TAB 5: FREE APIS -->
    <section id="tab-apis" class="panel">
      <div class="card">
        <h2 style="margin-top:0">Free-Tier LLM Cascade &amp; Key Vault</h2>
        <p class="mono">Keyless gateways (<strong>Kilo AI</strong> &amp; <strong>Pollinations</strong>) run automatically out of the box. Cloudflare Workers AI activates natively on Cloudflare deploy (10k Neurons/day free). Optionally paste any free key below to save straight into <code>backend/.dev.vars</code>:</p>
        <div class="row" style="margin-bottom:14px">
          <select id="keyName" style="width:auto;min-width:220px">
            <option value="GEMINI_API_KEY">GEMINI_API_KEY (Google AI Studio)</option>
            <option value="GROQ_API_KEY">GROQ_API_KEY (GroqCloud)</option>
            <option value="OPENROUTER_API_KEY">OPENROUTER_API_KEY (OpenRouter :free)</option>
            <option value="TAVILY_API_KEY">TAVILY_API_KEY (1,000 searches/mo free)</option>
            <option value="BRAVE_API_KEY">BRAVE_API_KEY ($5/mo free)</option>
          </select>
          <input id="keyVal" type="password" placeholder="Paste optional free API key..." style="flex:1;min-width:200px" />
          <button class="btn green" onclick="saveProviderKey()">SAVE KEY</button>
        </div>
        <div id="providersList">Loading...</div>
      </div>
    </section>
  </main>

  <script>
    let currentDraft = null;
    let currentLeadSummary = '';
    let loadedSources = [];
    let activeSourceIdx = 0;
    let savedArticlesCache = [];
    let rssLeadsCache = [];

    function escHtml(s) {
      return String(s || '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
    }

    function updateWordCount() {
      const txt = (document.getElementById('artBody').value || '').trim();
      const words = txt ? txt.split(/\\s+/).filter(Boolean).length : 0;
      const badge = document.getElementById('wordCountBadge');
      badge.textContent = words + ' words · target 300–500';
      badge.className = 'pill ' + (words >= 300 && words <= 500 ? 'ok' : (words > 0 ? 'warn' : ''));
    }

    function showTab(name, btn) {
      document.querySelectorAll('.panel').forEach(p => p.classList.remove('active'));
      document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
      document.getElementById('tab-' + name).classList.add('active');
      if (btn) btn.classList.add('active');
      if (name === 'articles') loadArticles();
      if (name === 'inbox') loadInbox();
      if (name === 'apis') loadProviders();
      if (name === 'spotify') loadSettings();
    }

    function setRightPane(which) {
      document.getElementById('paneFeeds').style.display = which === 'feeds' ? 'block' : 'none';
      document.getElementById('paneCompare').style.display = which === 'compare' ? 'block' : 'none';
      document.getElementById('paneDossier').style.display = which === 'dossier' ? 'block' : 'none';
      document.getElementById('paneBtnFeeds').classList.toggle('active', which === 'feeds');
      document.getElementById('paneBtnCompare').classList.toggle('active', which === 'compare');
      document.getElementById('paneBtnDossier').classList.toggle('active', which === 'dossier');
    }

    function renderSourceTabs() {
      document.getElementById('paneBtnCompare').textContent = 'SOURCE COMPARE (' + loadedSources.length + ')';
      const box = document.getElementById('sourceTabs');
      box.innerHTML = loadedSources.map((s, idx) =>
        \`<button type="button" class="pill tab-btn \${idx === activeSourceIdx ? 'active' : ''}" onclick="selectSource(\${idx})">SOURCE \${idx + 1}: \${escHtml(s.domain || 'article')}</button>\`
      ).join('');
    }

    function highlightText(raw, query) {
      const text = String(raw || '');
      const q = (query || '').trim();
      if (!q || q.length < 2) return escHtml(text);
      const lowerText = text.toLowerCase();
      const lowerQ = q.toLowerCase();
      let out = '';
      let pos = 0;
      while (pos < text.length) {
        const idx = lowerText.indexOf(lowerQ, pos);
        if (idx < 0) {
          out += escHtml(text.slice(pos));
          break;
        }
        out += escHtml(text.slice(pos, idx)) + '<mark>' + escHtml(text.slice(idx, idx + q.length)) + '</mark>';
        pos = idx + q.length;
      }
      return out;
    }

    function renderActiveSource() {
      const hdr = document.getElementById('compareHeader');
      const bodyEl = document.getElementById('cmpBody');
      const src = loadedSources[activeSourceIdx];
      if (!src) {
        hdr.style.display = 'none';
        bodyEl.innerHTML = '<div class="mono" style="opacity:.75">No source loaded yet. Click <strong>OPEN ON SIDE</strong> or <strong>READ ON SIDE</strong> on any lead.</div>';
        return;
      }
      hdr.style.display = 'block';
      document.getElementById('cmpTitle').textContent = src.title || src.domain || 'Source Article';
      const words = (src.text || '').trim() ? src.text.trim().split(/\\s+/).length : 0;
      document.getElementById('cmpMeta').textContent = (src.domain || 'source') + ' · ' + words + ' extracted words';
      const ext = document.getElementById('cmpExtLink');
      ext.href = src.url || '#';
      ext.style.display = src.url ? 'inline-block' : 'none';

      if (!src.text || !src.text.trim()) {
        bodyEl.innerHTML = '<div class="mono">Automated text extraction returned empty for this site (likely paywalled or script-gated). Click <strong>ORIGINAL TAB ↗</strong> above to read the page directly side-by-side.</div>';
        return;
      }

      const query = document.getElementById('cmpFind').value || '';
      const blocks = src.text.split(String.fromCharCode(10) + String.fromCharCode(10)).map(b => b.trim()).filter(Boolean);
      bodyEl.innerHTML = blocks.map(block => {
        if (block.startsWith('#')) {
          return '<h4>' + highlightText(block.replace(/^#+\\s*/, ''), query) + '</h4>';
        }
        if (block.startsWith('>')) {
          return '<blockquote>' + highlightText(block.replace(/^>+\\s*/g, ''), query) + '</blockquote>';
        }
        return '<p>' + highlightText(block, query) + '</p>';
      }).join('');
    }

    function selectSource(idx) {
      activeSourceIdx = idx;
      renderSourceTabs();
      renderActiveSource();
    }

    async function loadSourceOnSide(url, fallbackTitle) {
      if (!url) return;
      setRightPane('compare');
      document.getElementById('compareHeader').style.display = 'block';
      document.getElementById('cmpTitle').textContent = fallbackTitle || 'Loading source article...';
      document.getElementById('cmpMeta').textContent = url;
      document.getElementById('cmpExtLink').href = url;
      document.getElementById('cmpBody').innerHTML = '<div class="mono">Fetching readable text from ' + escHtml(url) + '...</div>';

      const existingIdx = loadedSources.findIndex(s => s.url === url && s.text);
      if (existingIdx >= 0) {
        selectSource(existingIdx);
        return;
      }

      try {
        const r = await fetch('/api/sources/read?url=' + encodeURIComponent(url));
        const d = await r.json();
        if (!d.success || !d.source) {
          document.getElementById('cmpBody').innerHTML = '<div class="mono">Could not extract text: ' + escHtml(d.error || 'Unknown error') + '. Use <strong>ORIGINAL TAB ↗</strong> above.</div>';
          return;
        }
        const idx = loadedSources.findIndex(s => s.url === url);
        if (idx >= 0) {
          loadedSources[idx] = d.source;
          activeSourceIdx = idx;
        } else {
          loadedSources.unshift(d.source);
          activeSourceIdx = 0;
        }
        renderSourceTabs();
        renderActiveSource();
      } catch (e) {
        document.getElementById('cmpBody').innerHTML = '<div class="mono">Error fetching source article: ' + escHtml(e.message) + '</div>';
      }
    }

    function openSourceFromInput() {
      const url = document.getElementById('srcUrl').value.trim();
      if (!url) {
        alert('Paste a source article URL first or pick one from Global Feeds.');
        return;
      }
      loadSourceOnSide(url, document.getElementById('topic').value.trim());
    }

    async function loadFeeds() {
      setRightPane('feeds');
      const box = document.getElementById('rssList');
      box.innerHTML = '<div class="mono">Scanning Bandcamp Daily, NPR Music, MusicRadar, Mixmag, Pitchfork, NME, Rolling Stone...</div>';
      const r = await fetch('/api/feeds/music');
      const d = await r.json();
      rssLeadsCache = (d.leads || []).slice(0, 20);
      box.innerHTML = rssLeadsCache.map((l, idx) => \`
        <div class="list-item">
          <div class="between">
            <span class="pill">\${escHtml(l.source)}</span>
            <a class="mono" href="\${escHtml(l.url)}" target="_blank" rel="noopener noreferrer" style="opacity:.7">open tab ↗</a>
          </div>
          <div style="font-weight:700;margin:5px 0">\${escHtml(l.title)}</div>
          \${l.summary ? \`<div class="mono" style="opacity:.72;margin-bottom:7px">\${escHtml(l.summary.slice(0, 140))}...</div>\` : ''}
          <div class="row" style="margin-top:4px">
            <button type="button" class="btn sm" onclick="pickLead(\${idx}, true)">USE + COMPARE</button>
            <button type="button" class="btn sm navy" onclick="pickLead(\${idx}, false)">READ ON SIDE</button>
          </div>
        </div>\`).join('') || '<div class="mono">No leads fetched right now.</div>';
    }

    function pickLead(idx, fillEditor) {
      const l = rssLeadsCache[idx];
      if (!l) return;
      if (fillEditor) {
        document.getElementById('srcUrl').value = l.url || '';
        document.getElementById('topic').value = l.title || '';
        currentLeadSummary = l.summary || '';
      }
      loadSourceOnSide(l.url, l.title);
    }

    async function runAiWriter() {
      const st = document.getElementById('aiStatus');
      const btn = document.getElementById('aiRunBtn');
      btn.disabled = true;
      st.textContent = 'Researching global sources & drafting (300–500w)...';
      try {
        const r = await fetch('/api/ai/research-and-draft', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            sourceUrl: document.getElementById('srcUrl').value,
            topic: document.getElementById('topic').value,
            angle: document.getElementById('angle').value,
            leadSummary: currentLeadSummary
          })
        });
        const d = await r.json();
        if (!d.success) { st.textContent = 'Error: ' + d.error; return; }
        currentDraft = d.draft;
        document.getElementById('artTitle').value = d.draft.title || '';
        document.getElementById('artArtist').value = d.draft.artist || '';
        document.getElementById('artScore').value = d.draft.score || 8.5;
        document.getElementById('artExcerpt').value = d.draft.excerpt || '';
        document.getElementById('artBody').value = d.draft.bodyMdx || '';
        updateWordCount();
        document.getElementById('origMeta').textContent =
          'LLM: ' + d.draft.llmProvider + ' · Search: ' + d.searchMode + ' · Sources: ' + d.draft.sources.length + ' · Originality: ' + d.draft.originalityScore + '%';
        document.getElementById('dossierBody').textContent = d.dossier || 'No dossier captured.';

        if (Array.isArray(d.sourceDocs) && d.sourceDocs.length > 0) {
          loadedSources = d.sourceDocs;
          activeSourceIdx = 0;
          renderSourceTabs();
          renderActiveSource();
          setRightPane('compare');
        }
        st.textContent = 'Done!';
      } finally {
        btn.disabled = false;
      }
    }

    async function saveArticle(status) {
      const payload = {
        ...(currentDraft || {}),
        title: document.getElementById('artTitle').value || 'Untitled Feature',
        artist: document.getElementById('artArtist').value || 'Global Artist',
        score: Number(document.getElementById('artScore').value) || 8.5,
        excerpt: document.getElementById('artExcerpt').value || '',
        bodyMdx: document.getElementById('artBody').value || '',
        status
      };
      const r = await fetch('/api/articles', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const d = await r.json();
      alert(d.success ? ('Saved (' + status + ')! Local Sync: ' + d.syncedLocal + ' | GitHub: ' + (d.github && d.github.message)) : d.error);
    }

    async function loadArticles() {
      const r = await fetch('/api/articles');
      const d = await r.json();
      savedArticlesCache = d.articles || [];
      document.getElementById('articlesList').innerHTML = savedArticlesCache.map((a, idx) => \`
        <div class="list-item between">
          <div>
            <span class="pill \${a.status === 'published' ? 'ok' : 'warn'}">\${escHtml(a.status.toUpperCase())}</span>
            <strong>\${escHtml(a.title)}</strong> — \${escHtml(a.artist)} (\${escHtml(a.score)}/10)
            <div class="mono" style="opacity:.7">Originality: \${escHtml(a.originalityScore)}% · Sources: \${(a.sources || []).length} · \${escHtml(a.llmProvider)}</div>
          </div>
          <button type="button" class="btn sm navy" onclick="openSavedDraft(\${idx})">EDIT &amp; COMPARE</button>
        </div>\`).join('') || '<div class="mono">No drafts yet. Create one in AI Writer!</div>';
    }

    async function openSavedDraft(idx) {
      const a = savedArticlesCache[idx];
      if (!a) return;
      currentDraft = a;
      document.getElementById('artTitle').value = a.title || '';
      document.getElementById('artArtist').value = a.artist || '';
      document.getElementById('artScore').value = a.score || 8.5;
      document.getElementById('artExcerpt').value = a.excerpt || '';
      document.getElementById('artBody').value = a.bodyMdx || '';
      document.getElementById('srcUrl').value = (a.sources && a.sources[0] && a.sources[0].url) || '';
      updateWordCount();
      showTab('ai', document.querySelectorAll('.tab')[0]);
      if (a.sources && a.sources.length) {
        loadedSources = a.sources.map(s => ({ ...s, text: '' }));
        activeSourceIdx = 0;
        renderSourceTabs();
        await loadSourceOnSide(a.sources[0].url, a.sources[0].title);
      }
    }

    async function loadSettings() {
      const r = await fetch('/api/public/settings');
      const d = await r.json();
      document.getElementById('spotifyUrl').value = (d.settings && d.settings.spotifyPlaylistUrl) || '';
    }

    async function saveSpotify() {
      const url = document.getElementById('spotifyUrl').value;
      const r = await fetch('/api/settings/spotify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url })
      });
      const d = await r.json();
      document.getElementById('spotifyPreview').innerHTML = d.success
        ? '<div class="mono">✓ Saved! Synced to frontend: ' + d.localSynced + '. ' + (d.metadata ? 'Title: ' + escHtml(d.metadata.title) + ' (' + escHtml(d.metadata.source) + ')' : '') + '</div>'
        : '<div class="mono">' + escHtml(d.error) + '</div>';
    }

    async function loadInbox() {
      const r = await fetch('/api/inbox');
      const d = await r.json();
      document.getElementById('inboxList').innerHTML = (d.submissions || []).map(s => \`
        <div class="list-item">
          <span class="pill">\${escHtml(s.format)}</span> <strong>\${escHtml(s.artist)} — \${escHtml(s.title)}</strong>
          <div class="mono">\${escHtml(s.city)} · \${escHtml(s.link)}</div>
        </div>\`).join('') || '<div class="mono">No incoming artist pitches yet.</div>';
    }

    async function loadProviders() {
      const r = await fetch('/api/providers');
      const d = await r.json();
      document.getElementById('providersList').innerHTML = (d.llmProviders || []).map(p => \`
        <div class="list-item">
          <span class="pill \${p.configured ? (p.exhausted ? 'warn' : 'ok') : ''}">\${p.configured ? (p.exhausted ? 'QUOTA HIT' : (p.keyless ? 'KEYLESS READY' : 'READY')) : 'OPTIONAL'}</span>
          <strong>\${escHtml(p.name)}</strong> (<code>\${escHtml(p.model)}</code>)
          <div class="mono">\${escHtml(p.freeTierLimit)} · Calls today: \${escHtml(p.callsToday)}\${p.lastError ? ' · Last note: ' + escHtml(p.lastError) : ''}</div>
        </div>\`).join('');
    }

    async function saveProviderKey() {
      const k = document.getElementById('keyName').value;
      const v = document.getElementById('keyVal').value.trim();
      if (!v) return;
      const r = await fetch('/api/providers/keys', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ [k]: v })
      });
      const d = await r.json();
      if (d.success) {
        document.getElementById('keyVal').value = '';
        await loadProviders();
      }
    }

    loadFeeds();
  </script>
</body>
</html>`;
