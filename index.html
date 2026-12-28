<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
  <title>منصة أثر للروايات - Athar Novels App</title>
  <meta name="color-scheme" content="dark" />
  <meta name="theme-color" content="#000000" />
  <meta name="apple-mobile-web-app-capable" content="yes" />
  <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
  <meta name="apple-mobile-web-app-title" content="أَثَر" />
  <script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/dist/umd/supabase.js"></script>
  <link rel="manifest" href="./manifest.json" />
  <link rel="apple-touch-icon" href="./icon-192.png" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Amiri:ital,wght@0,400;0,700;1,400&family=Cairo:wght@400;600;700&display=swap" rel="stylesheet" />
  <style>
    :root {
      --bg-deep: #000000; --bg-panel: #050505; --bg-card: #0e0e0e;
      --accent-primary: #bdbdbd; --accent-secondary: #8a8a8a;
      --silver: #e0e0e0; --silver-muted: #9a9a9a;
      --gold: #d9d9d9; --gold-bright: #ffffff;
      --border-ornate: rgba(255, 255, 255, 0.18);
      --text-main: #f2f2f2; --text-sub: #b8b8b8;
      --btn-gold-bg: linear-gradient(135deg, #f5f5f5, #b8b8b8); --btn-gold-text: #111111;
      --btn-sec-bg: #161616; --btn-sec-text: #f2f2f2;
      --watermark-color: #bbbbbb;
    }

    body.theme-day-silver {
      --bg-deep: #f2f5fa;
      --bg-panel: #ffffff;
      --bg-card: #f8faff;
      --accent-primary: #9aa7bd;
      --accent-secondary: #68768f;
      --silver: #5a677d;
      --silver-muted: #6c7991;
      --gold: #8fa1bd;
      --gold-bright: #2b3548;
      --border-ornate: rgba(130, 148, 178, 0.45);
      --text-main: #1b2230;
      --text-sub: #475569;
      --btn-gold-bg: linear-gradient(135deg, #ffffff, #dce3ef);
      --btn-gold-text: #1b2230;
      --btn-sec-bg: linear-gradient(135deg, #f4f7fc, #e2e8f2);
      --btn-sec-text: #1f293a;
      --watermark-color: #7c8ca6;
    }

    body.theme-reading-comfort {
      --bg-deep: #ebe3d3;
      --bg-panel: #f4ede0;
      --bg-card: #faf5eb;
      --accent-primary: #8c6d46;
      --accent-secondary: #6e5536;
      --silver: #5e4b34;
      --silver-muted: #756046;
      --gold: #9a7748;
      --gold-bright: #3b2d1e;
      --border-ornate: rgba(140, 109, 70, 0.26);
      --text-main: #2a2219;
      --text-sub: #544636;
      --btn-gold-bg: linear-gradient(135deg, #d8c3a3, #c4aa84);
      --btn-gold-text: #241c13;
      --btn-sec-bg: #efe5d5;
      --btn-sec-text: #2e241a;
      --watermark-color: #8c6d46;
    }

    * { box-sizing: border-box; margin: 0; padding: 0; }

    body {
      font-family: 'Cairo', sans-serif;
      background: radial-gradient(circle at top, var(--bg-panel), var(--bg-deep) 78%);
      color: var(--text-main);
      min-height: 100vh;
      line-height: 1.75;
      overflow-x: hidden;
      transition: background 0.25s ease, color 0.25s ease;
    }

    .ornate-frame {
      position: fixed;
      inset: 8px;
      border: 1px solid var(--border-ornate);
      pointer-events: none;
      z-index: 5;
      border-radius: 16px;
    }

    .container {
      max-width: 1060px;
      margin: 0 auto;
      padding: 20px 16px 80px;
      position: relative;
      z-index: 10;
    }

    #splash-screen {
      min-height: 92vh;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      text-align: center;
      padding: 28px 18px;
      gap: 18px;
    }

    .splash-title {
      font-family: 'Amiri', serif;
      font-size: clamp(2.4rem, 6vw, 3.6rem);
      color: var(--gold-bright);
      letter-spacing: 1px;
      text-shadow: 0 2px 14px rgba(0, 0, 0, 0.14);
    }

    .splash-quote {
      font-family: 'Amiri', serif;
      font-size: clamp(1.25rem, 3.4vw, 1.8rem);
      color: var(--text-sub);
      max-width: 660px;
      padding: 14px 22px;
      border-top: 1px solid var(--border-ornate);
      border-bottom: 1px solid var(--border-ornate);
      background: var(--bg-card);
      border-radius: 12px;
    }

    header {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      padding: 14px 20px;
      background: var(--bg-panel);
      border: 1px solid var(--border-ornate);
      border-radius: 16px;
      margin-bottom: 22px;
      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
    }

    .brand { display: flex; align-items: center; gap: 12px; cursor: pointer; }
    .brand-name { font-family: 'Amiri', serif; font-size: 1.85rem; font-weight: 700; color: var(--gold-bright); }
    .brand-tag { font-size: 0.78rem; color: var(--silver-muted); }

    .nav-tabs, .mode-switcher { display: flex; flex-wrap: wrap; gap: 8px; }

    .btn {
      font-family: 'Cairo', sans-serif;
      border: 1px solid var(--border-ornate);
      background: var(--bg-card);
      color: var(--text-main);
      padding: 9px 15px;
      border-radius: 10px;
      cursor: pointer;
      font-size: 0.9rem;
      font-weight: 600;
      transition: all 0.2s ease;
    }

    .btn:hover { border-color: var(--accent-primary); transform: translateY(-1px); }
    .btn-gold { background: var(--btn-gold-bg); color: var(--btn-gold-text); border: 1px solid var(--border-ornate); font-weight: 700; }
    .btn-purple { background: var(--btn-sec-bg); color: var(--btn-sec-text); border: 1px solid var(--border-ornate); }
    .btn-approve { background: linear-gradient(135deg, #2d6a4f, #40916c); color: #ffffff; border: 1px solid rgba(255, 255, 255, 0.35); }
    .btn-reject { background: rgba(127, 29, 29, 0.25); color: var(--text-main); border: 1px solid rgba(185, 28, 28, 0.45); }
    .btn-active, .mode-btn.active-mode { outline: 2px solid var(--gold); box-shadow: 0 0 0 2px rgba(140, 109, 70, 0.18); }

    .section { display: none; }
    .section.active { display: block; }

    .card {
      background: var(--bg-panel);
      border: 1px solid var(--border-ornate);
      border-radius: 16px;
      padding: 22px;
      margin-bottom: 18px;
      box-shadow: 0 6px 20px rgba(0, 0, 0, 0.09);
    }

    h2 { font-family: 'Amiri', serif; font-size: 1.75rem; color: var(--gold-bright); margin-bottom: 10px; }
    h3 { font-family: 'Amiri', serif; font-size: 1.35rem; color: var(--text-main); margin-bottom: 8px; }
    p, label { color: var(--text-sub); font-size: 0.95rem; }

    input, textarea, select {
      width: 100%;
      font-family: 'Cairo', sans-serif;
      background: var(--bg-card);
      color: var(--text-main);
      border: 1px solid var(--border-ornate);
      border-radius: 10px;
      padding: 11px 14px;
      margin-top: 6px;
      margin-bottom: 14px;
      font-size: 0.95rem;
    }

    textarea { min-height: 200px; resize: vertical; }

    .grid-2 { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 16px; }

    .novel-item {
      background: var(--bg-card);
      border: 1px solid var(--border-ornate);
      border-radius: 14px;
      padding: 18px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      gap: 14px;
    }

    .badge {
      display: inline-block;
      font-size: 0.78rem;
      padding: 3px 10px;
      border-radius: 999px;
      background: var(--bg-panel);
      color: var(--text-main);
      border: 1px solid var(--border-ornate);
      margin-bottom: 8px;
    }

    .parrot-box { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 10px; }
    .parrot-svg { width: 190px; height: 190px; filter: drop-shadow(0 8px 18px rgba(0, 0, 0, 0.16)); }
    .parrot-svg.large { width: 240px; height: 240px; }

    @keyframes waveWing {
      0%, 100% { transform: rotate(0deg); }
      25% { transform: rotate(-28deg); }
      50% { transform: rotate(8deg); }
      75% { transform: rotate(-24deg); }
    }

    @keyframes floatParrot {
      0%, 100% { transform: translateY(0px); }
      50% { transform: translateY(-7px); }
    }

    .parrot-wing-wave { transform-box: fill-box; transform-origin: 20% 25%; animation: waveWing 1.8s ease-in-out infinite; }
    .parrot-float { animation: floatParrot 3.2s ease-in-out infinite; }

    .reader-stage {
      position: relative;
      background: var(--bg-card);
      border: 1px solid var(--border-ornate);
      border-radius: 16px;
      padding: 28px 22px;
      overflow: hidden;
    }

    .reader-protected { -webkit-user-select: none; -moz-user-select: none; -ms-user-select: none; user-select: none; -webkit-touch-callout: none; }
    .reader-protected.author-unlocked { -webkit-user-select: text; -moz-user-select: text; -ms-user-select: text; user-select: text; -webkit-touch-callout: default; }

    .chapter-body { font-family: 'Amiri', serif; font-size: 1.35rem; line-height: 2.2; color: var(--text-main); position: relative; z-index: 3; white-space: pre-line; }
    body.theme-reading-comfort .chapter-body { font-size: 1.42rem; line-height: 2.3; max-width: 68ch; margin: 0 auto; }

    .watermark-layer { position: absolute; inset: 0; pointer-events: none; z-index: 4; opacity: 0.16; background-repeat: repeat; }

    .preview-box {
      background: var(--bg-panel);
      border: 1px solid var(--border-ornate);
      border-radius: 12px;
      padding: 14px;
      max-height: 220px;
      overflow-y: auto;
      font-family: 'Amiri', serif;
      font-size: 1.1rem;
      line-height: 1.9;
      color: var(--text-main);
      white-space: pre-line;
    }

    .toast {
      position: fixed;
      bottom: 20px;
      left: 50%;
      transform: translateX(-50%);
      background: var(--bg-panel);
      color: var(--text-main);
      border: 1px solid var(--gold);
      padding: 10px 20px;
      border-radius: 12px;
      font-size: 0.9rem;
      z-index: 9999;
      display: none;
      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.25);
    }

    .writer-banner {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: center;
      gap: 18px;
      padding: 18px;
      border-radius: 14px;
      background: var(--bg-card);
      border: 1px solid var(--border-ornate);
      margin-bottom: 20px;
      text-align: center;
    }

    .writer-cta-text { font-family: 'Amiri', serif; font-size: 1.55rem; color: var(--gold-bright); }

    footer {
      text-align: center;
      color: var(--silver-muted);
      font-size: 0.85rem;
      margin-top: 32px;
      padding-top: 14px;
      border-top: 1px solid var(--border-ornate);
    }
  </style>
<style>
    header { position: sticky; top: 0; z-index: 50; flex-wrap: nowrap; padding: 8px 16px; margin-bottom: 14px; gap: 16px; border-radius: 14px; }
    .brand-name { font-size: 2.6rem; line-height: 1; }
    .brand { flex: 0 0 auto; margin-inline-end: 22px; padding-inline-end: 26px; border-inline-end: 1px solid var(--border-ornate); }
    header .nav-tabs { flex: 1; flex-wrap: nowrap; overflow-x: auto; scrollbar-width: none; gap: 6px; }
    header .nav-tabs::-webkit-scrollbar { display: none; }
    header .nav-tabs .btn, #settings-btn { padding: 5px 11px; font-size: .8rem; white-space: nowrap; flex: 0 0 auto; }
    [data-owner] { display: none; }
    body.is-owner [data-owner] { display: inline-block; }
  </style>
<link href="https://fonts.googleapis.com/css2?family=Tajawal:wght@400;500;700&family=Noto+Naskh+Arabic:wght@400;600&family=Scheherazade+New:wght@400;600&family=El+Messiri:wght@400;600&display=swap" rel="stylesheet">
  <style>
    body.theme-navy {
      --bg-deep: #0c1630; --bg-panel: #132142; --bg-card: #1a2b52;
      --accent-primary: #e6d5b8; --accent-secondary: #c9b28c;
      --silver: #efe3cc; --silver-muted: #c3b393;
      --gold: #d9c29a; --gold-bright: #f3e6cc;
      --border-ornate: rgba(230, 213, 184, 0.28);
      --text-main: #f4ead8; --text-sub: #d8c8a8;
      --btn-gold-bg: linear-gradient(135deg, #eadbbd, #cdb58a); --btn-gold-text: #0c1630;
      --btn-sec-bg: #22355f; --btn-sec-text: #f4ead8;
      --watermark-color: #e6d5b8;
    }
    body.theme-black {
      --bg-deep: #000000; --bg-panel: #050505; --bg-card: #0e0e0e;
      --accent-primary: #bdbdbd; --accent-secondary: #8a8a8a;
      --silver: #e0e0e0; --silver-muted: #9a9a9a;
      --gold: #d9d9d9; --gold-bright: #ffffff;
      --border-ornate: rgba(255, 255, 255, 0.18);
      --text-main: #f2f2f2; --text-sub: #b8b8b8;
      --btn-gold-bg: linear-gradient(135deg, #f5f5f5, #b8b8b8); --btn-gold-text: #111111;
      --btn-sec-bg: #161616; --btn-sec-text: #f2f2f2;
      --watermark-color: #bbbbbb;
    }
    body, button, input, textarea, select { font-family: var(--site-font, 'Cairo', sans-serif); }
    #reader-content p.para { margin: 0 0 1em; position: relative; padding-left: 40px; font-size: inherit; font-family: inherit; line-height: inherit; }
    body.f-site *:not(.brand-name):not(svg):not(svg *) { font-family: var(--site-font) !important; }
    body.f-read #reader-content, body.f-read #reader-content * { font-family: var(--reader-font) !important; }
    body.f-size #reader-content, body.f-size #reader-content p.para { font-size: var(--reader-size) !important; }
    .pbubble { position: absolute; left: 0; top: 2px; border: none; background: transparent; color: var(--gold); opacity: .5; font-size: .8rem; line-height: 1.4; cursor: pointer; padding: 2px 4px; }
    .pbubble.has { opacity: 1; font-weight: 700; }
    .pc { margin: -4px 0 16px; padding: 10px; border: 1px solid var(--border-ornate); border-radius: 10px; background: var(--bg-card); font-size: .9rem; line-height: 1.7; white-space: normal; font-family: var(--site-font, 'Cairo', sans-serif); }
    .pc textarea, .pc input { -webkit-user-select: text; user-select: text; width: 100%; }
    header .nav-tabs { gap: 2px; align-items: center; }
    header .nav-tabs .btn.nav-ic { position: relative; width: 42px; height: 44px; padding: 0; border: none; background: transparent; box-shadow: none; color: var(--silver-muted); display: inline-flex; align-items: center; justify-content: center; border-radius: 8px; }
    header .nav-tabs .btn.nav-ic:hover { color: var(--gold); }
    header .nav-tabs .btn.nav-ic svg { width: 26px; height: 26px; fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; }
    header .nav-tabs .btn.nav-ic.btn-active { color: var(--gold); background: transparent; box-shadow: none; }
    header .nav-tabs .btn.nav-ic.btn-active::after { content: ''; position: absolute; bottom: 0; left: 8px; right: 8px; height: 3px; border-radius: 2px; background: var(--gold); }
    .nav-badge { position: absolute; top: 2px; right: 2px; min-width: 18px; height: 18px; padding: 0 4px; border-radius: 9px; background: var(--gold); color: #111; font-size: .7rem; font-weight: 700; display: flex; align-items: center; justify-content: center; }
    .nav-badge.zero { display: none; }
    @media (max-width: 520px) { .brand-name { font-size: 2rem; } .brand { margin-inline-end: 8px; padding-inline-end: 12px; } header { padding: 6px 10px; gap: 8px; } header .nav-tabs .btn.nav-ic { width: 36px; } }
    #writer-form input[type=text], #writer-form select, #writer-form textarea, #chapter-modal input, #chapter-modal textarea { border-radius: 18px; padding: 14px 16px; font-size: 1.05rem; background: var(--bg-card); border: 1px solid var(--border-ornate); color: var(--text-main); width: 100%; box-sizing: border-box; }
    #chapter-modal { background: var(--bg-deep) !important; padding: 0 !important; }
    #chapter-modal > .card { border: none; background: transparent; box-shadow: none; max-width: none !important; width: 100%; margin: 0 !important; padding: 16px; }
    #chapter-modal h2 { color: var(--gold); }
    .ed-wrap { margin: 6px 0 12px; }
    .ed-bar { display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 6px; margin-bottom: 6px; }
    .ed-bar button { border: 1px solid var(--border-ornate); background: transparent; color: var(--text-main); border-radius: 12px; padding: 4px 11px; font-size: .9rem; cursor: pointer; }
    .ed-bar .ed-full { border-radius: 999px; border-color: var(--gold); color: var(--gold-bright); padding: 5px 16px; }
    .ed-tools { display: inline-flex; gap: 4px; }
    .ed-live { display: none; max-height: 30vh; overflow: auto; margin-top: 6px; padding: 8px 12px; border: 1px dashed var(--border-ornate); border-radius: 12px; }
    .ed-live::before { content: 'شكل الكتابة للقارئ'; font-size: .8rem; color: var(--text-sub); }
    .ed-live strong, #reader-content strong, #ed-preview-body strong { font-weight: 800; }
    .ed-count { font-size: .8rem; color: var(--text-sub); }
    .ed-area { min-height: 58vh; line-height: 2; resize: vertical; }
    .ed-wrap.ed-fs { position: fixed; inset: 0; z-index: 9999; background: var(--bg-deep); padding: 12px; display: flex; flex-direction: column; margin: 0; }
    .ed-wrap.ed-fs .ed-area { flex: 1; min-height: 0; resize: none; }
    #reader-content p.para.quote { border-right: 3px solid var(--gold); padding-right: 12px; font-style: italic; opacity: .92; }
    #reader-content p.para.center { text-align: center; padding-left: 0; }
    hr.scene { border: none; text-align: center; margin: 1.2em 0; }
    hr.scene::after { content: '✦ ✦ ✦'; color: var(--gold); letter-spacing: 6px; }
    .chimg { max-width: 100%; border-radius: 8px; display: block; margin: 12px auto; }
    body.cloud #tab-writer .writer-banner, body.cloud #story-form-view .card > h2 { display: none; }
    .st-head, .sf-bar { display: flex; align-items: center; justify-content: space-between; gap: 8px; margin: 6px 0 12px; }
    .st-tab { display: inline-block; padding: 6px 4px; border-bottom: 3px solid var(--gold); font-weight: 700; margin-bottom: 14px; }
    .st-meta { font-size: .8rem; color: var(--text-sub); margin: 4px 0 8px; }
    .story-ch { padding: 8px 2px; border-bottom: 1px solid #8884; font-size: .95rem; }
    .story-add { display: block; width: 100%; text-align: center; padding: 10px; border: 1px dashed var(--gold); border-radius: 12px; color: var(--gold-bright); cursor: pointer; margin-top: 10px; background: transparent; font-size: 1rem; }
    .st-empty { text-align: center; padding: 34px 16px; }
    .sf-sec { border-bottom: 3px solid var(--gold); display: inline-block; padding-bottom: 4px; margin: 6px 0 12px; }
    .sf-grid { display: grid; grid-template-columns: 1fr 180px; gap: 16px; align-items: start; }
    .cover-box { background: var(--bg-card); border: 1px dashed var(--border-ornate); border-radius: 12px; aspect-ratio: 2 / 3; display: flex; align-items: center; justify-content: center; cursor: pointer; color: var(--text-sub); background-size: cover; background-position: center; text-align: center; }
    @media (max-width: 600px) { .sf-grid { grid-template-columns: 1fr; } .sf-cover { order: -1; max-width: 160px; } }
    #profile-box { margin-top: 12px; }
    .pf-cover { position: relative; height: 190px; border-radius: 14px 14px 0 0; background: var(--bg-card) center / cover no-repeat; }
    .pf-camera { position: absolute; top: 8px; right: 8px; }
    .pf-head { margin-top: -50px; text-align: center; position: relative; }
    .pf-av { display: inline-block; border: 3px solid var(--bg-deep); border-radius: 50%; background: var(--bg-deep); }
    .pf-head h2 { margin: 6px 0 0; }
    .pf-handle { font-size: .85rem; color: var(--text-sub); }
    .pf-stats { display: flex; justify-content: center; gap: 26px; margin: 10px 0; font-size: .85rem; }
    .pf-stats b { display: block; font-size: 1.1rem; }
    .pf-tabs { display: flex; align-items: center; gap: 22px; border-bottom: 1px solid var(--border-ornate); margin-top: 8px; padding: 0 6px; }
    .pf-tab { padding: 10px 4px; cursor: pointer; color: var(--text-sub); border-bottom: 3px solid transparent; }
    .pf-tab.on { color: var(--text-main); border-bottom-color: var(--gold); font-weight: 700; }
    .pf-menu { display: inline-block; position: relative; }
    .pf-menu summary { list-style: none; cursor: pointer; border: 1px solid var(--border-ornate); border-radius: 10px; padding: 3px 12px; }
    .pf-menu > div { position: absolute; top: 115%; left: 0; z-index: 30; background: var(--bg-card); border: 1px solid var(--border-ornate); border-radius: 10px; padding: 8px; display: flex; flex-direction: column; gap: 6px; min-width: 160px; }
    .pf-body { display: grid; grid-template-columns: 300px 1fr; gap: 16px; margin-top: 16px; align-items: start; }
    @media (max-width: 760px) { .pf-body { grid-template-columns: 1fr; } }
    .pf-work { display: flex; gap: 12px; padding: 10px 0; border-bottom: 1px solid #8884; }
    .pf-wc { width: 88px; height: 128px; object-fit: cover; border-radius: 6px; background: var(--bg-card); flex: 0 0 auto; }
    .pf-avs { display: flex; gap: 6px; flex-wrap: wrap; align-items: center; }
    .pf-more { width: 38px; height: 38px; border-radius: 50%; background: var(--gold); color: #111; display: inline-flex; align-items: center; justify-content: center; font-size: .8rem; font-weight: 700; cursor: pointer; }
    .pf-covers { display: flex; gap: 6px; margin: 6px 0 12px; }
    .pf-covers img, .pf-covers div { width: 56px; height: 82px; object-fit: cover; border-radius: 5px; background: var(--bg-card); }
    header .nav-tabs .btn.nav-ic[data-owner] { display: none; }
    body.is-owner header .nav-tabs .btn.nav-ic[data-owner] { display: inline-flex; }
    .vbadge { display: inline-flex; align-items: center; justify-content: center; width: 16px; height: 16px; border-radius: 50%; background: #b794f6; color: #241043; font-size: .65rem; font-weight: 700; margin-inline-start: 4px; vertical-align: middle; }
    body .home-h { margin: 18px 0 10px; }
    .hrow { display: flex; gap: 12px; overflow-x: auto; padding-bottom: 8px; scrollbar-width: thin; overscroll-behavior-x: contain; -webkit-overflow-scrolling: touch; }
    .hitem { flex: 0 0 150px; cursor: pointer; text-align: center; }
    .hcover { position: relative; aspect-ratio: 2 / 3; border-radius: 12px; background: var(--bg-card) center / cover no-repeat; border: 1px solid var(--border-ornate); display: flex; align-items: center; justify-content: center; overflow: hidden; }
    .hcover.empty span { padding: 10px; font-family: 'Amiri', serif; font-size: 1.1rem; font-weight: 700; }
    .hnew { position: absolute; top: 6px; right: 6px; background: var(--gold); color: #111; font-size: .65rem; font-style: normal; padding: 2px 6px; border-radius: 8px; font-weight: 700; }
    .hname { display: inline-block; margin-top: 8px; padding: 3px 12px; border-radius: 999px; background: var(--bg-card); font-weight: 700; font-size: .9rem; max-width: 100%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .hviews { font-size: .8rem; color: var(--text-sub); margin-top: 4px; }
    @media (max-width: 520px) { .hitem { flex-basis: 118px; } }
    .sw-row { background: var(--bg-card); border: 1px solid var(--border-ornate); border-radius: 14px; padding: 14px; margin-bottom: 12px; display: flex; flex-wrap: wrap; gap: 12px; justify-content: space-between; align-items: flex-start; }
    .sw-main { display: flex; gap: 12px; flex: 1 1 280px; }
    .sw-sub { color: #12b5b0; font-weight: 700; font-size: .9rem; margin: 4px 0; }
    .sw-actions { display: flex; gap: 6px; flex-wrap: wrap; align-items: center; }
    .sw-menu { position: relative; display: inline-block; }
    .sw-menu > summary { list-style: none; cursor: pointer; }
    .sw-menu > div { position: absolute; top: 112%; right: 0; z-index: 30; background: var(--bg-card); border: 1px solid var(--border-ornate); border-radius: 10px; padding: 8px; display: flex; flex-direction: column; gap: 6px; min-width: 170px; }
    .sw-chs { flex: 1 1 100%; }
    .sw-chrow { display: flex; justify-content: space-between; align-items: center; gap: 8px; padding: 7px 2px; border-bottom: 1px solid #8884; font-size: .95rem; }
    .contact-link { text-align: center; margin: 28px 0 0; font-size: .8rem; }
    .contact-link a { color: var(--silver-muted); text-decoration: underline; cursor: pointer; }
    .contact-link + footer { margin-top: 8px; }
    .legal-body { line-height: 2; font-size: 1rem; }
    .legal-body h1 { text-align: center; color: var(--gold); margin: 10px 0 14px; }
    .legal-body h2 { margin: 26px 0 8px; color: var(--gold); }
    .legal-body h3 { margin: 18px 0 6px; }
    .legal-body ul, .legal-body ol { padding-inline-start: 22px; margin: 6px 0 10px; }
    .legal-body li { margin: 4px 0; }
    .legal-body hr { border: none; border-top: 1px solid var(--border-ornate); margin: 20px 0; }
    body .pf-hero { position: relative; border-radius: 14px; padding: 10px 12px 18px; text-align: center; color: #fff; background-size: cover; background-position: center; min-height: 300px; }
    .pf-top { display: flex; justify-content: space-between; align-items: flex-start; min-height: 40px; }
    .pf-hero .pf-menu summary { background: rgba(0, 0, 0, .5); color: #fff; border: none; border-radius: 50%; width: 38px; height: 38px; display: flex; align-items: center; justify-content: center; font-size: 1.4rem; }
    .pf-hero h2, .pf-hero .pf-handle, .pf-hero .pf-stats { color: #fff; text-shadow: 0 1px 5px rgba(0, 0, 0, .8); }
    .pf-hero .pf-av { border-color: rgba(255, 255, 255, .85); background: transparent; }
    .pf-hero .pf-stats span { cursor: pointer; }
    .pf-follow { display: block; margin: 12px auto 6px; min-width: 210px; padding: 11px 26px; border-radius: 8px; border: 1px solid rgba(255, 255, 255, .55); background: var(--btn-gold-bg); color: var(--btn-gold-text); font-weight: 700; font-size: 1rem; cursor: pointer; font-family: inherit; }
    .pf-follow.on { background: #2fa89a; color: #fff; border-color: #4cc3b4; }
    #settings-modal, #contact-modal { overflow-y: auto; align-items: flex-start !important; }
    #settings-modal > .card, #contact-modal > .card { margin: auto !important; }
    #reader-size { accent-color: var(--gold); }
    #tab-reader > .card { border: none; background: transparent; box-shadow: none; padding: 4px 0; }
    #tab-reader .reader-stage { border: none; background: transparent; box-shadow: none; border-radius: 0; padding: 8px 2px; }
    /* زر الثلاث نقاط: أعلى يسار الغلاف، وقائمته على يمينه */
    .pf-hero .pf-menu { position: absolute; top: 10px; left: 12px; z-index: 30; }
    .pf-hero .pf-share { position: absolute; top: 10px; left: 12px; z-index: 20; width: 38px; height: 38px; border: none; border-radius: 50%; background: rgba(0,0,0,.5); color: #fff; display: flex; align-items: center; justify-content: center; cursor: pointer; }
    .pf-hero .pf-menu ~ .pf-share { left: 58px; }
    .pf-hero .pf-menu > div { top: 0; left: calc(100% + 8px); right: auto; }
    .st-ring { display: inline-flex; padding: 3px; border: 3px solid #25d366; border-radius: 50%; cursor: pointer; }
    .st-ring.seen { border-color: #8886; }
    /* صفحة الفصل: العنوان ثم اسم الفصل ثم النص، والتنقل تحت فقط */
    #reader-meta, #chapter-nav { display: none !important; }
    div:has(> #reader-title) { width: 100%; text-align: center; padding: 0 48px; }
    #ch-menu { position: absolute; top: 4px; right: 0; width: 44px; height: 44px; border: 1px solid var(--border-ornate); border-radius: 10px; background: var(--bg-card); color: var(--text-main); font-size: 1.5rem; line-height: 1; cursor: pointer; }
    #chapter-list { position: fixed; top: 0; right: 0; bottom: 0; width: min(78%, 340px); margin: 0; padding: 0 0 30px; overflow-y: auto; z-index: 9990; border: none; border-radius: 0; background: var(--bg-panel); box-shadow: 0 0 0 100vmax rgba(0,0,0,.55); }
    .cl-head { display: flex; flex-direction: column; align-items: center; gap: 12px; text-align: center; padding: 28px 22px 24px; border-bottom: 1px solid var(--border-ornate); margin-bottom: 8px; color: var(--text-main); }
    .cl-head h3 { margin: 6px 0 0; }
    .cl-cover { width: 62%; max-width: 180px; aspect-ratio: 2/3; flex: none; border: 1px solid var(--border-ornate); background: var(--bg-card) center/cover; display: flex; align-items: center; justify-content: center; cursor: pointer; }
    .cl-lib { width: 100%; margin-top: 4px; border: 1px solid var(--border-ornate); border-radius: 999px; background: var(--text-main); color: var(--bg-deep); font: inherit; font-weight: 700; padding: 13px 8px; cursor: pointer; }
    .cl-item { display: block; width: 100%; direction: ltr; text-align: left; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; background: none; border: none; color: var(--text-main); font: inherit; padding: 15px 22px; cursor: pointer; }
    .cl-item.on { font-weight: 700; color: #f26b3a; }
    /* تثبيت الألوان على كل الأجهزة: نخبر المتصفح بنوع كل وضع حتى لا يعدّله */
    :root { color-scheme: dark; }
    :root.light-mode { color-scheme: only light; }
  </style>
  <style>
    :root { --chat-bg: url('data:image/jpeg;base64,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'); }
    .wa-list { background: none; }
    #msg-list .wa-list .sw-row, #msg-list .wa-list .card { background: rgba(11,20,26,.85); border: 0; color: #e9edef; margin-bottom: 8px; }
    .wa-list .st-meta { color: #aebac1; }
    .wa-chat { position: fixed; inset: 0; z-index: 60; display: flex; flex-direction: column; background: #0b141a var(--chat-bg) center / cover; color: #e9edef; }
    .wa-head { display: flex; align-items: center; gap: 10px; padding: calc(10px + env(safe-area-inset-top, 0px)) 12px 10px; background: #0b141a; }
    .wa-head button { background: none; border: 0; color: #e9edef; font-size: 1.5rem; cursor: pointer; padding: 4px 8px; }
    #chat-body { flex: 1; min-height: 0; overflow-y: auto; overscroll-behavior: contain; display: flex; flex-direction: column; gap: 6px; padding: 12px; }
    .wa-msg { max-width: 80%; flex: none; border-radius: 12px; padding: 6px 12px; background: #202c33; align-self: flex-end; }
    .wa-msg.me { background: #005c4b; align-self: flex-start; }
    .wa-msg .st-meta { color: #aebac1; }
    .wa-day { align-self: center; flex: none; background: #111b21; color: #aebac1; border-radius: 8px; padding: 3px 12px; font-size: .8rem; }
    .wa-bar { display: flex; align-items: center; gap: 8px; padding: 8px 10px calc(8px + env(safe-area-inset-bottom, 0px)); }
    .wa-bar input#chat-text { flex: 1; min-width: 0; margin: 0; border: 0; border-radius: 999px; padding: 13px 18px; background: #202c33; color: #e9edef; }
    .wa-send { width: 48px; height: 48px; flex: none; border: 0; border-radius: 50%; background: #25d366; color: #0b141a; cursor: pointer; display: flex; align-items: center; justify-content: center; }
    .wa-send svg { width: 24px; height: 24px; fill: currentColor; transform: scaleX(-1); }
  </style>
</head>
<body>
  <div class="ornate-frame"></div>
  <div id="toast" class="toast"></div>
  <div id="delacc-modal" style="display:none;position:fixed;inset:0;z-index:9999;background:rgba(0,0,0,.75);align-items:center;justify-content:center;padding:16px">
    <form id="delacc-form" class="card" style="max-width:420px;width:100%;margin:0" onsubmit="event.preventDefault();confirmDeleteAccount()">
      <h2>حذف الحساب</h2>
      <p>سيتم حذف حسابك وقصصك وتعليقاتك ورسائلك نهائيًا، ولا يمكن استرجاعها.</p>
      <label>اكتب كلمة المرور للتأكيد</label><input type="password" id="delacc-pass" autocomplete="current-password" required />
      <button type="submit" class="btn btn-reject" id="delacc-ok">حذف حسابي نهائيًا</button> <button type="button" class="btn" onclick="document.getElementById('delacc-modal').style.display='none'">إلغاء</button>
    </form>
  </div>

  <div id="reset-modal" style="display:none;position:fixed;inset:0;z-index:9997;background:var(--bg-deep);align-items:center;justify-content:center;padding:16px">
    <form id="reset-form" class="card" style="max-width:420px;width:100%;margin:0">
      <h2>كلمة مرور جديدة</h2>
      <label>كلمة المرور الجديدة (6 أحرف على الأقل)</label><input type="password" id="reset-pass" minlength="6" autocomplete="new-password" required />
      <label>تأكيد كلمة المرور</label><input type="password" id="reset-pass2" minlength="6" autocomplete="new-password" required />
      <button type="submit" class="btn btn-gold">حفظ</button> <button type="button" class="btn" onclick="document.getElementById('reset-modal').style.display='none'">إلغاء</button>
    </form>
  </div>

  <div class="container">
    <section id="splash-screen">
      <div class="parrot-box parrot-float">
        <svg class="parrot-svg large" viewBox="0 0 220 220" aria-label="ببغاء ملكي ملون">
          <defs>
            <linearGradient id="bodyGrad1" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#8a4fff" />
              <stop offset="50%" stop-color="#d9387a" />
              <stop offset="100%" stop-color="#f29f24" />
            </linearGradient>
            <linearGradient id="wingGrad1" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#22b8cf" />
              <stop offset="55%" stop-color="#6f42c1" />
              <stop offset="100%" stop-color="#f5c542" />
            </linearGradient>
            <linearGradient id="goldCrown1" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stop-color="#b8860b" />
              <stop offset="50%" stop-color="#ffd700" />
              <stop offset="100%" stop-color="#daa520" />
            </linearGradient>
          </defs>
          <circle cx="110" cy="110" r="88" fill="none" stroke="url(#goldCrown1)" stroke-width="2" stroke-dasharray="6 5" opacity="0.7" />
          <path d="M126 142 L162 194 L144 198 L116 150 Z" fill="#3b82f6" />
          <path d="M114 146 L138 204 L120 205 L104 150 Z" fill="#a855f7" />
          <path d="M102 146 L112 202 L96 198 L94 146 Z" fill="#eab308" />
          <rect x="46" y="156" width="128" height="9" rx="4.5" fill="url(#goldCrown1)" />
          <path d="M92 142 L90 156 M116 142 L118 156" stroke="#f5c542" stroke-width="4" stroke-linecap="round" />
          <ellipse cx="106" cy="112" rx="34" ry="44" fill="url(#bodyGrad1)" stroke="#f5d777" stroke-width="1.8" />
          <circle cx="94" cy="66" r="24" fill="url(#bodyGrad1)" stroke="#f5d777" stroke-width="1.8" />
          <polygon points="78,44 85,26 94,40 103,25 110,44" fill="url(#goldCrown1)" stroke="#fff3b0" stroke-width="1" />
          <path d="M72 64 C56 66, 56 82, 74 82 C78 82, 80 76, 76 72 Z" fill="#f5b727" stroke="#8a5a00" stroke-width="1.2" />
          <circle cx="86" cy="62" r="5" fill="#ffffff" />
          <circle cx="85" cy="62" r="2.7" fill="#1a120d" />
          <circle cx="84" cy="60.5" r="1.1" fill="#ffffff" />
          <g class="parrot-wing-wave">
            <path d="M122 92 C164 66, 188 86, 174 114 C162 134, 134 134, 118 122 Z" fill="url(#wingGrad1)" stroke="#f5d777" stroke-width="1.6" />
            <path d="M135 98 L168 92 M138 108 L170 106" stroke="#ffd700" stroke-width="2" stroke-linecap="round" />
          </g>
        </svg>
      </div>
      <h1 class="splash-title">أَثَر</h1>
      <p class="splash-quote">مرحبًا بك في أثر .. ستدخل الآن لعالم الأثر فيه لا يمحى ..</p>
      <button id="enter-platform-btn" class="btn btn-gold" style="padding: 12px 28px; font-size: 1.05rem;">دخول المنصة</button>
    </section>

    <div id="main-app" style="display: none;">
      <div id="offline-bar" style="display:none;position:sticky;top:0;z-index:60;background:#8a6d1f;color:#fff;text-align:center;padding:6px;font-size:.85rem">أنت غير متصل بالإنترنت — يمكنك قراءة الأعمال المحمّلة والتي زرتها سابقًا</div>
      <header>
        <div class="brand" id="go-splash"><div class="brand-name">أَثَر</div></div>
        <nav class="nav-tabs">
          <button class="btn nav-ic btn-active" data-tab="home" title="الرئيسية" aria-label="الرئيسية"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/></svg></button>
          <button class="btn nav-ic" data-tab="library" title="المكتبة والبحث" aria-label="المكتبة والبحث"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg></button>
          <button class="btn nav-ic" id="members-nav" data-tab="profile" title="بحث عن الأعضاء" aria-label="بحث عن الأعضاء"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="8" r="3.5"/><path d="M2.5 19c0-3.6 2.9-6 6.5-6 1.5 0 2.8.4 3.9 1.1"/><circle cx="17" cy="16" r="3.5"/><path d="M19.6 18.6L22 21"/></svg></button>
          <button class="btn nav-ic" data-tab="writer" title="الكتابة" aria-label="الكتابة"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20l4-1 11-11a2.1 2.1 0 00-3-3L5 16l-1 4z"/><path d="M14 7l3 3"/></svg></button>
          <button class="btn nav-ic" data-tab="mylib" title="مكتبتي" aria-label="مكتبتي"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4v16"/><path d="M10 4v16"/><path d="M15 5.5l4 14.5"/></svg><span id="lib-count" style="display:none">0</span></button>
          <button class="btn nav-ic" data-tab="status" title="الحالات" aria-label="الحالات"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5" stroke-dasharray="3.2 2.4"/><circle cx="12" cy="12" r="3.5"/></svg></button>
          <button class="btn nav-ic" data-tab="messages" title="الرسائل" aria-label="الرسائل"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h16v11H9l-5 4V5z"/></svg></button>
          <button class="btn nav-ic" data-tab="notes" title="الإشعارات" aria-label="الإشعارات"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 16v-5a6 6 0 0112 0v5l2 2H4l2-2z"/><path d="M10 21a2 2 0 004 0"/></svg><span id="note-count" class="nav-badge zero">0</span></button>
          <button class="btn nav-ic" data-tab="auth" title="حسابي" aria-label="حسابي" id="auth-nav"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="9" r="3.5"/><path d="M5 20c0-3.9 3.1-6 7-6s7 2.1 7 6"/></svg></button>
          <button class="btn nav-ic" data-owner data-tab="reports" title="مراجعة الفصول والبلاغات" aria-label="مراجعة الفصول والبلاغات"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="4" width="12" height="17" rx="2"/><path d="M9 4h6v3H9z"/><path d="M9 14l2 2 4-4"/></svg><span id="rev-count" class="nav-badge zero">0</span></button>
          <button class="btn nav-ic" data-owner data-tab="keys" title="مفاتيح المالكة" aria-label="مفاتيح المالكة"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="8" cy="15" r="4"/><path d="M11 12l9-9"/><path d="M16 7l3 3"/></svg></button>
        </nav>
        <button class="btn" id="settings-btn" title="الإعدادات">⚙️</button>
      </header>

      <div id="settings-modal" style="display:none;position:fixed;inset:0;z-index:9998;background:rgba(0,0,0,.55);align-items:center;justify-content:center;padding:16px">
        <div class="card" style="max-width:420px;width:100%;margin:0">
          <h2>الإعدادات</h2>
          <div id="set-account" style="margin:8px 0 14px"></div>
          <p>أوضاع القراءة</p>
          <div class="mode-switcher" aria-label="أوضاع العرض">
            <button id="mode-day" class="btn mode-btn" onclick="setDisplayMode('day')" title="أبيض وفضي لامع">وضع نهاري</button>
            <button id="mode-reading" class="btn mode-btn" onclick="setDisplayMode('reading')" title="مريح للعين أثناء القراءة">وضع قراءة</button>
            <button id="mode-black" class="btn mode-btn active-mode" onclick="setDisplayMode('black')" title="أسود كامل">وضع أسود</button>
            <button id="mode-navy" class="btn mode-btn" onclick="setDisplayMode('navy')" title="كحلي وبيج">وضع المحبرة</button>
          </div>
          <p style="margin-top:14px">صفحات أخرى</p>
          <div style="display:flex;gap:6px;flex-wrap:wrap">
            <button class="btn" data-tab="profile">الأعضاء</button>
            <button class="btn" data-tab="reader">القارئ</button>
            <button class="btn" data-tab="forensics">فاحص البصمة</button>
            <button class="btn btn-gold" onclick="openContact()">تواصل معنا</button>
            <button class="btn" data-owner data-tab="owner">المراجعة (<span id="pending-count">0</span>)</button>
            <button class="btn" data-owner data-tab="reports">البلاغات والطلبات</button>
          </div>
          <div style="margin-top:14px"><button class="btn btn-gold" id="install-btn" style="display:none">تثبيت التطبيق على الجوال</button>
            <p class="st-meta">على الآيفون: من زر المشاركة اختر "إضافة إلى الشاشة الرئيسية".</p></div>
          <p style="margin-top:14px">الخطوط</p>
          <label>خط الموقع</label>
          <select id="site-font"></select>
          <label>خط القراءة</label>
          <select id="reader-font"></select>
          <label>حجم خط القراءة: <span id="rs-val"></span></label>
          <input type="range" id="reader-size" min="14" max="34" step="1" />
          <p style="margin-top:14px"><button type="button" id="push-btn" class="btn" onclick="togglePush()">🔔 تفعيل إشعارات الموبايل</button></p>
          <p style="margin-top:14px"><button id="settings-close" class="btn btn-gold">إغلاق</button></p>
        </div>
      </div>

      <div id="contact-modal" style="display:none;position:fixed;inset:0;z-index:9998;background:rgba(0,0,0,.55);align-items:center;justify-content:center;padding:16px;overflow:auto">
        <div class="card" style="max-width:480px;width:100%;margin:0">
          <h2>تواصل معنا</h2>
          <p class="st-meta">واجهتك مشكلة أو لديك اقتراح؟ اكتب لنا وسنراجع رسالتك.</p>
          <label>نوع الرسالة</label>
          <select id="ct-kind"><option>مشكلة تقنية</option><option>مشكلة في الحساب أو تسجيل الدخول</option><option>شكوى عن محتوى أو عضو</option><option>اقتراح</option><option>أخرى</option></select>
          <label id="ct-contact-label">بريدك أو وسيلة للتواصل</label>
          <input type="text" id="ct-contact" maxlength="120" />
          <label>الرسالة</label>
          <textarea id="ct-msg" rows="6" maxlength="1000" placeholder="اشرح المشكلة أو الاقتراح بالتفصيل..."></textarea>
          <p><button id="ct-send" class="btn btn-gold">إرسال</button> <button id="ct-cancel" class="btn">إلغاء</button></p>
        </div>
      </div>

      <style>#consent-ok:disabled { opacity: .4; cursor: not-allowed; }</style>
      <div id="consent-modal" style="display:none;position:fixed;inset:0;z-index:10001;background:var(--bg-deep);overflow:auto;padding:16px">
        <div class="card" style="max-width:720px;margin:0 auto">
          <div id="consent-body" class="legal-body" style="max-height:52vh;overflow:auto;border:1px solid var(--border-ornate);border-radius:12px;padding:12px;margin-bottom:14px"></div>
          <label style="display:block;margin-bottom:10px"><input type="checkbox" id="consent-terms" style="width:auto;margin:0 0 0 8px" />قرأت سياسة الاستخدام وأوافق على الشروط</label>
          <label style="display:block;margin-bottom:14px"><input type="checkbox" id="consent-age" style="width:auto;margin:0 0 0 8px" />أؤكد أن عمري 13 عامًا أو أكثر</label>
          <button type="button" class="btn btn-gold" id="consent-ok" disabled>موافقة وإنشاء الحساب</button> <button type="button" class="btn" onclick="document.getElementById('consent-modal').style.display='none'">إلغاء</button>
        </div>
      </div>

      <div id="legal-modal" style="display:none;position:fixed;inset:0;z-index:10001;background:var(--bg-deep);overflow:auto;padding:16px">
        <div style="max-width:760px;margin:0 auto">
          <p style="text-align:center"><button class="btn btn-gold" type="button" onclick="closeLegal()">إغلاق</button></p>
          <div id="legal-body" class="legal-body"></div>
          <p style="text-align:center;margin-top:24px"><button class="btn btn-gold" type="button" onclick="closeLegal()">إغلاق</button></p>
        </div>
      </div>
      <template id="tpl-policy"><h1>📜 سياسة الاستخدام وقواعد مجتمع أثر</h1>
<p>أهلًا بك في <strong>أثر!</strong> 🦜📖</p>
<p>أثر ليس مجرد موقع للقراءة والكتابة، بل بيت يجمع الكُتّاب والقرّاء ومحبي الحكايات. وكما لكل بيت قواعد تحافظ على جماله، فإننا نرجو منك الالتزام بالقواعد التالية لتظل بيئتنا آمنة، محترمة، وممتعة للجميع.</p>
<hr />
<h2>🤝 أولًا: الاحترام أولًا</h2>
<p>نؤمن بأن اختلاف الآراء لا يعني اختلاف الأخلاق، ولذلك نرجو من جميع الأعضاء الالتزام بما يلي:</p>
<ul>
<li>يُمنع السب أو الشتم أو التنمر أو السخرية من أي عضو.</li>
<li>يُمنع خطاب الكراهية أو التحريض ضد أي شخص بسبب دينه أو جنسه أو بلده أو لونه.</li>
<li>نرحب بالنقد البنّاء، ونرفض الإساءة الشخصية.</li>
</ul>
<p><strong>مثال:</strong></p>
<ul>
<li>«الفصل كان بطيئًا بعض الشيء» نقد مقبول.</li>
<li>«أنت كاتب فاشل» إساءة مرفوضة.</li>
</ul>
<p>تذكّر أن خلف كل حساب إنسانًا يستحق الاحترام. 🙅</p>
<hr />
<h2>🧼 ثانيًا: نظافة المحتوى والفصول</h2>
<p>نريد لأثر أن يكون مكانًا مناسبًا للقراءة من مختلف الأعمار، ولذلك تخضع جميع المنشورات للقواعد التالية:</p>
<ul>
<li>يُمنع استخدام الألفاظ النابية والسباب في الفصول والتعليقات والرسائل والحالات، حتى إن جاءت على لسان إحدى الشخصيات داخل القصة.</li>
<li>يشمل المنع الكلمات المكتوبة بصورة ناقصة أو باستخدام الرموز والحروف البديلة للتحايل على القواعد.</li>
<li>يُمنع نشر الإيحاءات الجنسية أو المشاهد الغرامية الفاضحة، سواء كانت مباشرة أو غير مباشرة.</li>
<li>لا يسمح الموقع بنشر محتوى مخصص للبالغين، ويجب أن تكون جميع الأعمال مناسبة لعامة القرّاء.</li>
<li>يُمنع نشر أي محتوى يشجع على إيذاء النفس أو الانتحار أو تعاطي المخدرات أو ممارسة العنف الحقيقي.</li>
</ul>
<p><strong>التصنيفات العمرية:</strong></p>
<p>يمكن استخدام تصنيف +16 للإشارة إلى الأعمال ذات الطابع الدرامي الثقيل، لكنه لا يمنح استثناءً من قواعد المحتوى السابقة.</p>
<hr />
<h2>✍️ ثالثًا: حقوق الملكية الفكرية</h2>
<p>نحترم إبداع كل كاتب، ونؤمن بأن لكل حكاية صاحبًا يستحق أن يُنسب إليه عمله.</p>
<ul>
<li>جميع الأعمال المنشورة تظل ملكًا لأصحابها، ولا يمتلك الموقع حق بيعها أو التصرف فيها.</li>
<li>يقتصر دور أثر على إتاحة الأعمال للقرّاء وعرضها داخل المنصة.</li>
<li>يُمنع نشر أعمال الآخرين أو إعادة تقديمها على أنها أعمال شخصية.</li>
<li>تُعد السرقة الأدبية وانتحال الملكية الفكرية مخالفات جسيمة قد تؤدي إلى حذف العمل والحظر من النشر.</li>
<li>نستخدم العلامات المائية ووسائل الحد من النسخ لحماية الأعمال، لكننا لا نستطيع ضمان الحماية الكاملة بنسبة 100% على الإنترنت.</li>
</ul>
<p><strong>إبداعك ملكك، ونسبته إليك حقك.</strong> 🖋️</p>
<h3>🔍 البصمة الرقمية وفاحص البصمة</h3>
<p>لمساعدة الكُتّاب على حماية أعمالهم، يضيف أثر إلى نصوص الفصول عند عرضها <strong>بصمة رقمية غير مرئية</strong>، لا تغيّر شكل النص ولا تؤثر على القراءة.</p>
<ul>
<li>تحمل البصمة اسم المنصة وعنوان العمل واسم الكاتب فقط، <strong>ولا تحتوي على أي بيانات عن القارئ</strong>.</li>
<li>إذا وجدت نصًا تشك في أنه منقول من أثر، الصقه في <strong>«فاحص البصمة»</strong> من الإعدادات ⚙️، ثم اضغط «فحص البصمة الرقمية».</li>
<li>إذا وُجدت البصمة ظهرت لك بيانات العمل الأصلي.</li>
<li>الفاحص أداة مساعدة وليس دليلًا قاطعًا، وعدم ظهور البصمة لا يعني أن النص أصلي.</li>
<li>عند الاشتباه في سرقة أدبية، تواصل معنا من قسم <strong>«تواصل معنا»</strong> مع إرسال رابط النص المنقول واسم العمل الأصلي، وستراجع الإدارة الحالة قبل اتخاذ أي إجراء.</li>
</ul>
<hr />
<h2>🔍 رابعًا: مراجعة الأعمال والمنشورات</h2>
<p>حرصًا على جودة المحتوى والالتزام بقواعد المجتمع، تخضع المنشورات لعملية مراجعة قبل ظهورها.</p>
<ul>
<li>تمر الأعمال الجديدة والفصول والتعديلات بمراجعة المالكة قبل نشرها.</li>
<li>قد يستغرق ظهور المحتوى بعض الوقت، فلا تقلق إذا لم يظهر فور إرساله.</li>
<li>يحصل الكُتّاب الموثوقون على علامة ✓ البنفسجية، التي تتيح نشر أعمالهم مباشرة دون انتظار المراجعة المسبقة.</li>
<li>لا تعفي علامة الثقة صاحبها من الالتزام بالقواعد.</li>
<li>يحق للمالكة سحب علامة الثقة عند إساءة استخدامها أو تكرار المخالفات.</li>
</ul>
<hr />
<h2>🚫 خامسًا: الحظر من النشر</h2>
<h3>ما المقصود بالحظر من النشر؟</h3>
<p>هو إجراء يُتخذ بحق العضو المخالف، ويترتب عليه منعه مؤقتًا أو دائمًا من استخدام خصائص النشر والتفاعل في الموقع.</p>
<p>عند الحظر، لا يستطيع العضو:</p>
<ul>
<li>نشر القصص أو الفصول أو التعديلات.</li>
<li>نشر الحالات أو التعليقات.</li>
<li>إرسال الرسائل الخاصة.</li>
<li>رفع الصور أو نشر محتوى جديد.</li>
</ul>
<p>ومع ذلك، يظل بإمكانه قراءة الأعمال وتصفح الموقع والتواصل مع إدارة أثر.</p>
<h3>ما المخالفات التي قد تؤدي إلى الحظر؟</h3>
<ol>
<li>استخدام الألفاظ النابية أو نشر الإيحاءات والمحتوى المحظور.</li>
<li>السرقة الأدبية أو انتحال شخصية عضو آخر.</li>
<li>التنمر أو الإساءة أو نشر خطاب الكراهية.</li>
<li>إرسال الرسائل الدعائية المزعجة أو تكرارها بصورة غير مرغوبة (Spam).</li>
<li>تقديم بلاغات كاذبة بصورة متعمدة.</li>
<li>محاولة الالتفاف على نظام المراجعة أو التحايل على أنظمة الموقع.</li>
<li>نشر محتوى يشجع على إيذاء النفس أو الانتحار أو ممارسة العنف.</li>
</ol>
<h3>كيف تتجنب الحظر؟</h3>
<ul>
<li>اقرأ القواعد جيدًا قبل نشر أي محتوى.</li>
<li>راجع فصولك ومنشوراتك قبل إرسالها.</li>
<li>اختر التصنيف العمري المناسب لعملك، ولا تقدّم محتوى مخالفًا تحت تصنيف مضلل.</li>
<li>انشر أعمالك الأصلية، واذكر المصادر عند الاقتباس.</li>
<li>تعامل مع الآخرين بأدب، واستخدم زر الإبلاغ بدلًا من الدخول في مشاحنات.</li>
<li>استجب لتنبيهات المالكة وطلبات تعديل المحتوى.</li>
<li>لا تستخدم حسابات متعددة للتحايل على قرارات الحظر أو أنظمة الموقع.</li>
</ul>
<h3>كيف نتعامل مع المخالفات؟</h3>
<p>تختلف الإجراءات باختلاف طبيعة المخالفة وتكرارها:</p>
<ul>
<li><strong>المخالفة الأولى:</strong> غالبًا ما يبدأ الإجراء بحذف المحتوى المخالف مع إرسال تنبيه للعضو.</li>
<li><strong>تكرار المخالفة:</strong> قد يؤدي إلى الحظر من النشر.</li>
<li><strong>المخالفات الجسيمة:</strong> مثل السرقة الأدبية أو نشر محتوى قد يسبب أذى حقيقيًا، قد تؤدي إلى الحظر المباشر دون تنبيه مسبق.</li>
</ul>
<h3>هل يمكن الاعتراض على قرار الحظر؟</h3>
<p>نعم، يمكنك تقديم اعتراض من خلال قسم <strong>«تواصل معنا»</strong>، مع توضيح اسم حسابك وسبب اعتراضك.</p>
<p>ستتم مراجعة الاعتراض، وقد يُرفع الحظر إذا تبيّن وجود خطأ في القرار أو ظهر التزام واضح بالقواعد.</p>
<p>ويظل القرار النهائي من اختصاص إدارة أثر.</p>
<hr />
<h2>🚩 سادسًا: الإبلاغ عن المخالفات</h2>
<p>إذا صادفت محتوى مخالفًا أو لاحظت سلوكًا غير لائق، يمكنك الإبلاغ عنه من خلال زر <strong>«إبلاغ»</strong> الموجود على العمل أو الحالة أو حساب العضو.</p>
<ul>
<li>راجع المحتوى قبل تقديم البلاغ.</li>
<li>لا تستخدم خاصية الإبلاغ للإساءة إلى الآخرين أو تصفية الخلافات الشخصية.</li>
<li>تتولى إدارة أثر مراجعة البلاغات واتخاذ الإجراء المناسب.</li>
</ul>
<p>قد لا نُطلعك على تفاصيل الإجراءات المتخذة، حفاظًا على خصوصية جميع الأطراف.</p>
<hr />
<h2>🔒 سابعًا: الخصوصية وحماية البيانات</h2>
<p>نحترم خصوصيتك، ونعمل على جمع المعلومات الضرورية لتشغيل الموقع وتوفير خدماته فقط.</p>
<h3>ما البيانات التي نحتفظ بها؟</h3>
<p>قد يحتفظ الموقع بالبيانات التالية:</p>
<ul>
<li>البريد الإلكتروني المستخدم في تسجيل الدخول.</li>
<li>اسم المستخدم والصورة الشخصية والنبذة التي تختار إضافتها.</li>
<li>القصص والفصول والتعليقات والرسائل التي تنشرها داخل الموقع.</li>
<li>بعض إعدادات الاستخدام، مثل وضع القراءة وحجم الخط والأعمال المحمّلة.</li>
</ul>
<h3>كيف نستخدم بياناتك؟</h3>
<ul>
<li>لا نبيع بيانات المستخدمين.</li>
<li>لا نشارك بياناتك لأغراض الإعلانات.</li>
<li>تظل الرسائل الخاصة متاحة لك وللطرف الآخر فقط، ولا تتم مراجعتها إلا عند وجود بلاغ جدي يستدعي التحقق من إساءة محتملة.</li>
<li>نستعين بخدمات خارجية، مثل الاستضافة وقواعد البيانات والخطوط، لتشغيل الموقع وتقديم خدماته.</li>
</ul>
<h3>كيف تحذف حسابك أو بياناتك؟</h3>
<p>يمكنك حذف حسابك بنفسك: افتح ملفك الشخصي، ثم اضغط على النقاط الثلاث <strong>⋮</strong> واختر <strong>«حذف الحساب»</strong>، ثم أدخل كلمة مرورك للتأكيد. الحذف نهائي ولا يمكن التراجع عنه، ويشمل حسابك وقصصك وتعليقاتك ورسائلك.</p>
<p>وإذا واجهتك مشكلة في الحذف، أو كان لديك طلب آخر يخص بياناتك، يمكنك التواصل مع إدارة أثر من خلال قسم <strong>«تواصل معنا»</strong>.</p>
<hr />
<h2>👶 ثامنًا: الحد الأدنى للعمر</h2>
<p>يُسمح باستخدام موقع أثر لمن يبلغون <strong>13 عامًا فأكثر</strong>.</p>
<p>باستخدامك للموقع، فإنك تقر بأن عمرك يوافق الحد الأدنى المسموح به، وتتعهد بالالتزام بجميع قواعد الاستخدام.</p>
<hr />
<h2>🪪 تاسعًا: مسؤولية الحساب</h2>
<p>كل عضو مسؤول عن حسابه وعن الأنشطة التي تتم من خلاله، ولذلك نرجو الالتزام بما يلي:</p>
<ul>
<li>اختر كلمة مرور قوية يصعب تخمينها.</li>
<li>لا تشارك كلمة مرورك مع أي شخص.</li>
<li>لا تنتحل اسم مستخدم آخر أو هوية عضو مختلف.</li>
<li>يمكنك تغيير اسم المستخدم مرة واحدة كل 60 يومًا.</li>
<li>حافظ على بيانات حسابك، وأبلغ الإدارة إذا لاحظت أي نشاط غير معتاد.</li>
</ul>
<hr />
<h2>🔄 أخيرًا: تحديث السياسات</h2>
<p>قد تحتاج إدارة أثر إلى تعديل هذه القواعد أو إضافة بنود جديدة مع تطور الموقع وزيادة عدد أعضائه.</p>
<p>في حال إجراء أي تعديلات جوهرية، سنحرص على إبلاغ المستخدمين بها.</p>
<p>إذا كان لديك أي استفسار أو واجهت مشكلة، يمكنك التواصل معنا من خلال قسم <strong>«تواصل معنا»</strong>.</p>
<p><strong>شكرًا لأنك جزء من أثر.</strong></p>
<p>🦜📖 <em>فكل حكاية تترك أثرًا، وكل قارئ يصنع جزءًا من حكايتنا.</em> ✨</p></template>
      <template id="tpl-about"><h1>🦜 من نحن</h1>
<p><strong>أثر</strong> منصة عربية للقصص والروايات، وُلدت لتجمع الكُتّاب والقرّاء في بيت واحد.</p>
<h2>📖 ماذا نقدّم؟</h2>
<ul>
<li>للكاتب: مكان ينشر فيه قصصه وفصوله، ويتابع قراءها وتعليقاتهم، ويجدول فصوله ويحفظ مسوداته.</li>
<li>للقارئ: مكتبة عربية يتصفحها ويحفظ فيها ما يحب، ويعلّق على الفصول والفقرات، ويتابع كتّابه المفضلين، ويقرأ حتى <strong>بدون إنترنت</strong>.</li>
<li>للجميع: ملفات شخصية وحالات ورسائل، وأوضاع قراءة وخطوط تناسب عينك.</li>
</ul>
<h2>🌿 ما نؤمن به</h2>
<ul>
<li><strong>الحكاية أثر يبقى.</strong> ولذلك نحرص على حقوق الكتّاب ونسبة الأعمال إلى أصحابها.</li>
<li><strong>بيتنا نظيف ومحترم.</strong> نريد مكانًا مناسبًا لعامة القرّاء، بلا ألفاظ نابية ولا إيحاءات.</li>
<li><strong>المجتمع مسؤولية الجميع.</strong> نراجع الأعمال ونستقبل بلاغاتكم، ونتعامل مع المخالفات بوضوح وعدل.</li>
</ul>
<h2>💌 تواصل معنا</h2>
<p>نحب أن نسمع منك، سواء كان لديك اقتراح أو واجهت مشكلة. اضغط <strong>تواصل معنا</strong> أسفل الصفحة.</p>
<p>🦜📖 <em>فكل حكاية تترك أثرًا، وكل قارئ يصنع جزءًا من حكايتنا.</em> ✨</p></template>

      <div id="ed-preview" style="display:none;position:fixed;inset:0;z-index:10000;background:var(--bg-deep);overflow:auto;padding:16px"><p style="text-align:center"><button class="btn btn-gold" type="button" onclick="document.getElementById('ed-preview').style.display='none'">إغلاق المعاينة</button></p><div id="ed-preview-body" class="chapter-body"></div></div>

      <div id="chapter-modal" style="display:none;position:fixed;inset:0;z-index:9998;background:rgba(0,0,0,.55);align-items:flex-start;justify-content:center;padding:16px;overflow:auto">
        <div class="card" style="max-width:640px;width:100%;margin:20px 0">
          <h2 id="ac-work"></h2>
          <label>عنوان الفصل</label><input type="text" id="ac-title" placeholder="اسم الفصل" />
          <label>المحتوى</label>
          <textarea id="ac-text" rows="12" placeholder="اكتب الفصل هنا. كل فقرة في سطر جديد."></textarea>
          <label>موعد النشر (اختياري، وإلا يُنشر فور الموافقة)</label><input type="datetime-local" id="ac-when" />
          <p><button id="ac-save" class="btn btn-gold">إرسال للمراجعة</button> <button id="ac-draft" class="btn">حفظ كمسودة</button> <button id="ac-cancel" class="btn">إلغاء</button></p>
        </div>
      </div>

      <section id="tab-home" class="section active">
        <div id="home-continue"></div>
        <div id="home-new"></div>
        <div id="home-top"></div>
        <div id="home-genre"></div>
        <p style="text-align:center"><button class="btn btn-gold" onclick="switchTab('library')">تصفّح المكتبة كاملة</button></p>
      </section>

      <section id="tab-library" class="section">
        <div class="card">
          <h2>مكتبة أَثَر الأدبية</h2>
          <p>تُعرض هنا فقط الروايات والفصول التي تمت مراجعتها والموافقة على نشرها من قِبل مالكة التطبيق.</p>
        </div>
        <div class="card">
          <input type="text" id="lib-q" placeholder="ابحثي عن عنوان أو كاتب..." />
          <select id="lib-genre"></select>
          <select id="lib-sort"><option value="new">الأحدث</option><option value="done">المكتملة فقط</option><option value="ongoing">المستمرة فقط</option><option value="reads">الأكثر قراءة</option><option value="likes">الأكثر إعجابًا</option><option value="rec">مقترح لك</option><option value="off">المحمّلة للقراءة بدون إنترنت</option></select>
        </div>
        <div id="novels-grid" class="grid-2"></div>
      </section>

      <section id="tab-writer" class="section">
        <div class="writer-banner">
          <div class="parrot-box">
            <svg class="parrot-svg" viewBox="0 0 220 220" aria-label="ببغاء ملكي ملون في لوحة الكتابة">
              <defs>
                <linearGradient id="bodyGrad2" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stop-color="#8a4fff" />
                  <stop offset="50%" stop-color="#d9387a" />
                  <stop offset="100%" stop-color="#f29f24" />
                </linearGradient>
                <linearGradient id="wingGrad2" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stop-color="#22b8cf" />
                  <stop offset="55%" stop-color="#6f42c1" />
                  <stop offset="100%" stop-color="#f5c542" />
                </linearGradient>
                <linearGradient id="goldCrown2" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stop-color="#b8860b" />
                  <stop offset="50%" stop-color="#ffd700" />
                  <stop offset="100%" stop-color="#daa520" />
                </linearGradient>
              </defs>
              <circle cx="110" cy="110" r="88" fill="none" stroke="url(#goldCrown2)" stroke-width="2" stroke-dasharray="6 5" opacity="0.7" />
              <path d="M126 142 L162 194 L144 198 L116 150 Z" fill="#3b82f6" />
              <path d="M114 146 L138 204 L120 205 L104 150 Z" fill="#a855f7" />
              <path d="M102 146 L112 202 L96 198 L94 146 Z" fill="#eab308" />
              <rect x="46" y="156" width="128" height="9" rx="4.5" fill="url(#goldCrown2)" />
              <path d="M92 142 L90 156 M116 142 L118 156" stroke="#f5c542" stroke-width="4" stroke-linecap="round" />
              <ellipse cx="106" cy="112" rx="34" ry="44" fill="url(#bodyGrad2)" stroke="#f5d777" stroke-width="1.8" />
              <circle cx="94" cy="66" r="24" fill="url(#bodyGrad2)" stroke="#f5d777" stroke-width="1.8" />
              <polygon points="78,44 85,26 94,40 103,25 110,44" fill="url(#goldCrown2)" stroke="#fff3b0" stroke-width="1" />
              <path d="M72 64 C56 66, 56 82, 74 82 C78 82, 80 76, 76 72 Z" fill="#f5b727" stroke="#8a5a00" stroke-width="1.2" />
              <circle cx="86" cy="62" r="5" fill="#ffffff" />
              <circle cx="85" cy="62" r="2.7" fill="#1a120d" />
              <circle cx="84" cy="60.5" r="1.1" fill="#ffffff" />
              <g class="parrot-wing-wave">
                <path d="M122 92 C164 66, 188 86, 174 114 C162 134, 134 134, 118 122 Z" fill="url(#wingGrad2)" stroke="#f5d777" stroke-width="1.6" />
                <path d="M135 98 L168 92 M138 108 L170 106" stroke="#ffd700" stroke-width="2" stroke-linecap="round" />
              </g>
            </svg>
          </div>
          <div>
            <div class="writer-cta-text">أبدأ الآن في كتابة أثر لا يمحى</div>
            <p>عند إرسال الرواية أو الفصل، يتم تعليقه في قائمة الانتظار لحين مراجعته واعتماده من قِبل مالكة التطبيق.</p>
          </div>
        </div>

        <div class="card">
          <h2>إرسال رواية أو فصل للمراجعة</h2>
          <div id="my-works-box"></div>
          <div id="drafts-box"></div>
          <form id="writer-form">
            <h3 class="sf-sec">تفاصيل القصة</h3>
            <div class="sf-grid">
              <div class="sf-main">
                <label>العنوان *</label>
                <input type="text" id="title-input" placeholder="قصة دون عنوان" required />
                <label>الوصف</label>
                <textarea id="note-input" rows="4" placeholder="عن ماذا تدور قصتك؟"></textarea>
                <label>نوع القصة</label>
                <select id="type-input"><option value="رواية">رواية</option><option value="قصة قصيرة">قصة قصيرة</option><option value="شعر">شعر</option><option value="خواطر">خواطر</option><option value="مقال">مقال</option></select>
                <div id="status-wrap"><label>حالة القصة</label>
                <select id="status-input"><option value="ongoing">مستمرة</option><option value="done">مكتملة</option></select></div>
                <label>التصنيف الأدبي</label>
                <select id="genre-input"><option value="رومانسي">رومانسي</option><option value="دراما">دراما</option><option value="فانتازيا">فانتازيا</option><option value="رعب وغموض">رعب وغموض</option><option value="خيال علمي">خيال علمي</option><option value="تاريخي">تاريخي</option><option value="اجتماعي">اجتماعي</option><option value="شعر وخواطر">شعر وخواطر</option><option value="أخرى">أخرى</option></select>
                <label>الوسوم (افصلي بينها بفاصلة، حتى 5)</label>
                <input type="text" id="tags-input" placeholder="مثال: غموض، حب، مصر" />
                <label>التصنيف العمري</label>
                <select id="age-input"><option value="all">للجميع</option><option value="16">+16</option></select>
                <label>اسم الكاتب أو الكاتبة</label>
                <input type="text" id="author-input" placeholder="اسمك" required />
                <label>رمز إضافي لوضع الكاتب (اختياري)</label>
                <input type="password" id="passcode-input" minlength="6" autocomplete="new-password" placeholder="أنتِ تفتحين عملك من حسابك دون رمز" />
              </div>
              <div class="sf-cover">
                <div id="cover-box" class="cover-box" onclick="document.getElementById('cover-input').click()">أضف غلافًا</div>
                <input type="file" id="cover-input" accept="image/*" style="display:none" />
              </div>
            </div>
<div id="content-wrap">
            <h3 class="sf-sec">الفصل الأول</h3>
            <div id="first-title-wrap"><label>عنوان الفصل الأول (اختياري)</label>
              <input type="text" id="first-title" placeholder="فصل دون عنوان 1" /></div>
            <p style="font-size:.85rem">لتقسيم القصة إلى عدة فصول من البداية: اكتبي عنوان كل فصل في سطر مستقل يبدأ بـ ## ، أو أضيفي الفصول لاحقًا بزر ＋.</p>
            <label>المحتوى</label>
            <textarea id="content-input" placeholder="اكتب الفصل هنا. كل فقرة في سطر جديد." required></textarea>
            <button type="button" class="btn" onclick="saveDraft()">حفظ كمسودة</button>
            </div>
            <div id="edit-chapters"></div>
            <button type="submit" class="btn btn-gold">إرسال للمراجعة</button>
          </form>
        </div>
      </section>

      <section id="tab-owner" class="section">
        <div class="card">
          <div style="display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px;">
            <div>
              <h2>لوحة مراجعة مالكة التطبيق</h2>
              <p id="owner-status-text">الوضع الحالي: مقفل — سجّلي الدخول بحساب المالكة لمراجعة النصوص المعلّقة واعتماد نشرها أو رفضها.</p>
            </div>
            <div style="display: flex; gap: 8px; flex-wrap: wrap;">
              <button id="owner-auth-btn" class="btn btn-gold">دخول مالكة التطبيق</button>
            </div>
          </div>
        </div>

        <div id="owner-locked-card" class="card">
          <h3>النصوص المعلّقة بانتظار المراجعة</h3>
          <p>يوجد حالياً <strong id="locked-pending-num">0</strong> عمل/فصل معلق. اضغطي على <strong>دخول مالكة التطبيق</strong> بعد تسجيل الدخول بحسابك لقراءة النص كاملاً واعتماد نشره في المكتبة.</p>
        </div>

        <div id="owner-queue-container" style="display: none;"></div>
      </section>

      <section id="tab-story" class="section"><div class="card" id="story-box"></div></section>

      <section id="tab-reader" class="section">
        <div class="card">
          <div style="position: relative; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px; margin-bottom: 14px;">
            <div>
              <h2 id="reader-title" style="margin-bottom: 2px;">اختر أو اختاري رواية أو فصلاً للقراءة</h2>
              <h3 id="reader-chtitle" style="margin:6px 0 0;color:var(--text-sub)"></h3>
              <p id="reader-meta"></p>
              <button type="button" id="ch-menu" style="display:none" onclick="toggleChList()" aria-label="قائمة الفصول" title="قائمة الفصول">☰</button>
            </div>
            
          </div>

          <div id="chapter-nav" style="display:none;margin:10px 0">
            <button class="btn" onclick="gotoCh(-1)">السابق</button>
            <select id="chapter-sel" onchange="gotoChIdx(this.value)"></select>
            <button class="btn" onclick="toggleChList()">☰ قائمة الفصول</button>
            <button class="btn" onclick="gotoCh(1)">التالي</button>
          </div>
          <div id="chapter-list" class="card" style="display:none"></div>
          <div id="reader-stage" class="reader-stage">
            <div id="watermark-overlay" class="watermark-layer"></div>
            <div id="reader-content" class="chapter-body reader-protected">
              اختر أو اختاري عملاً معتمداً من المكتبة لبدء القراءة المحمية.
            </div>
          </div>

          <div id="chapter-nav-bottom" style="display:none;margin:20px 0">
            <div style="display:flex;gap:10px">
              <button type="button" id="ch-prev" class="btn" style="flex:1;padding:13px" onclick="gotoCh(-1)">→ الفصل السابق</button>
              <button type="button" id="ch-next" class="btn btn-gold" style="flex:1;padding:13px" onclick="gotoCh(1)">الفصل التالي ←</button>
            </div>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:center;margin:14px 0">
            <button id="reader-like" class="btn btn-gold" onclick="toggleChapterLike()">☆ 0</button>
            
            <button class="btn" onclick="setDisplayMode('reading')">وضع قراءة مريح</button>
            <button id="reader-offline" class="btn" onclick="toggleOffline()">⬇ تنزيل للقراءة بدون إنترنت</button>
            <button type="button" class="btn" onclick="shareChapter()">🔗 مشاركة الفصل</button>
            <button id="toggle-author-mode-btn" class="btn btn-purple">تفعيل وضع الكاتب</button>
          </div>
          <p id="copyright-notice" style="margin-top: 12px; font-size: 0.85rem; color: var(--gold-bright);"></p>
          <div id="comments-box" class="card" style="margin-top:14px">
            <h3>التعليقات على هذا الفصل</h3>
            <div id="comments-list"></div>
            <textarea id="cm-text" maxlength="500" placeholder="اكتبي تعليقك..."></textarea>
            <button id="cm-post" class="btn btn-gold">إرسال</button>
          </div>
        </div>
      </section>

      <section id="tab-forensics" class="section">
        <div class="card">
          <h2>فاحص البصمة والتشابه</h2>
          <p>الصق أو الصقي أي نص مشكوك في نسخه أو نقله بشكل غير مصرح به للتحقق من البصمة الرقمية المخفية، ومقارنته بالأعمال المنشورة.</p>
          <label>النص المراد فحصه</label>
          <textarea id="forensics-input" placeholder="الصق أو الصقي النص هنا..."></textarea>
          <button id="inspect-btn" class="btn btn-gold">فحص النص</button>
          <div id="forensics-result" style="margin-top: 16px;"></div>
        </div>
      </section>

      <section id="tab-auth" class="section">
        <div id="auth-out" class="card">
          <h2 id="auth-title">تسجيل الدخول</h2>
          <form id="auth-form">
            <label>البريد الإلكتروني</label><input type="email" id="auth-email" required />
            <label>كلمة المرور (6 أحرف على الأقل)</label><input type="password" id="auth-pass" minlength="6" required />
            <div id="auth-name-wrap" style="display:none"><label>اسم المستخدم (يظهر للجميع)</label><input type="text" id="auth-name" placeholder="3 أحرف على الأقل" /></div>
            <p id="auth-agree-wrap" class="st-meta" style="display:none;margin-bottom:14px">بعد الضغط على «إنشاء الحساب» ستظهر لك سياسة الاستخدام للموافقة عليها.</p>
            <p id="auth-forgot" style="margin-bottom:12px"><a href="#" style="color:var(--gold-bright)" onclick="event.preventDefault();forgotPassword()">نسيت كلمة المرور؟</a></p>
            <button type="submit" class="btn btn-gold" id="auth-submit">دخول</button>
            <button type="button" class="btn" id="auth-toggle">ليس لدي حساب؟ إنشاء حساب</button>
          </form>
        </div>
        <div id="auth-in" class="card" style="display:none">
          <div id="auth-avatar"></div>
          <h2 id="auth-hello"></h2>
          <button class="btn btn-gold" onclick="openProfile(user.id)">ملفي الشخصي</button>
          <button id="auth-logout" class="btn btn-reject">تسجيل الخروج</button>
        </div>
      </section>

      <section id="tab-profile" class="section">
        <div class="card" id="member-search-card">
          <form id="member-search"><label>ابحثي عن عضو</label>
            <input type="text" id="member-q" placeholder="اسم المستخدم" required />
            <button type="submit" class="btn btn-gold">بحث</button></form>
        </div>
        <div id="profile-box"></div>
      </section>

      <section id="tab-keys" class="section"><div id="keys-box"></div></section>

      <section id="tab-reports" class="section"><div id="tickets-box"></div>
        <div id="queue-box"></div>
        <div class="card"><h3>نسخة احتياطية</h3><p class="st-meta">تنزيل الروايات والفصول المعلقة والحسابات والتعليقات والمتابعات والبلاغات في ملف واحد. احفظيه في مكان خاص.</p><button type="button" class="btn btn-gold" id="backup-btn" onclick="downloadBackup()">تنزيل نسخة احتياطية</button></div>
        <div id="reports-box"></div></section>

      <section id="tab-status" class="section">
        <h2>الحالات</h2>
        <p class="st-meta">تختفي بعد 24 ساعة، ويراها من يتابعونك فقط.</p>
        <div id="st-strip"></div>
        <div class="st-fabs">
          <button type="button" class="st-fab" onclick="openCompose()" aria-label="حالة كتابة"><svg viewBox="0 0 24 24"><path d="M4 20l4-1L19 8l-3-3L5 16zM14 7l3 3"/></svg></button>
          <button type="button" class="st-fab main" onclick="openCompose(true)" aria-label="حالة صورة"><svg viewBox="0 0 24 24"><path d="M4 7h3l2-3h6l2 3h3v13H4z"/><circle cx="12" cy="13" r="4"/></svg></button>
        </div>
      </section>
      <style>
        .st-bars { display: flex; gap: 4px; margin-bottom: 10px; } .st-bars i { flex: 1; height: 3px; border-radius: 3px; background: rgba(255,255,255,.35); } .st-bars i.on { background: #fff; }
        .st-bottom { display: flex; align-items: center; gap: 8px; width: 100%; } .st-bottom input { flex: 1; min-width: 0; margin: 0; border-radius: 999px; }
        .st-ic { width: 44px; height: 44px; flex: none; border: none; border-radius: 50%; background: rgba(0,0,0,.45); color: #fff; font-size: 1.5rem; display: flex; align-items: center; justify-content: center; cursor: pointer; } .st-ic.liked { color: #ff4d6d; }
        .st-bars i { position: relative; overflow: hidden; }
        .st-bars i.cur::after { content: ''; position: absolute; top: 0; bottom: 0; left: 0; background: #fff; animation: stFill 6s linear forwards; }
        @keyframes stFill { from { width: 0; } to { width: 100%; } }
        #st-view:has(#st-reply:focus) .st-bars i.cur::after, #st-view:has(#st-reply:not(:placeholder-shown)) .st-bars i.cur::after, #st-view:has(.st-menu[open]) .st-bars i.cur::after { animation-play-state: paused; }
        #st-view.paused .st-bars i.cur::after { animation-play-state: paused; }
        .st-head { display: flex; align-items: center; gap: 10px; text-align: left; }
        .st-who { flex: 1; min-width: 0; display: flex; flex-direction: column; align-items: flex-start; line-height: 1.4; } .st-who span { font-size: .8rem; opacity: .8; }
        .st-hbtn, .st-menu summary { background: none; border: none; color: #fff; font-size: 1.7rem; cursor: pointer; padding: 0 6px; list-style: none; } .st-menu summary::-webkit-details-marker { display: none; }
        .st-menu { position: relative; } .st-menu > div { position: absolute; top: 100%; right: 0; background: var(--bg-card); border: 1px solid var(--border-ornate); border-radius: 10px; padding: 8px; white-space: nowrap; z-index: 5; }
        .st-ring.seg { position: relative; border-color: transparent; }
        .st-ring.seg::before { content: ''; position: absolute; inset: -3px; border-radius: 50%; background: var(--seg); -webkit-mask: radial-gradient(closest-side, transparent calc(100% - 3px), #000 calc(100% - 2.5px)); mask: radial-gradient(closest-side, transparent calc(100% - 3px), #000 calc(100% - 2.5px)); }
        #st-view { user-select: none; -webkit-tap-highlight-color: transparent; }
      </style>
      <style>
        #tab-story > #story-box { border: none; background: transparent; box-shadow: none; padding: 0 4px 90px; }
        .sp-back { background: none; border: none; color: var(--text-sub); font: inherit; cursor: pointer; padding: 4px 0; }
        .sp-head { direction: ltr; display: flex; gap: 18px; margin: 12px 0 18px; }
        .sp-cover { width: 34%; max-width: 160px; aspect-ratio: 2/3; flex: none; align-self: flex-start; border-radius: 10px; background: var(--bg-card) center/cover; display: flex; align-items: center; justify-content: center; text-align: center; padding: 6px; }
        .sp-info { flex: 1; min-width: 0; display: flex; flex-direction: column; align-items: flex-start; gap: 12px; padding-top: 8px; }
        .sp-info > * { direction: rtl; } .sp-info h2 { margin: 0; line-height: 1.5; overflow-wrap: anywhere; }
        .sp-author { display: flex; flex-direction: row-reverse; align-items: center; gap: 8px; cursor: pointer; color: var(--text-main); }
        .sp-info .sp-stats { direction: ltr; display: flex; flex-wrap: wrap; gap: 6px 16px; margin-top: auto; padding-bottom: 8px; color: var(--text-main); }
        .sp-stats span { display: inline-flex; align-items: center; gap: 5px; }
        .sp-ic { width: 20px; height: 20px; flex: none; fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; }
        .sp-tabs { direction: ltr; display: flex; border-bottom: 1px solid var(--border-ornate); }
        .sp-tabs button { flex: 1; background: none; border: none; padding: 0; color: var(--text-sub); font: inherit; font-weight: 700; cursor: pointer; }
        .sp-tabs button > span { display: inline-block; direction: rtl; padding: 12px 2px; border-bottom: 3px solid transparent; }
        .sp-tabs button.on { color: var(--text-main); } .sp-tabs button.on > span { border-bottom-color: #f26b3a; }
        .sp-tabs small { font-weight: 400; } .sp-tabs small::after { content: ' •'; color: #f26b3a; }
        #sp-sum p { color: var(--text-main); margin: 12px 0; }
        .sp-line { display: flex; align-items: center; gap: 10px; }
        #sp-sum hr { border: none; border-top: 1px solid var(--border-ornate); margin: 16px 0; }
        .sp-tags { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }
        .sp-desc { white-space: pre-wrap; overflow-wrap: anywhere; } .sp-desc.short { display: -webkit-box; -webkit-line-clamp: 4; -webkit-box-orient: vertical; overflow: hidden; }
        .sp-more { background: none; border: none; color: var(--text-main); font: inherit; font-weight: 700; cursor: pointer; padding: 0; }
        .sp-part { direction: ltr; display: flex; justify-content: space-between; align-items: center; gap: 14px; width: 100%; background: none; border: none; border-bottom: 1px solid var(--border-ornate); color: var(--text-main); font: inherit; padding: 20px 2px; cursor: pointer; }
        .sp-part > span { direction: rtl; } .sp-part > span:first-child { text-align: left; min-width: 0; overflow-wrap: anywhere; } .sp-part .st-meta { flex: none; margin: 0; }
        .sp-bottom { direction: ltr; position: fixed; bottom: 0; left: 0; right: 0; margin: 0 auto; max-width: 1060px; display: flex; gap: 12px; padding: 14px 20px calc(14px + env(safe-area-inset-bottom)); background: var(--bg-deep); z-index: 40; }
        .sp-read { flex: 1; border: none; border-radius: 999px; background: var(--text-main); color: var(--bg-deep); font: inherit; font-weight: 700; padding: 13px; cursor: pointer; }
        .sp-add { width: 52px; height: 52px; flex: none; border-radius: 50%; border: 1px solid var(--text-main); background: transparent; color: var(--text-main); font-size: 1.5rem; cursor: pointer; }
      </style>
      <div id="st-view" style="display:none;position:fixed;inset:0;z-index:9999"></div>
      <div id="ask-modal" style="display:none">
        <div class="ask-box" role="dialog" aria-modal="true" aria-labelledby="ask-title">
          <h3 id="ask-title"></h3><p id="ask-msg"></p>
          <textarea id="ask-input" rows="4"></textarea>
          <div class="ask-actions"><button type="button" class="btn btn-gold" id="ask-ok"></button><button type="button" class="btn" id="ask-no">إلغاء</button></div>
        </div>
      </div>
      <style>
        #ask-modal { position: fixed; inset: 0; z-index: 10002; background: rgba(0,0,0,.65); align-items: center; justify-content: center; padding: 18px; }
        .ask-box { width: 100%; max-width: 420px; background: var(--bg-card); color: var(--text-main); border: 1px solid var(--border-ornate); border-radius: 18px; padding: 18px; }
        .ask-box h3 { margin: 0 0 8px; } .ask-box textarea { width: 100%; margin: 6px 0; }
        .ask-actions { display: flex; gap: 8px; margin-top: 10px; }
      </style>
      <div id="st-compose" style="display:none">
        <div class="stc-top" dir="ltr">
          <button type="button" class="stc-btn" onclick="closeCompose()" aria-label="إغلاق">✕</button>
          <span style="flex:1"></span>
          <button type="button" class="stc-btn" onclick="document.getElementById('st-file').click()" aria-label="الصور"><svg viewBox="0 0 24 24"><path d="M4 5h16v14H4zM4 16l5-5 4 4 3-3 4 4"/></svg></button>
          <button type="button" class="stc-btn" onclick="const c=document.getElementById('st-colors');c.hidden=!c.hidden" aria-label="الألوان">🎨</button>
        </div>
        <div id="st-colors" hidden></div>
        <input type="file" id="st-file" accept="image/*" style="display:none" />
        <div id="st-preview" style="display:none"><img id="st-preview-img" alt="" /></div>
        <div class="stc-cap"><button type="button" class="stc-pick" onclick="document.getElementById('st-file').click()" aria-label="تغيير الصورة"><svg viewBox="0 0 24 24"><path d="M13 4H4v16h16v-9M19 2v6M16 5h6M5 17l4-5 3 4 2-2 4 4"/></svg></button><textarea id="st-text" maxlength="700" placeholder="اكتبي حالتك..."></textarea></div>
        <div class="stc-bottom" dir="ltr"><button type="button" id="st-post" class="wa-send" aria-label="نشر الحالة"><svg viewBox="0 0 24 24"><path d="M3 20l18-8L3 4v6l12 2-12 2z"/></svg></button></div>
      </div>
      <style>
        .st-row { display: flex; align-items: center; gap: 14px; padding: 10px 2px; cursor: pointer; }
        .st-row .st-meta { margin: 0; }
        .st-add { position: relative; display: inline-flex; }
        .st-plus { position: absolute; bottom: -2px; left: -4px; width: 22px; height: 22px; border-radius: 50%; background: #25d366; color: #0b141a; border: 2px solid var(--bg-deep); display: flex; align-items: center; justify-content: center; font-weight: 700; }
        .st-fabs { position: fixed; right: 18px; bottom: calc(22px + env(safe-area-inset-bottom, 0px)); display: flex; flex-direction: column; align-items: center; gap: 14px; z-index: 45; }
        .st-fab { width: 46px; height: 46px; border: 0; border-radius: 14px; background: #202c33; color: #fff; display: flex; align-items: center; justify-content: center; cursor: pointer; box-shadow: 0 3px 10px #0006; }
        .st-fab.main { width: 58px; height: 58px; background: #25d366; color: #0b141a; }
        .st-fab svg, .stc-btn svg { width: 24px; height: 24px; fill: none; stroke: currentColor; stroke-width: 2; stroke-linejoin: round; }
        #st-compose { position: fixed; inset: 0; z-index: 9000; flex-direction: column; color: #fff; }
        .stc-top { display: flex; gap: 10px; padding: calc(14px + env(safe-area-inset-top, 0px)) 14px 8px; }
        .stc-btn { width: 46px; height: 46px; flex: none; border: 0; border-radius: 50%; background: rgba(0,0,0,.35); color: #fff; font-size: 1.3rem; display: flex; align-items: center; justify-content: center; cursor: pointer; }
        #st-colors { align-self: flex-end; margin: 0 14px; max-width: 220px; padding: 8px; border-radius: 16px; background: rgba(0,0,0,.45); display: flex; flex-wrap: wrap; gap: 8px; justify-content: center; }
        #st-colors[hidden] { display: none; }
        #st-compose textarea#st-text { flex: 1; min-height: 0; width: 100%; margin: 0; border: 0; outline: 0; resize: none; background: transparent; box-shadow: none; color: #fff; text-align: center; font-size: 1.7rem; line-height: 1.7; padding: 22vh 24px 10px; }
        #st-text::placeholder { color: rgba(255,255,255,.45); }
        #st-preview { flex: 1; min-height: 0; align-items: center; justify-content: center; }
        #st-preview img { width: 100%; height: 100%; object-fit: contain; }
        .stc-cap { display: contents; }
        .stc-pick { display: none; background: none; border: 0; color: #fff; padding: 0; flex: none; cursor: pointer; }
        .stc-pick svg { width: 26px; height: 26px; fill: none; stroke: currentColor; stroke-width: 2; stroke-linejoin: round; }
        #st-compose.has-img { background: #000 !important; }
        .has-img .stc-top { position: absolute; top: 0; left: 0; z-index: 1; }
        .has-img .stc-top .stc-btn:not(:first-child) { display: none; }
        .has-img .stc-cap { display: flex; align-items: center; gap: 14px; margin: 8px 10px; padding: 10px 18px; border-radius: 28px; background: #151b1f; }
        .has-img .stc-pick { display: flex; }
        #st-compose.has-img textarea#st-text { flex: 1; min-width: 0; height: auto; min-height: 0; field-sizing: content; max-height: 90px; font-size: 1.05rem; line-height: 1.6; padding: 2px 0; text-align: start; }
        .has-img .stc-bottom { background: #0b1014; }
        #st-compose .stc-bottom .wa-send { width: 54px; height: 54px; }
        #st-compose .wa-send svg { transform: none; }
        .stc-bottom { flex: none; display: flex; justify-content: flex-end; padding: 10px 14px calc(12px + env(safe-area-inset-bottom, 0px)); background: rgba(0,0,0,.25); }
        .st-pic { flex: 1; min-height: 0; width: 100%; display: flex; align-items: center; justify-content: center; margin: 8px 0; }
        .st-pic img { max-width: 100%; max-height: 100%; object-fit: contain; }
        .st-cap { width: 100%; max-width: 600px; margin-bottom: 10px; line-height: 1.7; }
        .st-cap-text { white-space: pre-wrap; overflow-wrap: anywhere; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
        .st-cap.open .st-cap-text { display: block; max-height: 45vh; overflow-y: auto; }
        .st-more { background: none; border: 0; color: #fff; font: inherit; font-weight: 700; cursor: pointer; padding: 0; }
      </style>

      <section id="tab-mylib" class="section">
        <div class="card"><h2>مكتبتي الشخصية</h2><p>الأعمال التي حفظتها للرجوع إليها.</p></div>
        <div id="mylib-lists"></div>
        <div id="mylib-grid" class="grid-2"></div>
      </section>

      <section id="tab-messages" class="section">
        <div class="card">
          <h2>الرسائل</h2>
          <p id="me-line"></p>
          <form id="msg-form">
            <div class="grid-2">
              <div><label>إلى (اسم المستلم)</label><input type="text" id="msg-to" list="msg-to-list" placeholder="اختر ممن تتابعهم أو اكتب الاسم" required autocomplete="off" /><datalist id="msg-to-list"></datalist>
              <div id="msg-to-chips" class="pf-avs" style="margin:6px 0"></div></div>
              <div><label>الرسالة</label><input type="text" id="msg-text" placeholder="اكتب رسالتك" required /></div>
            </div>
            <button type="submit" class="btn btn-gold">إرسال</button>
            <button type="button" id="rename-me" class="btn btn-purple">تغيير اسمي</button>
          </form>
        </div>
        <div id="msg-list"></div>
      </section>

      <section id="tab-notes" class="section">
        <div class="card">
          <h2>الإشعارات</h2>
          <button id="notes-read" class="btn btn-gold">تحديد الكل كمقروء</button>
          <button id="notes-perm" class="btn btn-purple">تفعيل إشعارات المتصفح</button>
        </div>
        <div id="notes-list"></div>
      </section>

      <p class="contact-link"><a href="#" onclick="event.preventDefault();openLegal('policy')">سياستنا</a> &nbsp;•&nbsp; <a href="#" onclick="event.preventDefault();openLegal('about')">من نحن</a> &nbsp;•&nbsp; <a href="#" onclick="event.preventDefault();openContact()">تواصل معنا</a></p>
      <footer>
        منصة <strong>أَثَر (Athar)</strong> — جميع الحقوق محفوظة للكاتب والكاتبة ولمالكة المنصة © ٢٠٢٦
      </footer>
    </div>
  </div>

  <script>
    const PUBLISHED_KEY = 'athar_published_works_v5';
    const PENDING_KEY = 'athar_pending_works_v5';
    const DISPLAY_MODE_KEY = 'athar_display_mode_v1';

    const ZERO_WIDTH_START = '\u200B';
    const ZERO_WIDTH_END = '\u200C';
    const BIT_ZERO = '\u200D';
    const BIT_ONE = '\u2060';

    let currentWorkId = null;
    let authorUnlocked = false;
    let ownerUnlocked = false;
    let currentWatermarkAuthor = 'أَثَر';

    const initialPublished = [
      {
        id: 'athar-pub-1',
        title: 'وصية القمر الفضي',
        author: 'أديب أَثَر',
        workType: 'رواية',
        genre: 'فانتازيا فيكتورية فرعونية',
        status: 'approved',
        content: 'في قلب قاعة تتعانق فيها الأعمدة الفرعونية المحفورة بالذهب مع الأقواس الفيكتورية الفضية، كان الصمت يحمل وقع خطوات الزمن.\nكل حرف يُكتب بصدق يترك أثرًا لا يمحى في ذاكرة المكان، مهما طال الليل أو تبدلت العصور.'
      }
    ];

    function showToast(msg) {
      const toast = document.getElementById('toast');
      toast.textContent = msg;
      toast.style.display = 'block';
      clearTimeout(window.__toastTimer);
      window.__toastTimer = setTimeout(() => { toast.style.display = 'none'; }, 3200);
    }

    function setDisplayMode(mode) {
      if (mode !== 'day' && mode !== 'reading' && mode !== 'navy') mode = 'black'; // ومنها الوضع البني المحذوف
      const body = document.body, root = document.documentElement, light = mode === 'day' || mode === 'reading';
      body.classList.remove('theme-day-silver', 'theme-reading-comfort', 'theme-black', 'theme-navy');
      body.classList.add({ day: 'theme-day-silver', reading: 'theme-reading-comfort', black: 'theme-black', navy: 'theme-navy' }[mode]);
      root.classList.toggle('light-mode', light);
      const bg = getComputedStyle(body).getPropertyValue('--bg-deep').trim();
      root.style.backgroundColor = bg;
      document.querySelector('meta[name="color-scheme"]').content = light ? 'only light' : 'dark';
      document.querySelector('meta[name="theme-color"]').content = bg;
      localStorage.setItem(DISPLAY_MODE_KEY, mode);

      document.querySelectorAll('.mode-btn').forEach((btn) => btn.classList.toggle('active-mode', btn.id === 'mode-' + mode));
      updateWatermark(currentWatermarkAuthor);
    }

    function getPublishedWorks() {
      try {
        const raw = localStorage.getItem(PUBLISHED_KEY);
        if (!raw) {
          localStorage.setItem(PUBLISHED_KEY, JSON.stringify(initialPublished));
          return initialPublished;
        }
        return JSON.parse(raw);
      } catch (e) { return initialPublished; }
    }

    function savePublishedWorks(list) { localStorage.setItem(PUBLISHED_KEY, JSON.stringify(list)); }

    function getPendingWorks() {
      try {
        const raw = localStorage.getItem(PENDING_KEY);
        return raw ? JSON.parse(raw) : [];
      } catch (e) { return []; }
    }

    function savePendingWorks(list) {
      localStorage.setItem(PENDING_KEY, JSON.stringify(list));
      updatePendingBadge();
    }

    function updatePendingBadge() {
      const pending = getPendingWorks();
      const countEl = document.getElementById('pending-count');
      const lockedNumEl = document.getElementById('locked-pending-num');
      if (countEl) countEl.textContent = pending.length;
      if (lockedNumEl) lockedNumEl.textContent = pending.length;
    }

    function encodeInvisibleWatermark(payloadObj) {
      const jsonStr = JSON.stringify(payloadObj);
      const bytes = new TextEncoder().encode(jsonStr);
      let bits = '';
      for (const b of bytes) bits += b.toString(2).padStart(8, '0');
      let encoded = ZERO_WIDTH_START;
      for (const ch of bits) encoded += ch === '1' ? BIT_ONE : BIT_ZERO;
      encoded += ZERO_WIDTH_END;
      return encoded;
    }

    function embedWatermarkInText(text, work) {
      const tag = encodeInvisibleWatermark({ platform: 'Athar', title: work.title, author: work.author });
      return text.split('\n').map((p, idx) => (p.trim() ? p + (idx === 0 ? tag : '') : p)).join('\n');
    }

    function extractInvisibleWatermark(text) {
      const startIdx = text.indexOf(ZERO_WIDTH_START);
      const endIdx = text.indexOf(ZERO_WIDTH_END);
      if (startIdx === -1 || endIdx === -1 || endIdx <= startIdx) return null;
      const body = text.slice(startIdx + 1, endIdx);
      let bits = '';
      for (const ch of body) {
        if (ch === BIT_ONE) bits += '1';
        else if (ch === BIT_ZERO) bits += '0';
      }
      if (bits.length < 8) return null;
      const byteArr = [];
      for (let i = 0; i + 8 <= bits.length; i += 8) byteArr.push(parseInt(bits.slice(i, i + 8), 2));
      try { return JSON.parse(new TextDecoder().decode(new Uint8Array(byteArr))); } catch (e) { return null; }
    }

    /* معرّف آمن داخل onclick: يتحول إلى نص ولا يُنفَّذ ككود */
    const jsArg = (v) => escapeHtml(JSON.stringify(String(v == null ? '' : v)));
    const okId = (v) => /^[A-Za-z0-9_-]{1,80}$/.test(String(v));
    function escapeHtml(str) {
      return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    }

    function renderLibrary() {
      const grid = document.getElementById('novels-grid');
      const works = filteredWorks();
      if (!works.length) {
        grid.innerHTML = '<div class="card"><p>لا توجد أعمال معتمدة في المكتبة بعد.</p></div>';
        return;
      }
      grid.innerHTML = works.map((w) => `
        <div class="novel-item">
          <div>
            ${w.cover ? `<img data-story="${w.id}" src="${w.cover}" alt="" style="cursor:pointer;width:90px;height:130px;object-fit:cover;border-radius:6px;float:right;margin-left:10px">` : ''}<span class="badge">${escapeHtml(w.workType || 'رواية')} • ${escapeHtml(w.genre || 'أدب')}</span> ${stBadge(w)} ${tagsHtml(w)}
            <h3>${escapeHtml(w.title)}</h3>
            <p>بقلم: <strong ${w.userId ? `style="cursor:pointer;text-decoration:underline" onclick="openProfile('${w.userId}')"` : ''}>${escapeHtml(w.author)}</strong>${vb(w.userId)}${w.ageRating && w.ageRating !== 'all' ? ' <span class="badge">+' + w.ageRating + '</span>' : ''}</p>
            <p style="margin-top: 8px; font-size: 0.9rem;">${escapeHtml((w.excerpt || w.content || '').slice(0, 130))}...</p>
          </div>
          <div><button class="btn btn-gold" onclick="openApprovedWork('${w.id}')">فتح القارئ</button> <button class="btn" onclick="toggleLib('${w.id}')">${inLib(w.id) ? '★ في مكتبتي' : '☆ حفظ في مكتبتي'}</button> <button class="btn" onclick="reportIt('work','${w.id}')">إبلاغ</button> <span>♥ ${likeCount(w.id)}</span> <span>👁 ${w.reads || 0}</span></div>
        </div>
      `).join('');
    }

    function renderOwnerQueue() {
      const container = document.getElementById('owner-queue-container');
      const lockedCard = document.getElementById('owner-locked-card');
      const statusText = document.getElementById('owner-status-text');
      const authBtn = document.getElementById('owner-auth-btn');

      if (!ownerUnlocked) {
        lockedCard.style.display = 'block';
        container.style.display = 'none';
        authBtn.textContent = 'دخول مالكة التطبيق';
        statusText.textContent = 'الوضع الحالي: مقفل — سجّلي الدخول بحساب المالكة لمراجعة النصوص المعلّقة واعتماد نشرها أو رفضها.';
        return;
      }

      lockedCard.style.display = 'none';
      container.style.display = 'block';
      authBtn.textContent = 'قفل لوحة المالكة';
      statusText.textContent = 'الوضع الحالي: مفتوح لمالكة التطبيق — راجعي النصوص المعلّقة قبل اعتماد نشرها في المكتبة.';

      const pending = getPendingWorks();
      if (!pending.length) {
        container.innerHTML = '<div class="card"><p>لا توجد روايات أو فصول معلّقة بانتظار المراجعة حالياً.</p></div>';
        return;
      }

      container.innerHTML = pending.map((item) => `
        <div class="card">
          <span class="badge">معلّق للمراجعة • ${escapeHtml(item.workType || 'عمل أدبي')}</span>
          <h3>${escapeHtml(item.title)}</h3>
          <p><strong>الكاتب / الكاتبة:</strong> ${escapeHtml(item.author)} — <strong>التصنيف:</strong> ${escapeHtml(item.genre || 'أدب')}</p>
          ${item.note ? `<p style="margin-top: 6px;"><strong>ملاحظة:</strong> ${escapeHtml(item.note)}</p>` : ''}
          <div class="preview-box" style="margin: 14px 0;">${escapeHtml(item.content)}</div>
          <div style="display: flex; gap: 10px; flex-wrap: wrap;">
            <button class="btn btn-approve" onclick="approveWork(${jsArg(item.id)})">اعتماد ونشر في المكتبة</button>
            <button class="btn btn-reject" onclick="rejectWork(${jsArg(item.id)})">رفض وحذف من الانتظار</button>
          </div>
        </div>
      `).join('');
    }

    function approveWork(id) {
      if (!ownerUnlocked) return;
      const pending = getPendingWorks();
      const target = pending.find((p) => p.id === id);
      if (!target) return;
      savePendingWorks(pending.filter((p) => p.id !== id));
      notify(target.author, `تم اعتماد «${target.title}» ونشره في المكتبة`, target.userId, 'work:' + id);
      const published = getPublishedWorks();
      published.unshift({ ...target, status: 'approved', approvedAt: new Date().toISOString() });
      savePublishedWorks(published);
      renderLibrary();
      renderOwnerQueue();
      cloudSetStatus(id, 'approved');
      showToast('تم اعتماد العمل ونشره في مكتبة أَثَر بعد مراجعتكِ');
    }

    function rejectWork(id) {
      if (!ownerUnlocked) return;
      const t = getPendingWorks().find((p) => p.id === id);
      cloudDelete(id);
      if (t) notify(t.author, `نعتذر، لم يتم اعتماد «${t.title}»`, t.userId);
      savePendingWorks(getPendingWorks().filter((p) => p.id !== id));
      renderOwnerQueue();
      showToast('تم رفض العمل وإزالته من قائمة الانتظار');
    }

    function updateWatermark(authorLabel) {
      const layer = document.getElementById('watermark-overlay');
      if (!layer) return;
      const label = authorLabel || currentWatermarkAuthor || 'أَثَر';
      const color = getComputedStyle(document.body).getPropertyValue('--watermark-color').trim() || '#8c6d46';
      const text = encodeURIComponent(`أَثَر • ${label}`);
      const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='260' height='160'><text x='20' y='85' fill='${encodeURIComponent(color)}' font-family='Cairo, sans-serif' font-size='18' font-weight='700' transform='rotate(-22 130 80)'>${text}</text></svg>`;
      layer.style.backgroundImage = `url("data:image/svg+xml,${svg}")`;
      layer.style.display = 'block';
      layer.style.visibility = 'visible';
    }

    function showWork(work) {
      currentWorkId = work.id;
      currentWatermarkAuthor = work.author || 'أَثَر';
      authorUnlocked = false;
      const contentEl = document.getElementById('reader-content');
      contentEl.classList.remove('author-unlocked');
      document.getElementById('toggle-author-mode-btn').textContent = 'تفعيل وضع الكاتب';
      document.getElementById('reader-title').textContent = work.title;
      document.getElementById('reader-meta').innerHTML = `الكاتب / الكاتبة: ${escapeHtml(work.author)}${vb(work.userId)} — ${escapeHtml(work.workType || 'رواية')} — التصنيف: ${escapeHtml(work.genre || 'أدب')}`;
      document.getElementById('reader-meta').insertAdjacentHTML('beforeend', ' ' + stBadge(work));
      readerChapters = parseChapters(work.content);
      const sp = pendingC !== null ? { ch: pendingC, pct: 0 } : getProg(work.id); pendingC = null;
      showChapter(work, sp.ch, sp.pct);
      document.getElementById('copyright-notice').textContent = `إشعار حقوق الملكية: نص معتمد ومملوك للكاتب/ة (${work.author}) عبر منصة أَثَر. يُمنع النسخ أو إعادة النشر لغير الكاتب.`;
      updateWatermark(work.author);
      switchTab('reader');
    }

    function switchTab(tabName) {
      document.querySelectorAll('.section').forEach((sec) => sec.classList.remove('active'));
      document.querySelectorAll('.nav-tabs .btn').forEach((btn) => btn.classList.toggle('btn-active', btn.dataset.tab === tabName));
      const target = document.getElementById(`tab-${tabName}`);
      if (target) target.classList.add('active');
      if (tabName === 'home') renderHome();
      if (tabName === 'writer') renderMyWorks();
      if (tabName === 'owner') renderOwnerQueue();
      if (tabName === 'mylib') renderMyLib();
      if (tabName === 'auth') updateAuthUI();
      if (tabName === 'status') loadStatuses();
      if (tabName === 'reports') loadReports();
      if (tabName === 'keys') loadKeys();
      if (tabName === 'profile') { if (!viewing && !searchMode && typeof user !== 'undefined' && user) viewing = user.id; renderProfile(); }
      if (tabName === 'messages') { renderMessages(); loadFollowing(); }
      if (tabName === 'notes') renderNotes();
    }

    document.getElementById('enter-platform-btn').addEventListener('click', () => {
      document.getElementById('splash-screen').style.display = 'none';
      document.getElementById('main-app').style.display = 'block';
      switchTab('home');
      cloudPull();
      updatePendingBadge();
      renderLibrary();
    });

    document.getElementById('go-splash').addEventListener('click', () => {
      document.getElementById('main-app').style.display = 'none';
      document.getElementById('splash-screen').style.display = 'flex';
    });

    document.querySelectorAll('.nav-tabs .btn').forEach((btn) => btn.addEventListener('click', () => switchTab(btn.dataset.tab)));

    document.getElementById('writer-form').addEventListener('submit', (e) => {
      e.preventDefault();
      if (sb && !user) { showToast('سجّلي الدخول أولًا لإرسال عمل'); switchTab('auth'); return; }
      if (editingId) { doEdit(); return; }
      const author = (sb && profile) ? profile.username : document.getElementById('author-input').value.trim();
      const title = document.getElementById('title-input').value.trim();
      const workType = document.getElementById('type-input').value;
      const genre = document.getElementById('genre-input').value.trim() || 'أدب';
      const passcode = document.getElementById('passcode-input').value.trim() || randomCode();
      const note = document.getElementById('note-input').value.trim();
      const ft = (document.getElementById('first-title').value || '').trim().replace(/^#+\s*/, '');
      const body = document.getElementById('content-input').value.trim();
      const content = (ft && !/^\s*##/.test(body)) ? '## ' + ft + '\n' + body : body;
      if (!author || !title || !content) return;

      const pending = getPendingWorks();
      pending.unshift({
        id: 'pending-' + Date.now(),
        author, title, workType, genre, passcode, note, content, completed: ['رواية', 'قصة قصيرة'].includes(workType) && document.getElementById('status-input').value === 'done', ageRating: document.getElementById('age-input').value, tags: parseTags(document.getElementById('tags-input').value), cover: pendingCover,
        status: 'pending_owner_review',
        submittedAt: new Date().toISOString()
      });
      savePendingWorks(pending);
      cloudSaveWork(pending[0]);
      if (!localStorage.getItem(ME_KEY)) localStorage.setItem(ME_KEY, author);
      if (!(sb && isTrusted())) notify(author, `تم إرسال «${title}» للمراجعة`, user && user.id);
      if (!(sb && profile && isTrusted())) notify(OWNER_NAME, `عمل جديد بانتظار المراجعة: «${title}» من ${author}`, adminId, 'tab:owner');
      e.target.reset(); pendingCover = '';
      showToast(sb && isTrusted() ? 'جارٍ نشر عملك مباشرة...' : 'تم تعليق النشر؛ العمل الآن في قائمة مراجعة مالكة التطبيق قبل ظهوره في المكتبة');
      if (sb) { closeStoryForm(); switchTab('writer'); } else switchTab('owner');
    });

    document.getElementById('owner-auth-btn').addEventListener('click', () => {
      if (ownerUnlocked) {
        if (sb) sb.auth.signOut();
        ownerUnlocked = false;
        renderOwnerQueue();
        showToast('تم قفل لوحة مراجعة مالكة التطبيق');
        return;
      }
      if (sb) ownerLoginCloud();
      else showToast('لوحة المالكة تحتاج الاتصال بالإنترنت وتسجيل الدخول بحسابها');
    });

    document.getElementById('toggle-author-mode-btn').addEventListener('click', async () => {
      const contentEl = document.getElementById('reader-content');
      if (authorUnlocked) {
        authorUnlocked = false;
        contentEl.classList.remove('author-unlocked');
        document.getElementById('toggle-author-mode-btn').textContent = 'تفعيل وضع الكاتب';
        showToast('تم تفعيل قفل الحماية للزوار');
        return;
      }
      const work = getPublishedWorks().find((n) => n.id === currentWorkId);
      const isAuthor = !!(sb && user && work && work.userId === user.id);
      if (sb && (ownerUnlocked || isAuthor)) {
        authorUnlocked = true; contentEl.classList.add('author-unlocked');
        document.getElementById('toggle-author-mode-btn').textContent = 'قفل وضع الكاتب'; showToast(ownerUnlocked ? 'تم الفتح بصلاحية المالكة' : 'تم الفتح لأنك صاحب العمل'); return;
      }
            const entered = prompt('أدخل أو أدخلي رمز مرور الكاتب لتفعيل النسخ للكاتب فقط:');
      if (entered !== null && await checkPass(work, entered)) {
        authorUnlocked = true;
        contentEl.classList.add('author-unlocked');
        document.getElementById('toggle-author-mode-btn').textContent = 'قفل وضع الكاتب';
        showToast('تم التحقق؛ النسخ متاح للكاتب/ة الآن');
      } else if (entered !== null) {
        showToast('رمز المرور غير صحيح؛ يظل النسخ محظوراً');
      }
    });

    document.getElementById('reader-content').addEventListener('copy', (e) => {
      if (!authorUnlocked) { e.preventDefault(); showToast('عذراً، نسخ النص محظور لغير الكاتب لحماية حقوق الملكية'); }
    });

    document.getElementById('reader-content').addEventListener('cut', (e) => {
      if (!authorUnlocked) { e.preventDefault(); showToast('عذراً، قص النص محظور لغير الكاتب'); }
    });

    document.getElementById('reader-content').addEventListener('contextmenu', (e) => {
      if (!authorUnlocked) { e.preventDefault(); showToast('القائمة محظورة داخل صفحة القراءة المحمية'); }
    });

    const observer = new MutationObserver(() => {
      const layer = document.getElementById('watermark-overlay');
      const stage = document.getElementById('reader-stage');
      if (!stage || !layer) return;
      if (!stage.contains(layer) || layer.style.display === 'none' || layer.style.visibility === 'hidden') {
        const fresh = document.createElement('div');
        fresh.id = 'watermark-overlay';
        fresh.className = 'watermark-layer';
        stage.prepend(fresh);
        updateWatermark(currentWatermarkAuthor);
        showToast('تمت إعادة بناء العلامة المائية المحمية تلقائياً');
      }
    });
    observer.observe(document.body, { childList: true, subtree: true, attributes: true });

    // توحيد الكتابة العربية قبل المقارنة: نتجاهل التشكيل والترقيم وأشكال الألف والياء والتاء المربوطة
    function normWords(t) {
      return String(t || '').replace(/!\[[^\]]*\]\([^)]*\)/g, ' ').replace(/[\u200B-\u200F\u2060\uFEFF\u064B-\u065F\u0670\u0640]/g, '').replace(/\*\*|__/g, '')
        .replace(/[أإآ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').toLowerCase().split(/[^\p{L}\p{N}]+/u).filter(Boolean);
    }
    // نسبة مقاطع النص (كل 4 كلمات متتالية) الموجودة داخل العمل
    function similarity(sample, text) {
      const hay = ' ' + normWords(text).join(' ') + ' ', n = Math.min(4, sample.length);
      let hit = 0; const total = sample.length - n + 1;
      for (let i = 0; i < total; i++) if (hay.includes(' ' + sample.slice(i, i + n).join(' ') + ' ')) hit++;
      return Math.round(hit / total * 100);
    }
    async function findSimilar(sample) {
      const found = [];
      for (let from = 0; ; from += 100) {
        let q = sb.from('works').select('id,title,author,content,status,created_at');
        q = ownerUnlocked ? q.in('status', ['approved', 'pending']) : q.eq('status', 'approved');
        const { data, error } = await q.order('created_at').order('id').range(from, from + 99);
        if (error) throw error;
        (data || []).forEach((w) => { const pct = similarity(sample, w.content); if (pct >= 30) found.push({ ...w, pct }); });
        if (!data || data.length < 100) return found;
      }
    }
    document.getElementById('inspect-btn').addEventListener('click', async (ev) => {
      const text = document.getElementById('forensics-input').value;
      const resultBox = document.getElementById('forensics-result');
      if (!text.trim()) { resultBox.innerHTML = '<p>يرجى لصق نص أولاً لإجراء الفحص.</p>'; return; }
      const mark = extractInvisibleWatermark(text), sample = normWords(text);
      let html = mark ? `<div class="novel-item"><span class="badge">تم العثور على بصمة رقمية</span>
        <p><strong>عنوان العمل:</strong> ${escapeHtml(mark.title || 'غير محدد')}</p><p><strong>الكاتب / الكاتبة:</strong> ${escapeHtml(mark.author || 'غير محدد')}</p></div>`
        : '<div class="novel-item"><p>لا توجد بصمة خفية في هذا النص.</p></div>';
      if (sample.length < 6) html += '<p>الصق 6 كلمات على الأقل لمقارنة النص بالأعمال.</p>';
      else if (sb) {
        ev.target.disabled = true; resultBox.innerHTML = '<p>جارٍ المقارنة بالأعمال...</p>';
        try {
          const list = await findSimilar(sample);
          html += list.length ? '<p>أعمال فيها نص مشابه (الأقدم أولًا):</p>' + list.map((w) => `<div class="novel-item"><span class="badge">تشابه ${w.pct}%</span>
            <p><strong>${escapeHtml(w.title)}</strong> — ${escapeHtml(w.author)}</p><p class="st-meta">أُضيف ${new Date(w.created_at).toLocaleDateString('ar-EG')}${w.status === 'pending' ? ' • بانتظار المراجعة' : ''}</p></div>`).join('')
            : '<p>لا يوجد نص مشابه في الأعمال المنشورة.</p>';
        } catch (e) { html += '<p>تعذّرت المقارنة، تأكد من الاتصال وحاول مرة أخرى.</p>'; }
        ev.target.disabled = false;
      }
      resultBox.innerHTML = html;
    });


    const LIB_KEY = 'athar_mylib_v1', MSG_KEY = 'athar_msgs_v1', NOTE_KEY = 'athar_notes_v1', ME_KEY = 'athar_me_v1', OWNER_NAME = 'المالكة';
    const jget = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) || d; } catch (e) { return d; } };
    const jset = (k, v) => localStorage.setItem(k, JSON.stringify(v));
    const myName = () => localStorage.getItem(ME_KEY) || '';
    function ensureMe() {
      let n = myName();
      if (!n) { n = (prompt('ما اسمك؟ يُستخدم لاستلام الرسائل والإشعارات') || '').trim(); if (n) localStorage.setItem(ME_KEY, n); }
      return n;
    }
    const inLib = (id) => jget(LIB_KEY, []).includes(id);
    function toggleLib(id) {
      let l = jget(LIB_KEY, []);
      l = l.includes(id) ? l.filter((x) => x !== id) : [id, ...l];
      jset(LIB_KEY, l); cloudLib(id, l.includes(id)); updateBadges(); renderLibrary(); renderMyLib();
      showToast(l.includes(id) ? 'تم الحفظ في مكتبتك' : 'تمت الإزالة من مكتبتك');
    }
    function notify(to, text, toId, link) {
      if (sb) {
        if (toId) { cloudInsert('notifications', { id: 'n' + Date.now() + Math.random().toString(36).slice(2, 8), to_id: toId, text, link: link || null }).then(() => { if (user && toId === user.id) cloudPull(); }); }
        return;
      }
      if (!to) return;
      const l = jget(NOTE_KEY, []);
      l.unshift({ id: 'n' + Date.now() + Math.random().toString(36).slice(2, 8), to, text, link: link || '', read: false, at: new Date().toISOString() });
      jset(NOTE_KEY, l); updateBadges();
    }
    const myNotes = () => jget(NOTE_KEY, []).filter((n) => n.to === myName() || (ownerUnlocked && n.to === OWNER_NAME));
    function updateBadges() {
      document.getElementById('lib-count').textContent = jget(LIB_KEY, []).length;
      const nUnread = myNotes().filter((n) => !n.read).length, nc = document.getElementById('note-count');
      nc.textContent = nUnread > 99 ? '99+' : nUnread; nc.classList.toggle('zero', nUnread === 0);
    }
    const fmt = (d) => new Date(d).toLocaleString('ar-EG');
    function renderMessages() {
      if (sb) return renderChats();
      const me = myName();
      document.getElementById('me-line').textContent = me ? `أنت مسجّل باسم: ${me}` : 'لم تحدد اسمك بعد؛ سيُطلب عند أول إرسال.';
      const l = jget(MSG_KEY, []).filter((m) => m.from === me || m.to === me);
      document.getElementById('msg-list').innerHTML = l.length ? l.map((m) => `
        <div class="card"><p><strong>${m.from === me ? 'إلى ' + escapeHtml(m.to) : 'من ' + escapeHtml(m.from)}</strong></p>
        <p>${escapeHtml(m.text)}</p><p style="font-size:.8rem">${fmt(m.at)}</p>
        ${m.to === me ? `<button class="btn" onclick="document.getElementById('msg-to').value='${escapeHtml(m.from).replace(/'/g, '')}'; document.getElementById('msg-text').focus()">رد</button>` : ''}</div>`).join('')
        : '<div class="card"><p>لا توجد رسائل.</p></div>';
    }
    document.getElementById('msg-form').addEventListener('submit', async (e) => {
      e.preventDefault();
      const to = document.getElementById('msg-to').value.trim(), text = document.getElementById('msg-text').value.trim();
      if (!to || !text) return;
      if (sb) {
        if (!user || !profile) { showToast('سجّلي الدخول أولًا'); return switchTab('auth'); }
        const { data: r } = await sb.from('profiles').select('id,username').eq('username', to).maybeSingle();
        if (!r) return showToast('لا يوجد عضو بهذا الاسم');
        const { error } = await sb.from('messages').insert({ id: 'm' + Date.now(), from_id: user.id, to_id: r.id, from_name: profile.username, to_name: r.username, text });
        if (error) return showToast(error.message);
        notify(r.username, `رسالة جديدة من ${profile.username}`, r.id, 'tab:messages');
        await cloudPull();
      } else {
        const from = ensureMe(); if (!from) return;
        const l = jget(MSG_KEY, []); l.unshift({ id: 'm' + Date.now(), from, to, text, at: new Date().toISOString() });
        jset(MSG_KEY, l); notify(to, `رسالة جديدة من ${from}`);
      }
      document.getElementById('msg-text').value = ''; renderMessages(); showToast('تم الإرسال');
    });
    document.getElementById('rename-me').addEventListener('click', () => {
      const n = (prompt('اسمك الجديد:') || '').trim();
      if (n) { localStorage.setItem(ME_KEY, n); renderMessages(); updateBadges(); }
    });
    document.getElementById('notes-read').addEventListener('click', () => {
      const ids = myNotes().map((n) => n.id);
      jset(NOTE_KEY, jget(NOTE_KEY, []).map((n) => ids.includes(n.id) ? { ...n, read: true } : n));
      cloudMarkRead(ids); updateBadges(); renderNotes();
    });
    document.getElementById('notes-perm').addEventListener('click', async () => {
      if (!window.Notification) return showToast('المتصفح لا يدعم الإشعارات');
      const r = await Notification.requestPermission();
      showToast(r === 'granted' ? 'تم تفعيل إشعارات المتصفح' : 'لم يتم السماح بالإشعارات');
    });
    updateBadges();


    /* ===== Supabase: الصق بيانات مشروعك هنا ===== */
    const SB_URL = 'https://igeacejspfomvoricjmu.supabase.co';
    const SB_KEY = 'sb_publishable_qkSQRfMfZhBG4ZUf6m0vPg_95PfiMay';
    const AUTH_HASH = location.hash;
    const sb = (window.supabase && SB_URL.startsWith('https://')) ? supabase.createClient(SB_URL, SB_KEY) : null;
    if (sb) sb.auth.onAuthStateChange((ev) => { if (ev === 'PASSWORD_RECOVERY') setTimeout(() => { document.getElementById('reset-modal').style.display = 'flex'; }, 0); });
    const randomCode = () => [...crypto.getRandomValues(new Uint8Array(8))].map((b) => b.toString(16).padStart(2, '0')).join('');
    const sha = async (t) => 'h:' + [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(t)))].map((b) => b.toString(16).padStart(2, '0')).join('');
    async function passOk(entered, expected) { return expected.startsWith('h:') ? (await sha(entered)) === expected : entered === expected; }
    const toWork = (r) => ({ id: r.id, title: r.title, author: r.author, workType: r.work_type, genre: r.genre, passcode: r.passcode, note: r.note, content: r.content, status: r.status, submittedAt: r.created_at, userId: r.user_id, completed: !!r.completed, ageRating: r.age_rating === '16' ? '16' : 'all', reads: r.reads, updatedAt: r.updated_at, tags: Array.isArray(r.tags) ? r.tags.filter((t) => typeof t === 'string') : [], cover: /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+\/=]+$/.test(r.cover || '') ? r.cover : '' });
    async function cloudSaveWork(w) {
      if (!sb) return;
      const { error } = await sb.from('works').insert({ id: w.id, title: w.title, author: w.author, work_type: w.workType, completed: !!w.completed, genre: w.genre, age_rating: w.ageRating, tags: w.tags || [], cover: w.cover || null, user_id: user && user.id, passcode: await sha(w.passcode), note: w.note, content: w.content, status: 'pending' });
      if (error) showToast('تعذّر الإرسال للسحابة: ' + error.message);
      else if (profile && isTrusted()) { showToast('تم نشر عملك مباشرة'); cloudPull(); }
    }
    async function cloudSetStatus(id, status) { if (sb) { const { error } = await sb.from('works').update({ status }).eq('id', id); if (error) showToast('خطأ: ' + error.message); updateReviewBadge(); } }
    async function cloudDelete(id) { if (sb) { await sb.from('works').delete().eq('id', id); updateReviewBadge(); } }
    async function cloudInsert(table, row) { if (sb) await sb.from(table).insert(row); }
    async function cloudMarkRead(ids) { if (sb && ids.length) await sb.from('notifications').update({ read: true }).in('id', ids); }
    let user = null, profile = null, adminId = null, signupMode = false;
    async function cloudLib(id, on) {
      if (!sb || !user) return;
      if (on) await sb.from('library').insert({ user_id: user.id, work_id: id });
      else await sb.from('library').delete().eq('user_id', user.id).eq('work_id', id);
    }
    async function cloudPull() {
      if (!sb || !navigator.onLine) return;
      try {
        await sb.rpc('publish_due_chapters');
        await pullPublished();
        if (ownerUnlocked) {
          const pen = await sb.from('works').select(OWN_COLS).eq('status', 'pending').order('created_at', { ascending: false });
          if (pen.data) localStorage.setItem(PENDING_KEY, JSON.stringify(pen.data.map(toWork)));
        }
        if (user && profile) {
          await pullMessages();
          const nt = await sb.from('notifications').select('*').order('created_at', { ascending: false });
          if (nt.data) jset(NOTE_KEY, nt.data.map((n) => ({ id: n.id, to: profile.username, text: n.text, link: n.link || '', read: n.read, at: n.created_at })));
          const lb = await sb.from('library').select('work_id,list_id');
          if (lb.data) { jset(LIB_KEY, lb.data.map((x) => x.work_id)); libList = {}; lb.data.forEach((x) => { if (x.list_id) libList[x.work_id] = x.list_id; }); }
          await loadLists();
          const pg = await sb.from('reading_progress').select('*');
          if (pg.data) { const pr = jget(PROG_KEY, {}); pg.data.forEach((x) => pr[x.work_id] = { ch: x.chapter, pct: x.pct / 100, t: +new Date(x.updated_at) }); jset(PROG_KEY, pr); }
        }
        const tr = await sb.from('profiles').select('id').or('trusted.eq.true,is_admin.eq.true');
        trustedIds = new Set((tr.data || []).map((x) => x.id));
        await loadLikes();
        renderLibrary(); updatePendingBadge(); updateBadges(); renderOwnerQueue(); refreshReaderLike(); renderHome(); updateReviewBadge();
        if (pendingW && getPublishedWorks().some((x) => x.id === pendingW)) { const wid = pendingW; pendingW = null; const eb = document.getElementById('enter-platform-btn'); if (eb) eb.click(); setTimeout(() => openApprovedWork(wid), 0); }
        const act = document.querySelector('.section.active');
        if (act && act.id === 'tab-messages') renderMessages();
        if (act && act.id === 'tab-notes') renderNotes();
        if (act && act.id === 'tab-mylib') renderMyLib();
      } catch (e) { console.warn(e); }
    }
    function updateAuthUI() {
      const nav = document.getElementById('auth-nav'); if (!nav) return;
      document.body.classList.toggle('is-owner', ownerUnlocked);
      const logged = !!(sb && user && profile);
      nav.title = logged ? profile.username : 'دخول / تسجيل'; nav.setAttribute('aria-label', nav.title);
      nav.innerHTML = logged && profile.avatar && AV_OK.test(profile.avatar) ? `<img src="${profile.avatar}" alt="" style="width:28px;height:28px;border-radius:50%;object-fit:cover">` : ICON_ACCOUNT;
      document.getElementById('auth-out').style.display = logged ? 'none' : 'block';
      document.getElementById('auth-in').style.display = logged ? 'block' : 'none';
      if (logged) document.getElementById('auth-hello').textContent = `مرحباً ${profile.username}` + (ownerUnlocked ? ' (مالكة المنصة)' : '') + (profile.banned ? ' (محظور من النشر)' : '');
      document.getElementById('auth-avatar').innerHTML = logged ? avatarHtml(profile.avatar, profile.username, 70) : '';
      const sa = document.getElementById('set-account');
      if (sa) sa.innerHTML = !sb ? '' : (logged
        ? `<p>الحساب: <strong>${escapeHtml(profile.username)}</strong></p><button class="btn btn-reject" onclick="document.getElementById('settings-modal').style.display='none';document.getElementById('auth-logout').click()">تسجيل الخروج</button>`
        : `<button class="btn btn-gold" onclick="document.getElementById('settings-modal').style.display='none';switchTab('auth')">تسجيل الدخول / إنشاء حساب</button>`);
      const ai = document.getElementById('author-input');
      if (ai && sb) { ai.value = logged ? profile.username : ''; ai.readOnly = logged; }
      const rn = document.getElementById('rename-me'); if (rn && sb) rn.style.display = 'none';
    }
    async function loadUser() {
      if (!sb) return;
      const { data } = await sb.auth.getSession();
      user = data.session ? data.session.user : null; profile = null;
      if (user) {
        const r = await sb.from('profiles').select('*').eq('id', user.id).maybeSingle();
        profile = r.data;
        if (profile) localStorage.setItem(ME_KEY, profile.username);
      }
      ownerUnlocked = !!(profile && profile.is_admin);
      const a = await sb.rpc('admin_id'); adminId = a.data || null;
      updateAuthUI(); await cloudPull();
    }
    function ownerLoginCloud() {
      if (!user) { showToast('سجّلي الدخول بحساب المالكة أولًا'); switchTab('auth'); }
      else showToast(ownerUnlocked ? 'أنتِ مسجّلة كمالكة' : 'هذا الحساب ليس حساب المالكة');
    }
    document.getElementById('auth-toggle').addEventListener('click', () => {
      signupMode = !signupMode;
      document.getElementById('auth-name-wrap').style.display = signupMode ? 'block' : 'none';
      document.getElementById('auth-agree-wrap').style.display = signupMode ? 'block' : 'none';
      document.getElementById('auth-forgot').style.display = signupMode ? 'none' : 'block';
      document.getElementById('auth-title').textContent = signupMode ? 'إنشاء حساب جديد' : 'تسجيل الدخول';
      document.getElementById('auth-submit').textContent = signupMode ? 'إنشاء الحساب' : 'دخول';
      document.getElementById('auth-toggle').textContent = signupMode ? 'لدي حساب؟ تسجيل الدخول' : 'ليس لدي حساب؟ إنشاء حساب';
    });
    document.getElementById('auth-form').addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!sb) return showToast('الموقع غير مربوط بقاعدة البيانات');
      const email = document.getElementById('auth-email').value.trim(), password = document.getElementById('auth-pass').value;
      if (signupMode) {
        const username = document.getElementById('auth-name').value.trim();
        if (!USERNAME_RE.test(username)) return showToast('اسم المستخدم من 3 إلى 30 حرفًا (حروف وأرقام ومسافة و _ - .)');
        if (!consentGiven) return openConsent();
        consentGiven = false;
        const { data, error } = await sb.auth.signUp({ email, password, options: { data: { username, terms_accepted_at: new Date().toISOString() } } });
        if (error) return showToast(/database/i.test(error.message) ? 'اسم المستخدم مستخدم بالفعل' : error.message);
        if (!data.session) return showToast('تم إنشاء الحساب؛ أكّدي بريدك ثم سجّلي الدخول');
      } else {
        const { error } = await sb.auth.signInWithPassword({ email, password });
        if (error) return showToast('البريد أو كلمة المرور غير صحيحة');
      }
      e.target.reset(); await loadUser(); switchTab('library'); showToast('تم تسجيل الدخول');
    });
    /* ===== إشعارات الموبايل ===== */
    const VAPID_PUBLIC = 'BNfw1lYrUYhPzIsjEt8n3MvYeYCdjlx9bnuJG2vKpwdqeV3sS8N7r5vfANlOAwQEWPOMlkOcm_7gTw6X7QFNwl4';
    const pushSupported = () => 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window;
    async function currentPush() {
      if (!pushSupported()) return null;
      const reg = await navigator.serviceWorker.getRegistration();
      return reg ? reg.pushManager.getSubscription() : null;
    }
    async function drawPushBtn() {
      const on = await currentPush().catch(() => null);
      document.getElementById('push-btn').textContent = on ? '🔕 إيقاف إشعارات الموبايل' : '🔔 تفعيل إشعارات الموبايل';
    }
    async function removePush() {
      const s = await currentPush().catch(() => null); if (!s) return;
      try { if (sb && user) await sb.from('push_subscriptions').delete().eq('endpoint', s.endpoint); } catch (e) {}
      await s.unsubscribe().catch(() => {});
    }
    async function togglePush() {
      if (!pushSupported()) return showToast('المتصفح لا يدعم الإشعارات. على الآيفون أضيفي الموقع للشاشة الرئيسية أولًا');
      if (!sb || !user) return showToast('سجّلي الدخول أولًا');
      try {
        if (await currentPush()) { await removePush(); showToast('تم إيقاف الإشعارات'); return drawPushBtn(); }
        if (await Notification.requestPermission() !== 'granted') return showToast('لم يُسمح بالإشعارات. فعّليها من إعدادات المتصفح');
        const reg = await navigator.serviceWorker.ready;
        const raw = atob((VAPID_PUBLIC + '='.repeat((4 - VAPID_PUBLIC.length % 4) % 4)).replace(/-/g, '+').replace(/_/g, '/'));
        const s = await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: Uint8Array.from(raw, (c) => c.charCodeAt(0)) });
        const { error } = await sb.rpc('save_push', { s: s.toJSON() });
        if (error) { await s.unsubscribe(); throw error; }
        showToast('تم تفعيل الإشعارات');
      } catch (e) { showToast('تعذّر تفعيل الإشعارات: ' + e.message); }
      drawPushBtn();
    }
    document.getElementById('settings-btn').addEventListener('click', drawPushBtn);
    // فتح الإشعار بعد الضغط عليه
    async function openFromPush(id) {
      for (let i = 0; i < 20 && !user; i++) await new Promise((r) => setTimeout(r, 500));
      if (!user) return;
      await cloudPull();
      document.getElementById('splash-screen').style.display = 'none';
      document.getElementById('main-app').style.display = 'block';
      openNote(id);
    }
    if ('serviceWorker' in navigator) navigator.serviceWorker.addEventListener('message', (e) => { if (e.data && e.data.openNote) openFromPush(e.data.openNote); });

    document.getElementById('auth-logout').addEventListener('click', async () => {
      await removePush();
      try { await sb.auth.signOut({ scope: 'local' }); } catch (e) {}
      Object.keys(localStorage).filter((k) => /^sb-.*-auth-token/.test(k)).forEach((k) => localStorage.removeItem(k));
      [MSG_KEY, NOTE_KEY, LIB_KEY, ME_KEY, PENDING_KEY, PROG_KEY].forEach((k) => localStorage.removeItem(k));
      showToast('تم تسجيل الخروج');
      setTimeout(() => location.reload(), 350);
    });

    let viewing = null;
    function openProfile(id) {
      if (!sb) return showToast('الملفات الشخصية تحتاج الاتصال بقاعدة البيانات');
      viewing = id; searchMode = false; profTab = 'about'; switchTab('profile');
    }
    const linkName = (id, n) => `<a href="#" style="text-decoration:underline" onclick="event.preventDefault();openProfile(${jsArg(id)})">${escapeHtml(n)}</a>`;
    async function toggleFollow(id, isF) {
      if (!user) return;
      if (isF) await sb.from('follows').delete().eq('follower_id', user.id).eq('followed_id', id);
      else { await sb.from('follows').insert({ follower_id: user.id, followed_id: id }); notify('', `${profile.username} بدأ بمتابعتك`, id, 'profile:' + user.id); }
      renderProfile();
    }
    async function editBio() {
      const t = prompt('اكتبي نبذة قصيرة عنك:', ''); if (t === null) return;
      const { error } = await sb.from('profiles').update({ bio: t.trim().slice(0, 200) }).eq('id', user.id);
      if (error) return showToast(error.message);
      renderProfile();
    }
    document.getElementById('member-search').addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!sb) return showToast('غير متصل بقاعدة البيانات');
      const q = document.getElementById('member-q').value.trim();
      const { data } = await sb.from('profiles').select('id').eq('username', q).maybeSingle();
      if (!data) return showToast('لا يوجد عضو بهذا الاسم');
      openProfile(data.id);
    });

    const BGS = ['#54c265', '#6b3e26', '#2f5d50', '#3b4a7a', '#7a3b5c', '#8a6d1f', '#222222'];
    let stBg = BGS[0], stList = [], stIdx = 0, stGroups = {}, stSeen = new Set();
    const stAgo = (d) => { const m = Math.max(0, Math.floor((Date.now() - new Date(d)) / 6e4)); return m < 60 ? m + ' د' : Math.floor(m / 60) + ' س'; };
    function drawColors() {
      document.getElementById('st-colors').innerHTML = BGS.map((c) => `<button type="button" onclick="stBg='${c}';drawColors();document.getElementById('st-colors').hidden=true" style="width:30px;height:30px;border-radius:50%;margin:4px;background:${c};border:${c === stBg ? '3px solid #fff' : '1px solid #888'}"></button>`).join('');
      document.getElementById('st-compose').style.background = stBg;
    }
    function openCompose(photo) {
      if (!sb || !user) { showToast('سجّلي الدخول أولًا'); return switchTab('auth'); }
      clearStImage(); drawColors(); document.getElementById('st-colors').hidden = true;
      document.getElementById('st-compose').style.display = 'flex';
      if (photo) document.getElementById('st-file').click(); else document.getElementById('st-text').focus();
    }
    function closeCompose() { clearStImage(); document.getElementById('st-compose').style.display = 'none'; }
    async function loadStatuses() {
      drawColors();
      const strip = document.getElementById('st-strip');
      if (!sb || !user) { strip.innerHTML = '<div class="card"><p>سجّلي الدخول لرؤية الحالات.</p></div>'; return; }
      const since = new Date(Date.now() - 864e5).toISOString();
      const [r, v] = await Promise.all([
        sb.from('statuses').select('*').gt('created_at', since).order('created_at'),
        sb.from('status_views').select('status_id').eq('viewer_id', user.id)]);
      stSeen = new Set((v.data || []).map((x) => x.status_id));
      stGroups = {}; (r.data || []).forEach((x) => (stGroups[x.user_id] = stGroups[x.user_id] || []).push(x));
      const ids = Object.keys(stGroups), names = {}, avs = {};
      if (ids.length) { const q = await sb.from('profiles').select('id,username,avatar').in('id', ids); (q.data || []).forEach((x) => { names[x.id] = x.username; avs[x.id] = x.avatar; }); }
      const unseen = (id) => stGroups[id].some((x) => !stSeen.has(x.id) && x.user_id !== user.id);
      ids.sort((a, b) => (a === user.id ? -1 : b === user.id ? 1 : unseen(b) - unseen(a)));
      const myPic = avatarHtml(profile && profile.avatar, profile && profile.username, 56), own = stGroups[user.id];
      const when = (id) => 'منذ ' + stAgo(stGroups[id][stGroups[id].length - 1].created_at);
      const mine = `<div class="st-row" onclick="${own ? `viewStatus('${user.id}')` : 'openCompose()'}"><span class="st-add">${own ? `<span ${ringAttrs(own.map(() => true))}>${myPic}</span>` : myPic}<span class="st-plus" onclick="event.stopPropagation();openCompose()">+</span></span><div><strong>${own ? 'حالتي' : 'إضافة حالة'}</strong><div class="st-meta">${own ? when(user.id) : 'شاركي فكرة أو صورة'}</div></div></div>`;
      const others = ids.filter((id) => id !== user.id);
      strip.innerHTML = mine + '<p class="st-meta">آخر التحديثات</p>' + (others.map((id) => `<div class="st-row" onclick="viewStatus('${id}')"><span ${ringAttrs(stGroups[id].map((x) => !stSeen.has(x.id)))}>${avatarHtml(avs[id], names[id], 56)}</span><div><strong dir="auto">${escapeHtml(names[id] || '؟')}</strong>${vb(id)}<div class="st-meta">${when(id)}</div></div></div>`).join('') || '<p>لا حالات حالياً. تابعي أعضاء لترين حالاتهم.</p>');
    }
    var stWho = {}, ringSegs = {};
    function viewStatus(uid) { stWho = {}; stList = stGroups[uid] || []; stIdx = 0; showSt(); }
    async function showSt() {
      const v = document.getElementById('st-view'), s = stList[stIdx];
      if (!s) { v.style.display = 'none'; loadStatuses(); return; }
      const mine = s.user_id === user.id; let extra = '';
      if (mine) {
        const r = await sb.from('status_views').select('viewer_id').eq('status_id', s.id), ids = (r.data || []).map((x) => x.viewer_id); let nm = [];
        if (ids.length) { const q = await sb.from('profiles').select('username').in('id', ids); nm = (q.data || []).map((x) => x.username); }
        setTimeout(() => paintStatusLike(s.id, true), 0); extra = `<div id="st-like"></div><p>شاهدها: ${nm.length ? nm.map(escapeHtml).join('، ') : 'لا أحد بعد'}</p><button class="btn btn-reject" onclick="delSt(${jsArg(s.id)})">حذف</button>`;
      } else { sb.from('status_views').insert({ status_id: s.id, viewer_id: user.id }).then(() => {}); ringMap[s.user_id] = stList.some((x, n) => n > stIdx && !stSeen.has(x.id)); stSeen.add(s.id);
        setTimeout(() => paintStatusLike(s.id, false), 0);
        extra = `<div class="st-bottom" dir="rtl"><span id="st-like"><button type="button" class="st-ic" aria-label="إعجاب">♡</button></span><input type="text" id="st-reply" maxlength="300" placeholder="رد على الحالة..." enterkeyhint="send" onkeydown="if(event.key==='Enter')replyStatus()" /><button type="button" class="st-ic" onclick="replyStatus()" aria-label="إرسال" title="إرسال"><svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" style="transform:scaleX(-1)"><path d="M2 21l21-9L2 3v7l15 2-15 2z"/></svg></button></div>`; }
      if (!stWho[s.user_id]) { const q = await sb.from('profiles').select('username,avatar').eq('id', s.user_id).maybeSingle(); stWho[s.user_id] = q.data || {}; }
      if (stList[stIdx] !== s) return; // ضغط المستخدم للتالي أثناء التحميل
      v.style.display = 'flex'; v.classList.remove('paused');
      v.style.cssText += `;background:${s.image ? '#000' : s.bg};color:#fff;flex-direction:column;align-items:center;justify-content:space-between;padding:20px;text-align:center`;
      const who = stWho[s.user_id];
      if (!mine && ringSegs[s.user_id]) ringSegs[s.user_id][stIdx] = false;
      v.innerHTML = `<div style="width:100%"><div class="st-bars" dir="ltr">${stList.map((x, n) => `<i class="${n < stIdx ? 'on' : n === stIdx ? 'cur' : ''}"></i>`).join('')}</div>
        <div class="st-head" dir="ltr"><button type="button" class="st-hbtn" onclick="stIdx=stList.length;showSt()" aria-label="رجوع">←</button>${avatarHtml(who.avatar, who.username, 42)}<div class="st-who"><strong dir="auto">${escapeHtml(who.username || '؟')}</strong><span dir="rtl">${stAgo(s.created_at)}</span></div>${mine ? '' : `<details class="st-menu"><summary aria-label="المزيد">⋮</summary><div dir="rtl"><button type="button" class="btn" onclick="this.closest('details').open=false;reportIt('status',${jsArg(s.id)})">إبلاغ</button></div></details>`}</div></div>
        ${s.image && AV_OK.test(s.image) ? `<div class="st-pic"><img src="${s.image}" alt=""></div>${s.text === '📷' ? '' : `<div class="st-cap"><div class="st-cap-text" dir="auto">${escapeHtml(s.text)}</div><button type="button" class="st-more" hidden onclick="toggleCap(this)">قراءة المزيد</button></div>`}` : `<div dir="auto" style="margin:auto 0;font-size:1.6rem;line-height:1.8;max-width:600px;max-height:65vh;overflow-y:auto;white-space:pre-wrap;overflow-wrap:anywhere">${escapeHtml(s.text)}</div>`}
        <div style="width:100%;max-width:600px">${extra}</div>`;
      const cap = v.querySelector('.st-cap-text');
      if (cap && cap.scrollHeight > cap.clientHeight + 2) v.querySelector('.st-more').hidden = false;
    }
    function toggleCap(b) {
      const open = b.parentElement.classList.toggle('open');
      b.textContent = open ? 'عرض أقل' : 'قراءة المزيد';
      document.getElementById('st-view').classList.toggle('paused', open);
    }
    // انتهاء شريط الحالة الحالية ينقل للتالية
    document.getElementById('st-view').addEventListener('animationend', (e) => { if (e.animationName === 'stFill') { stIdx++; showSt(); } });
    // التنقل بالنقر: يمين الشاشة للتالي، ويسارها للسابق
    let stTyping = false;
    document.getElementById('st-view').addEventListener('pointerdown', () => { stTyping = !!document.activeElement && document.activeElement.id === 'st-reply'; });
    document.getElementById('st-view').addEventListener('click', (e) => {
      if (e.target.closest('button, input, a, summary, .st-bottom, .st-cap.open')) return;
      const menu = document.querySelector('#st-view .st-menu[open]'); if (menu) { menu.open = false; return; }
      if (stTyping) { stTyping = false; const r = document.getElementById('st-reply'); if (r) r.blur(); return; }
      const view = document.getElementById('st-view'), x = e.clientX / window.innerWidth;
      if (x > 1 / 3 && x < 2 / 3) { view.classList.toggle('paused'); return; } // النص: إيقاف/تشغيل
      if (x > 1 / 2) stIdx++; else if (stIdx > 0) stIdx--; else return;
      showSt();
    });
    let stImage = '';
    function clearStImage() { document.getElementById('st-text').placeholder = 'اكتبي حالتك...'; document.getElementById('st-compose').classList.remove('has-img'); stImage = ''; document.getElementById('st-file').value = ''; document.getElementById('st-preview').style.display = 'none'; }
    document.getElementById('st-file').addEventListener('change', (e) => {
      const f = e.target.files[0]; if (!f) return;
      const url = URL.createObjectURL(f), img = new Image();
      img.onload = () => {
        const k = Math.min(1, 900 / Math.max(img.width, img.height)), c = document.createElement('canvas');
        c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
        const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.drawImage(img, 0, 0, c.width, c.height);
        URL.revokeObjectURL(url); stImage = c.toDataURL('image/jpeg', 0.72);
        document.getElementById('st-preview-img').src = stImage; document.getElementById('st-preview').style.display = 'flex'; document.getElementById('st-compose').classList.add('has-img'); document.getElementById('st-text').placeholder = 'أضيفي تعليقًا...'; document.getElementById('st-colors').hidden = true;
      };
      img.onerror = () => { URL.revokeObjectURL(url); clearStImage(); showToast('تعذّر فتح الصورة'); };
      img.src = url;
    });
    async function delSt(id) { await sb.from('statuses').delete().eq('id', id); stList = stList.filter((x) => x.id !== id); showSt(); }
    document.getElementById('st-post').addEventListener('click', async () => {
      if (!sb || !user) { showToast('سجّلي الدخول أولًا'); return switchTab('auth'); }
      const t = document.getElementById('st-text').value.trim(); if (!t && !stImage) return showToast('اكتب نصًا أو أضف صورة');
      const { error } = await sb.from('statuses').insert({ id: 's' + Date.now(), user_id: user.id, text: t || '📷', bg: stBg, ...(stImage ? { image: stImage } : {}) });
      if (error) return showToast(error.message);
      document.getElementById('st-text').value = ''; clearStImage(); closeCompose(); showToast('تم نشر الحالة'); loadStatuses();
    });

    const visibleAge = () => true;
    async function reportIt(kind, id) {
      if (!sb || !user) { showToast('سجّلي الدخول للإبلاغ'); return switchTab('auth'); }
      const r = (prompt('سبب البلاغ:') || '').trim(); if (!r) return;
      const { error } = await sb.from('reports').insert({ id: 'r' + Date.now(), reporter_id: user.id, kind, target_id: id, reason: r.slice(0, 300) });
      showToast(error ? error.message : 'تم إرسال البلاغ للمالكة');
    }
    async function setBan(uid, flag) {
      const { error } = await sb.rpc('set_banned', { uid, flag });
      showToast(error ? error.message : (flag ? 'تم الحظر' : 'تم رفع الحظر'));
      if (document.getElementById('tab-profile').classList.contains('active')) renderProfile();
    }
    let repCache = {};
    const KIND = { work: 'عمل', status: 'حالة', member: 'عضو', comment: 'تعليق', message: 'رسالة' };
    async function loadReports() {
      const box = document.getElementById('reports-box');
      if (!sb || !ownerUnlocked) { box.innerHTML = '<div class="card"><p>هذه الصفحة للمالكة فقط.</p></div>'; return; }
      loadQueue(); loadTickets();
      const { data } = await sb.from('reports').select('*').eq('resolved', false).order('created_at', { ascending: false });
      repCache = {}; (data || []).forEach((x) => repCache[x.id] = x);
      // النسخ السابقة للرسائل والتعليقات المبلّغ عنها (للمالكة فقط)
      const edits = {};
      for (const kind of ['message', 'comment']) {
        const ids = (data || []).filter((x) => x.kind === kind).map((x) => x.target_id); if (!ids.length) continue;
        const q = await sb.from(kind + '_edits').select('*').in(kind + '_id', ids).order('edited_at');
        (q.data || []).forEach((e) => (edits[e[kind + '_id']] = edits[e[kind + '_id']] || []).push(e.old_text));
      }
      box.innerHTML = (data || []).length ? data.map((x) => `<div class="card"><p><strong>${KIND[x.kind]}</strong> — ${escapeHtml(x.reason)}</p><p style="white-space:pre-wrap">${escapeHtml(x.snapshot || '')}</p>${edits[x.target_id] ? `<p class="st-meta" style="white-space:pre-wrap">تم التعديل. النص الأصلي: ${escapeHtml(edits[x.target_id][0])}${edits[x.target_id].slice(1).map((t) => '\nنسخة لاحقة: ' + escapeHtml(t)).join('')}</p>` : ''}<p style="font-size:.8rem">${fmt(x.created_at)}</p>
        ${x.kind === 'work' ? `<button class="btn" onclick="openApprovedWork(${jsArg(x.target_id)})">فتح العمل</button>` : ''}${x.kind === 'member' ? `<button class="btn" onclick="openProfile(${jsArg(x.target_id)})">فتح الملف</button>` : ''}
        ${x.kind !== 'member' ? `<button class="btn btn-reject" onclick="repAct(${jsArg(x.id)},'delete')">حذف المحتوى</button>` : ''}
        <button class="btn btn-reject" onclick="repAct(${jsArg(x.id)},'ban')">حظر صاحبه</button> <button class="btn btn-gold" onclick="repAct(${jsArg(x.id)},'done')">تم</button></div>`).join('')
        : '<div class="card"><p>لا بلاغات جديدة.</p></div>';
    }
    async function repAct(id, act) {
      const x = repCache[id]; if (!x) return;
      if (x.kind === 'comment' || x.kind === 'message') {
        if (act === 'delete') { const { error } = await sb.rpc('admin_delete_reported', { rid: id }); if (error) return showToast(error.message); }
        if (act === 'ban' && x.target_user) await setBan(x.target_user, true);
        await sb.from('reports').update({ resolved: true }).eq('id', id); return loadReports();
      }
      const tbl = x.kind === 'work' ? 'works' : 'statuses';
      if (act === 'delete') await sb.from(tbl).delete().eq('id', x.target_id);
      if (act === 'ban') {
        let uid = x.target_id;
        if (x.kind !== 'member') { const r = await sb.from(tbl).select('user_id').eq('id', x.target_id).maybeSingle(); uid = r.data && r.data.user_id; }
        if (uid) await setBan(uid, true); else showToast('المحتوى محذوف ولا يمكن معرفة صاحبه');
      }
      await sb.from('reports').update({ resolved: true }).eq('id', id);
      loadReports();
    }

    const PROG_KEY = 'athar_prog_v1';
    let readerChapters = [], readerIdx = 0, progTimer = null, scrollTimer = null;
    const getProg = (id) => (jget(PROG_KEY, {})[id]) || { ch: 0, pct: 0 };
    function parseChapters(t) {
      const out = []; let cur = { title: '', lines: [] };
      String(t || '').split('\n').forEach((l) => {
        const m = l.match(/^\s*##+\s*(.+?)\s*$/);
        if (m) { if (cur.lines.join('').trim() || cur.title) out.push(cur); cur = { title: m[1], lines: [] }; } else cur.lines.push(l);
      });
      if (cur.lines.join('').trim() || cur.title) out.push(cur);
      if (!out.length) return [{ title: '', text: String(t || '') }];
      return out.map((c) => ({ title: c.title || (out.length > 1 ? 'المقدمة' : ''), text: c.lines.join('\n').trim() }));
    }
    function saveProg(id, ch, pct, now) {
      const p = jget(PROG_KEY, {}); p[id] = { ch, pct, t: Date.now() }; jset(PROG_KEY, p);
      if (sb && user) {
        clearTimeout(progTimer);
        progTimer = setTimeout(() => sb.from('reading_progress').upsert({ user_id: user.id, work_id: id, chapter: ch, pct: Math.round(pct * 100), updated_at: new Date().toISOString() }).then(() => {}), now ? 300 : 4000);
      }
    }
    function showChapter(work, i, pct) {
      readerIdx = Math.max(0, Math.min(i || 0, readerChapters.length - 1));
      const ch = readerChapters[readerIdx], multi = readerChapters.length > 1;
      renderParas(embedWatermarkInText(ch.text, work));
      document.getElementById('reader-chtitle').textContent = ch.title || (multi ? 'الفصل ' + (readerIdx + 1) : '');
      document.getElementById('ch-menu').style.display = '';
      document.getElementById('chapter-nav').style.display = multi ? 'block' : 'none';
      document.getElementById('chapter-nav-bottom').style.display = multi ? 'block' : 'none';
      document.getElementById('ch-prev').style.visibility = readerIdx > 0 ? '' : 'hidden';
      document.getElementById('ch-next').style.visibility = readerIdx < readerChapters.length - 1 ? '' : 'hidden';
      if (multi) document.getElementById('chapter-sel').innerHTML = readerChapters.map((c, k) => `<option value="${k}" ${k === readerIdx ? 'selected' : ''}>${k + 1}. ${escapeHtml(c.title || 'فصل')}</option>`).join('');
      saveProg(work.id, readerIdx, pct || 0, true);
      loadComments(); refreshReaderLike(); bumpRead(work.id); bumpChapter(work.id, readerIdx); renderChList(); applyReaderStyle(); loadParaComments(); refreshReaderOffline();
      setTimeout(() => window.scrollTo(0, pct ? pct * (document.documentElement.scrollHeight - window.innerHeight) : 0), 80);
    }
    function gotoChIdx(v) { if (currentWork) showChapter(currentWork, +v, 0); }
    function gotoCh(d) { const i = readerIdx + d; if (i >= 0 && i < readerChapters.length) gotoChIdx(i); }
    window.addEventListener('scroll', () => {
      if (!currentWorkId || !document.getElementById('tab-reader').classList.contains('active')) return;
      clearTimeout(scrollTimer);
      scrollTimer = setTimeout(() => { const h = document.documentElement.scrollHeight - window.innerHeight; saveProg(currentWorkId, readerIdx, h > 0 ? window.scrollY / h : 0); }, 800);
    });

    /* الإعجاب لكل فصل وحده، وعدد الرواية هو مجموع إعجابات فصولها */
    let likes = {}, myLikes = new Set(), chLikes = {}, myChLikes = new Set();
    const likeCount = (id) => likes[id] || 0;
    const chKey = (id, ch) => id + ':' + ch;
    function refreshReaderLike() {
      const b = document.getElementById('reader-like'); if (!b || !currentWorkId) return;
      const k = chKey(currentWorkId, readerIdx);
      b.textContent = `${myChLikes.has(k) ? '★' : '☆'} ${chLikes[k] || 0}`;
    }
    async function loadLikes() {
      const rows = [];
      for (let from = 0; ; from += 1000) {
        const { data, error } = await sb.from('chapter_likes').select('work_id,chapter,user_id').order('work_id').order('chapter').order('user_id').range(from, from + 999);
        if (error) return console.warn(error);
        rows.push(...(data || []));
        if (!data || data.length < 1000) break;
      }
      likes = {}; myLikes = new Set(); chLikes = {}; myChLikes = new Set();
      rows.forEach((x) => {
        const k = chKey(x.work_id, x.chapter);
        likes[x.work_id] = (likes[x.work_id] || 0) + 1; chLikes[k] = (chLikes[k] || 0) + 1;
        if (user && x.user_id === user.id) { myLikes.add(x.work_id); myChLikes.add(k); }
      });
    }
    let likeBusy = false;
    async function toggleChapterLike() {
      if (!currentWorkId) return;
      if (!sb || !user) { showToast('سجّلي الدخول للإعجاب'); return switchTab('auth'); }
      if (likeBusy) return; likeBusy = true;
      const id = currentWorkId, ch = readerIdx, on = myChLikes.has(chKey(id, ch));
      const { error } = on
        ? await sb.from('chapter_likes').delete().eq('work_id', id).eq('chapter', ch).eq('user_id', user.id)
        : await sb.from('chapter_likes').insert({ work_id: id, chapter: ch, user_id: user.id });
      likeBusy = false;
      if (error) return showToast(error.message);
      await loadLikes(); refreshReaderLike(); renderLibrary(); renderHome();
    }
    function bumpRead(id) {
      if (!sb) return;
      sb.rpc('bump_read', { wid: id }).then(({ error }) => { if (error) console.warn('bump_read', error.message); });
    }
    async function delComment(id) { await sb.from('comments').delete().eq('id', id); loadComments(); }
    document.getElementById('cm-post').addEventListener('click', async () => {
      if (!sb || !user) { showToast('سجّلي الدخول للتعليق'); return switchTab('auth'); }
      const t = document.getElementById('cm-text').value.trim(); if (!t || !currentWorkId) return;
      const { error } = await sb.from('comments').insert({ id: 'c' + Date.now(), work_id: currentWorkId, chapter: readerIdx, user_id: user.id, text: t });
      if (error) return showToast(error.message);
      const w = getPublishedWorks().find((n) => n.id === currentWorkId);
      if (w && w.userId && w.userId !== user.id) notify('', `${profile.username} علّق على «${w.title}»`, w.userId, 'work:' + w.id);
      document.getElementById('cm-text').value = ''; loadComments();
    });

    const GENRES = ['رومانسي', 'دراما', 'فانتازيا', 'رعب وغموض', 'خيال علمي', 'تاريخي', 'اجتماعي', 'شعر وخواطر', 'أخرى'];
    let libSort = 'new', pendingCover = '', editingId = null;
    function fillGenres() {
      const sel = document.getElementById('lib-genre'), cur = sel.value;
      const all = [...new Set([...GENRES, ...getPublishedWorks().map((w) => w.genre).filter(Boolean)])];
      sel.innerHTML = '<option value="">كل التصنيفات</option>' + all.map((g) => `<option value="${escapeHtml(g)}">${escapeHtml(g)}</option>`).join('');
      sel.value = cur;
    }
    function filteredWorks() {
      fillGenres();
      const all = getPublishedWorks(), q = document.getElementById('lib-q').value.trim(), g = document.getElementById('lib-genre').value, so = document.getElementById('lib-sort').value;
      let l = all.slice();
      if (q) l = l.filter((w) => (w.title + ' ' + w.author + ' ' + (w.genre || '') + ' ' + (w.tags || []).join(' ')).includes(q));
      if (g) l = l.filter((w) => w.genre === g);
      if (so === 'off') l = l.filter((w) => offIds.has(w.id));
      if (so === 'done') l = l.filter((w) => isNovel(w) && w.completed);
      if (so === 'ongoing') l = l.filter((w) => isNovel(w) && !w.completed);
      const t = (w) => new Date(w.submittedAt || 0).getTime();
      if (so === 'reads') l.sort((a, b) => (b.reads || 0) - (a.reads || 0));
      else if (so === 'likes') l.sort((a, b) => likeCount(b.id) - likeCount(a.id));
      else if (so === 'rec') {
        const fav = {}; [...myLikes, ...jget(LIB_KEY, [])].forEach((id) => { const w = all.find((x) => x.id === id); if (w && w.genre) fav[w.genre] = (fav[w.genre] || 0) + 1; });
        const sc = (w) => (fav[w.genre] || 0) * 10 + likeCount(w.id) * 2 + (w.reads || 0) * 0.1;
        l.sort((a, b) => sc(b) - sc(a));
      } else l.sort((a, b) => t(b) - t(a));
      return l;
    }
    ['lib-q', 'lib-genre', 'lib-sort'].forEach((id) => document.getElementById(id).addEventListener(id === 'lib-q' ? 'input' : 'change', renderLibrary));
    document.getElementById('cover-input').addEventListener('change', (e) => {
      const f = e.target.files[0]; if (!f) { pendingCover = ''; return; }
      if (!/^image\//.test(f.type)) return showToast('اختاري صورة');
      const img = new Image(), url = URL.createObjectURL(f);
      img.onload = () => {
        const k = Math.min(300 / img.width, 450 / img.height, 1), c = document.createElement('canvas');
        c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
        c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
        pendingCover = c.toDataURL('image/jpeg', 0.72); URL.revokeObjectURL(url); showCoverPreview();
      };
      img.src = url;
    });
    document.getElementById('writer-form').addEventListener('reset', () => { pendingCover = ''; setTimeout(showCoverPreview, 0); });
    /* المسودات (على هذا الجهاز) */
    const DR_KEY = 'athar_drafts_v1', DR_F = ['title-input', 'type-input', 'genre-input', 'age-input', 'note-input', 'content-input'];
    function setSel(id, v) { const s = document.getElementById(id); if (![...s.options].some((o) => o.value === v)) s.add(new Option(v, v)); s.value = v; }
    renderDrafts();
    /* تعديل عمل منشور */
    /* إحصائيات الكاتب */
    function bumpChapter(id, ch) {
      if (!sb) return;
      sb.rpc('bump_chapter', { wid: id, ch }).then(({ error }) => { if (error) console.warn('bump_chapter', error.message); });
    }
    async function loadMyStats() {
      const box = document.getElementById('my-stats'); if (!box) return;
      const { data: ws } = await sb.from('works').select('id,title,reads').eq('user_id', user.id).eq('status', 'approved');
      if (!(ws || []).length) { box.innerHTML = '<h3>إحصائيات أعمالي</h3><p>لا أعمال منشورة بعد.</p>'; return; }
      const ids = ws.map((w) => w.id);
      const [cr, cm] = await Promise.all([sb.from('chapter_reads').select('*').in('work_id', ids), sb.from('comments').select('work_id,chapter').in('work_id', ids)]);
      box.innerHTML = '<h3>إحصائيات أعمالي</h3>' + ws.map((w) => {
        const rows = {};
        (cr.data || []).filter((x) => x.work_id === w.id).forEach((x) => rows[x.chapter] = { r: x.reads, c: 0 });
        (cm.data || []).filter((x) => x.work_id === w.id).forEach((x) => { (rows[x.chapter] = rows[x.chapter] || { r: 0, c: 0 }).c++; });
        return `<p><strong>${escapeHtml(w.title)}</strong> — قراءات ${w.reads || 0} ، إعجابات ${likeCount(w.id)}</p>` + Object.keys(rows).sort((a, b) => a - b).map((k) => `<p style="font-size:.85rem;margin-right:12px">فصل ${+k + 1}: قراءات ${rows[k].r} ، تعليقات ${rows[k].c}</p>`).join('');
      }).join('');
    }

    const AV_OK = /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+\/=]+$/;
    function avatarHtml(av, name, size) {
      const z = size || 40;
      if (av && AV_OK.test(av)) return `<img src="${av}" alt="" style="width:${z}px;height:${z}px;border-radius:50%;object-fit:cover;vertical-align:middle">`;
      return `<span style="display:inline-flex;width:${z}px;height:${z}px;border-radius:50%;background:#8a6d1f;color:#fff;align-items:center;justify-content:center;font-size:${Math.round(z * 0.45)}px;vertical-align:middle">${escapeHtml((name || '؟').slice(0, 1))}</span>`;
    }
    function pickAvatar() {
      if (!sb || !user) return;
      const inp = document.createElement('input'); inp.type = 'file'; inp.accept = 'image/*';
      inp.onchange = () => {
        const f = inp.files[0]; if (!f || !/^image\//.test(f.type)) return showToast('اختاري صورة');
        const url = URL.createObjectURL(f), img = new Image();
        img.onload = async () => {
          const S = 160, c = document.createElement('canvas'); c.width = c.height = S;
          const k = Math.max(S / img.width, S / img.height), w = img.width * k, h = img.height * k;
          c.getContext('2d').drawImage(img, (S - w) / 2, (S - h) / 2, w, h); URL.revokeObjectURL(url);
          const { error } = await sb.from('profiles').update({ avatar: c.toDataURL('image/jpeg', 0.8) }).eq('id', user.id);
          if (error) return showToast(error.message);
          showToast('تم تحديث الصورة'); await loadUser(); renderProfile();
        };
        img.src = url;
      };
      inp.click();
    }
    async function removeAvatar() {
      const { error } = await sb.from('profiles').update({ avatar: null }).eq('id', user.id);
      if (error) return showToast(error.message);
      await loadUser(); renderProfile();
    }

    let editingChapters = 0;
    const settingsModal = document.getElementById('settings-modal');
    document.getElementById('settings-btn').addEventListener('click', () => { settingsModal.style.display = 'flex'; });
    document.getElementById('settings-close').addEventListener('click', () => { settingsModal.style.display = 'none'; });
    settingsModal.addEventListener('click', (e) => { if (e.target === settingsModal) settingsModal.style.display = 'none'; });
    function homeAgo(d) {
      const m = Math.max(0, Math.floor((Date.now() - new Date(d)) / 6e4));
      return m < 60 ? `منذ ${m} د` : m < 1440 ? `منذ ${Math.floor(m / 60)} س` : `منذ ${Math.floor(m / 1440)} يوم`;
    }
    const coverImg = (w, a, b) => w.cover ? `<img ${w.id ? `data-story="${w.id}"` : ''} src="${w.cover}" alt="" style="cursor:pointer;width:${a}px;height:${b}px;object-fit:cover;border-radius:6px;flex:0 0 auto">` : '';
    async function openLatest(id) {
      pendingC = 1e6;
      await openApprovedWork(id);
      pendingC = null;
    }
    const FONTS = { 'Cairo': "'Cairo', sans-serif", 'Tajawal': "'Tajawal', sans-serif", 'Amiri': "'Amiri', serif", 'Noto Naskh Arabic': "'Noto Naskh Arabic', serif", 'Scheherazade New': "'Scheherazade New', serif", 'El Messiri': "'El Messiri', sans-serif" };
    const FK = { site: 'athar_sitefont', read: 'athar_readfont', size: 'athar_readsize' };
    (function initFonts() {
      const opts = (def) => `<option value="">${def}</option>` + Object.keys(FONTS).map((f) => `<option value="${f}">${f}</option>`).join('');
      const sf = document.getElementById('site-font'), rf = document.getElementById('reader-font'), rs = document.getElementById('reader-size'), lb = document.getElementById('rs-val');
      sf.innerHTML = opts('الافتراضي'); rf.innerHTML = opts('الافتراضي');
      sf.value = localStorage.getItem(FK.site) || ''; rf.value = localStorage.getItem(FK.read) || '';
      rs.value = localStorage.getItem(FK.size) || 20; lb.textContent = localStorage.getItem(FK.size) ? rs.value + 'px' : 'الافتراضي';
      const save = (k, v) => { if (v) localStorage.setItem(k, v); else localStorage.removeItem(k); applyFonts(); };
      sf.addEventListener('change', () => save(FK.site, sf.value));
      rf.addEventListener('change', () => save(FK.read, rf.value));
      rs.addEventListener('input', () => { lb.textContent = rs.value + 'px'; save(FK.size, rs.value); });
      applyFonts();
    })();
    const libLabel = () => inLib(currentWorkId) ? '✓ تمت الإضافة إلى المكتبة' : '＋ أضف إلى المكتبة';
    function renderChList() {
      const b = document.getElementById('chapter-list'), w = currentWork || {};
      b.style.display = 'none';
      b.innerHTML = `<div class="cl-head">
          <div class="cl-cover" data-story="${escapeHtml(currentWorkId)}"${w.cover ? ` style="background-image:url('${w.cover}')"` : ''}>${w.cover ? '' : escapeHtml(w.title || '')}</div>
          <h3><a href="#" style="color:inherit;text-decoration:underline" onclick="event.preventDefault();toggleChList(false);storyTab='sum';openStory(currentWorkId)">${escapeHtml(w.title || '')}</a></h3><div>${w.userId ? `<a href="#" style="color:inherit;text-decoration:underline" onclick="event.preventDefault();toggleChList(false);openProfile(${jsArg(w.userId)})">${escapeHtml(w.author || '')}</a>` : escapeHtml(w.author || '')}${vb(w.userId)}</div>
          <button type="button" class="cl-lib" onclick="toggleLib(currentWorkId); this.textContent = libLabel()">${libLabel()}</button>
        </div>` + readerChapters.map((c, k) => `<button type="button" class="cl-item${k === readerIdx ? ' on' : ''}" onclick="toggleChList(false);gotoChIdx(${k})"><bdi>${escapeHtml(c.title || (readerChapters.length > 1 ? 'الفصل ' + (k + 1) : w.title || 'الفصل'))}</bdi></button>`).join('');
    }
    function toggleChList(v) {
      const b = document.getElementById('chapter-list');
      b.style.display = (v === undefined ? b.style.display === 'none' : v) ? 'block' : 'none';
    }

    /* ===== تعليقات الفقرات ===== */
    let paraData = {}, paraNames = {}, paraAv = {}, openPara = null;
    async function loadParaComments() {
      if (!sb || !currentWorkId) return;
      const wid = currentWorkId, ch = readerIdx;
      const { data } = await sb.from('comments').select('*').eq('work_id', wid).eq('chapter', ch).not('para', 'is', null).order('created_at');
      if (wid !== currentWorkId || ch !== readerIdx) return;
      paraData = {}; (data || []).forEach((x) => (paraData[x.para] = paraData[x.para] || []).push(x));
      const ids = [...new Set((data || []).map((x) => x.user_id))]; paraNames = {}; paraAv = {};
      if (ids.length) { const q = await sb.from('profiles').select('id,username,avatar').in('id', ids); (q.data || []).forEach((x) => { paraNames[x.id] = x.username; paraAv[x.id] = x.avatar; }); }
      Object.keys(paraData).forEach((i) => { const b = document.getElementById('pb' + i); if (b) { b.textContent = '💬 ' + paraData[i].length; b.classList.add('has'); } });
      if (openPara !== null) renderParaPanel(openPara);
    }
    function toggleParaPanel(i) {
      const pc = document.getElementById('pc' + i);
      if (openPara === i) { pc.style.display = 'none'; openPara = null; return; }
      if (openPara !== null) document.getElementById('pc' + openPara).style.display = 'none';
      openPara = i; pc.style.display = 'block'; renderParaPanel(i);
    }
    async function postParaComment(i) {
      if (!sb || !user) { showToast('سجّلي الدخول للتعليق'); return switchTab('auth'); }
      const t = document.getElementById('pc-text-' + i).value.trim(); if (!t || !currentWorkId) return;
      const { error } = await sb.from('comments').insert({ id: 'c' + Date.now(), work_id: currentWorkId, chapter: readerIdx, para: i, user_id: user.id, text: t });
      if (error) return showToast(error.message);
      const w = getPublishedWorks().find((n) => n.id === currentWorkId);
      if (w && w.userId && w.userId !== user.id) notify('', `${profile.username} علّق على فقرة في «${w.title}»`, w.userId, 'work:' + w.id);
      loadParaComments();
    }
    async function delParaComment(id) { await sb.from('comments').delete().eq('id', id); loadParaComments(); }
    /* ===== أعمالي + إضافة فصل ===== */
    let acId = null, acCount = 0;
    document.getElementById('ac-cancel').addEventListener('click', () => { document.getElementById('chapter-modal').style.display = 'none'; acDraftId = null; });

    const USERNAME_RE = /^[\p{L}\p{N}_.\- ]{3,30}$/u;
    async function renameMe() {
      if (!sb || !user || !profile) return;
      const raw = prompt('اسمك الجديد (من 3 إلى 30 حرفًا):', profile.username); if (raw === null) return;
      const n = raw.trim().replace(/\s+/g, ' '); if (n === profile.username) return;
      if (!USERNAME_RE.test(n)) return showToast('الاسم من 3 إلى 30 حرفًا (حروف وأرقام ومسافة و _ - .)');
      const { error } = await sb.from('profiles').update({ username: n }).eq('id', user.id);
      if (error) { const m = error.message || ''; return showToast(/cooldown/i.test(m) ? 'يمكن تغيير الاسم مرة كل 60 يومًا' : /reserved/i.test(m) ? 'هذا الاسم محجوز' : /duplicate|unique/i.test(m) ? 'الاسم مستخدم بالفعل' : m); }
      showToast('تم تغيير الاسم'); await loadUser(); renderProfile();
    }

    /* ===== الدفعة: وسوم + مسودات سحابية + جدولة + مراجعة + قوائم ===== */
    function parseTags(v) {
      return [...new Set(String(v || '').split(/[,،\n]/).map((t) => t.replace(/["'`<>\\&#]/g, '').trim()).filter((t) => t.length >= 2 && t.length <= 20))].slice(0, 5);
    }
    /* --- مسودات في الحساب --- */
    const DRF = ['first-title', 'title-input', 'type-input', 'status-input', 'genre-input', 'age-input', 'tags-input', 'note-input', 'content-input'];
    async function saveDraft() {
      const o = {}; DRF.forEach((k) => o[k] = document.getElementById(k).value);
      if (!o['title-input'] && !o['content-input']) return showToast('لا يوجد شيء لحفظه');
      if (sb && user) {
        const { error } = await sb.from('drafts').insert({ id: 'd' + Date.now(), user_id: user.id, data: o });
        if (error) return showToast(error.message); showToast('تم حفظ المسودة في حسابك');
      } else { jset(DR_KEY, [{ id: 'd' + Date.now(), ...o }, ...jget(DR_KEY, [])].slice(0, 30)); showToast('تم حفظ المسودة على هذا الجهاز (سجّلي الدخول لحفظها في حسابك)'); }
      renderDrafts();
    }
    async function loadDraft(id) {
      const o = (await draftList()).find((x) => x.id === id); if (!o) return;
      DRF.forEach((k) => { const el = document.getElementById(k), v = o[k] || ''; if (el.tagName === 'SELECT') setSel(k, v || el.options[0].value); else el.value = v; });
      syncStatusField(); showToast('تم تحميل المسودة');
    }
    async function delDraft(id) {
      if (sb && user) await sb.from('drafts').delete().eq('id', id); else jset(DR_KEY, jget(DR_KEY, []).filter((x) => x.id !== id));
      renderDrafts();
    }
    async function renderDrafts() {
      const d = await draftList();
      document.getElementById('drafts-box').innerHTML = d.length ? '<div class="card"><h3>مسوداتي</h3>' + d.map((x) => `<p>• ${escapeHtml(x['title-input'] || 'بدون عنوان')} <button class="btn" type="button" onclick="loadDraft('${x.id}')">فتح</button> <button class="btn btn-reject" type="button" onclick="delDraft('${x.id}')">حذف</button></p>`).join('') + '</div>' : '';
    }
    renderDrafts();
    /* --- تعديل عمل = طلب مراجعة --- */
    async function withPending(wid, w) {
      const { data } = await sb.from('work_revisions').select('title,genre,age_rating,note,tags,cover,content').eq('work_id', wid).eq('user_id', user.id).eq('status', 'pending').maybeSingle();
      return data ? { ...w, ...data } : w;
    }
    async function loadForEdit(wid) {
      const { data: w } = await sb.from('works').select('title,content,genre,age_rating,note,tags').eq('id', wid).eq('user_id', user.id).maybeSingle();
      return w && withPending(wid, w);
    }
    function renderEditChapters(wid, content) {
      document.getElementById('edit-chapters').innerHTML = '<h3 class="sf-sec">الفصول</h3>' + parseChapters(content).map((c, k) => `<div class="sw-chrow"><span>${k + 1}. ${escapeHtml(c.title || 'الفصل ' + (k + 1))}</span><button type="button" class="btn" onclick="openEditChapter('${wid}', ${k})">تعديل</button></div>`).join('') + '<p></p>';
    }
    async function startEdit(id) {
      const { data: m } = await sb.from('works').select(OWN_COLS).eq('id', id).eq('user_id', user.id).maybeSingle();
      if (!m) return showToast('تعذّر فتح العمل');
      const w = await withPending(id, m);
      const f = (i) => document.getElementById(i);
      f('title-input').value = w.title; setSel('genre-input', w.genre || 'أخرى'); f('age-input').value = (w.age_rating === 'all' || !w.age_rating) ? 'all' : '16';
      f('tags-input').value = (w.tags || []).join('، '); f('note-input').value = w.note || ''; f('content-input').value = w.content;
      setSel('type-input', w.work_type || 'رواية'); f('status-input').value = w.completed ? 'done' : 'ongoing'; syncStatusField();
      editingId = id; setEditUI(true); renderEditChapters(id, w.content); openStoryForm(); switchTab('writer');
    }
    async function doEdit() {
      const f = (i) => document.getElementById(i);
      const base = await loadForEdit(editingId);
      if (!base) return showToast('تعذّر فتح العمل');
      const row = { id: 'v' + Date.now(), work_id: editingId, user_id: user.id, title: f('title-input').value.trim(), genre: f('genre-input').value, age_rating: f('age-input').value, note: f('note-input').value.trim(), tags: parseTags(f('tags-input').value), cover: pendingCover || base.cover || null, content: base.content };
      if (!row.title || !row.content) return;
      await sb.from('work_revisions').delete().eq('work_id', editingId).eq('user_id', user.id).eq('status', 'pending');
      const { error } = await sb.from('work_revisions').insert(row);
      if (error) return showToast(error.message);
      const st = await sb.rpc('set_work_completed', { wid: editingId, done: f('status-input').value === 'done' });
      if (st.error) showToast(st.error.message);
      if (!isTrusted()) notify('', `${profile.username} أرسل تعديلًا على «${row.title}» للمراجعة`, adminId, 'tab:reports');
      editingId = null; f('writer-form').reset(); pendingCover = ''; setEditUI(false);
      showToast(isTrusted() ? 'تم نشر التعديل مباشرة' : 'أُرسل التعديل للمراجعة وسيظهر بعد موافقة المالكة'); if (isTrusted()) await cloudPull(); closeStoryForm(); switchTab('writer');
    }
    /* --- أعمالي + فصل جديد (مراجعة + جدولة) --- */
    document.getElementById('ac-save').addEventListener('click', async () => {
      if (acMode === 'edit') return saveChapterEdit();
      const t = document.getElementById('ac-title').value.trim().replace(/^#+\s*/, '').replace(/\n/g, ' ').slice(0, 120) || 'الفصل ' + (acCount + 1);
      const body = document.getElementById('ac-text').value.trim(), when = document.getElementById('ac-when').value;
      if (!body) return showToast('اكتبي نص الفصل');
      const { data: w } = await sb.from('works').select('title').eq('id', acId).eq('user_id', user.id).maybeSingle();
      if (!w) return showToast('تعذّر فتح العمل');
      const { error } = await sb.from('chapter_queue').insert({ id: 'q' + Date.now(), work_id: acId, user_id: user.id, title: t, body, publish_at: when ? new Date(when).toISOString() : null });
      if (error) return showToast(error.message);
      if (!isTrusted()) notify('', `${profile.username} أرسل فصلًا جديدًا في «${w.title}» للمراجعة`, adminId, 'tab:reports');
      document.getElementById('chapter-modal').style.display = 'none'; document.getElementById('ac-when').value = ''; localStorage.removeItem('athar_acdraft_' + acId);
      if (acDraftId) { sb.from('drafts').delete().eq('id', acDraftId).then(() => {}); acDraftId = null; }
      showToast(isTrusted() ? (when ? 'سيُنشر الفصل في الموعد المحدد' : 'تم نشر الفصل مباشرة') : (when ? 'أُرسل الفصل للمراجعة، وبعد الموافقة يُنشر في الموعد المحدد' : 'أُرسل الفصل للمراجعة'));
      if (isTrusted()) await cloudPull();
      renderMyWorks();
    });
    /* --- طلبات المراجعة عند المالكة --- */
    let qCache = {};
    async function loadQueue() {
      const box = document.getElementById('queue-box'); if (!box) return;
      if (!sb || !ownerUnlocked) { box.innerHTML = ''; return; }
      const [c, r] = await Promise.all([sb.from('chapter_queue').select('*').eq('status', 'pending').order('created_at'), sb.from('work_revisions').select('*').eq('status', 'pending').order('created_at')]);
      const all = [...(c.data || []), ...(r.data || [])], wids = [...new Set(all.map((x) => x.work_id))], T = {}, O = {};
      if (wids.length) { const q = await sb.from('works').select('id,title,content').in('id', wids); (q.data || []).forEach((x) => { T[x.id] = x.title; O[x.id] = x.content; }); }
      const nw = await sb.from('works').select('id', { count: 'exact', head: true }).eq('status', 'pending');
      const newCard = nw.count ? `<div class="card"><p><strong>قصص جديدة بانتظار المراجعة: ${nw.count}</strong></p><button class="btn btn-gold" onclick="switchTab('owner')">فتح المراجعة</button></div>` : '';
      qCache = {};
      const chap = (c.data || []).map((x) => { qCache['c' + x.id] = x; return `<div class="card"><p><strong>فصل جديد</strong> «${escapeHtml(x.title)}» في «${escapeHtml(T[x.work_id] || '؟')}»${x.publish_at ? ' — مجدول: ' + fmt(x.publish_at) : ''}</p>
        <details><summary>عرض النص</summary><pre style="white-space:pre-wrap">${escapeHtml(x.body)}</pre></details>
        <button class="btn btn-gold" onclick="qAct('c',${jsArg(x.id)},'ok')">موافقة</button> <button class="btn btn-reject" onclick="qAct('c',${jsArg(x.id)},'no')">رفض</button></div>`; });
      const revs = (r.data || []).map((x) => { qCache['v' + x.id] = x; return `<div class="card"><p><strong>تعديل</strong> على «${escapeHtml(T[x.work_id] || '؟')}» — الفصول: ${parseChapters(O[x.work_id] || '').length} ← ${parseChapters(x.content).length}${x.title !== T[x.work_id] ? ' ، العنوان الجديد: ' + escapeHtml(x.title) : ''}</p>
        <details><summary>عرض النص الجديد</summary><pre style="white-space:pre-wrap">${escapeHtml(x.content)}</pre></details>
        <button class="btn btn-gold" onclick="qAct('v',${jsArg(x.id)},'ok')">موافقة</button> <button class="btn btn-reject" onclick="qAct('v',${jsArg(x.id)},'no')">رفض</button></div>`; });
      box.innerHTML = newCard + (all.length ? '<h3>طلبات النشر والتعديل</h3>' + chap.join('') + revs.join('') : '');
    }
    async function qAct(kind, id, act) {
      const x = qCache[kind + id]; if (!x) return;
      if (kind === 'c') {
        await sb.from('chapter_queue').update({ status: act === 'ok' ? 'approved' : 'rejected' }).eq('id', id);
        if (act === 'ok') { await sb.rpc('publish_due_chapters'); notify('', x.publish_at && new Date(x.publish_at) > new Date() ? 'تمت الموافقة على فصلك وسيُنشر في الموعد المحدد' : 'تم نشر فصلك الجديد', x.user_id, 'work:' + x.work_id); }
        else notify('', 'نعتذر، لم يتم قبول الفصل الذي أرسلته', x.user_id);
      } else if (act === 'ok') {
        const { error } = await sb.rpc('apply_revision', { rid: id }); if (error) return showToast(error.message);
        notify('', 'تم اعتماد تعديلك على العمل', x.user_id, 'work:' + x.work_id);
      } else { await sb.from('work_revisions').update({ status: 'rejected' }).eq('id', id); notify('', 'نعتذر، لم يتم قبول تعديلك على العمل', x.user_id); }
      await cloudPull(); loadQueue();
    }
    /* --- قوائم القراءة --- */
    let myLists = [], libList = {}, curList = '';
    async function loadLists() {
      if (!sb || !user) { myLists = []; return; }
      let r = await sb.from('reading_lists').select('*').order('created_at');
      const flag = 'athar_lists_init_' + user.id;
      if (!(r.data || []).length && !localStorage.getItem(flag)) {
        localStorage.setItem(flag, '1');
        await sb.from('reading_lists').insert([{ id: 'l' + Date.now() + 'a', user_id: user.id, name: 'للقراءة لاحقًا' }, { id: 'l' + Date.now() + 'b', user_id: user.id, name: 'المفضلة' }]);
        r = await sb.from('reading_lists').select('*').order('created_at');
      }
      myLists = r.data || [];
    }
    function setCurList(id) { curList = id; renderMyLib(); }
    async function newList() {
      const n = (prompt('اسم القائمة (من 2 إلى 30 حرفًا):') || '').trim(); if (n.length < 2 || n.length > 30) return;
      const id = 'l' + Date.now(); const { error } = await sb.from('reading_lists').insert({ id, user_id: user.id, name: n });
      if (error) return showToast(error.message); await loadLists(); curList = id; renderMyLib();
    }
    async function delList() {
      if (!curList || !confirm('حذف القائمة؟ أعمالها تبقى في مكتبتك.')) return;
      await sb.from('reading_lists').delete().eq('id', curList); curList = ''; await cloudPull(); renderMyLib();
    }
    async function moveToList(wid, lid) {
      await sb.from('library').update({ list_id: lid || null }).eq('user_id', user.id).eq('work_id', wid);
      if (lid) libList[wid] = lid; else delete libList[wid]; renderMyLib();
    }
    function renderMyLib() {
      const cloud = !!(sb && user), ids = jget(LIB_KEY, []);
      let works = getPublishedWorks().filter((w) => ids.includes(w.id));
      if (cloud && curList) works = works.filter((w) => libList[w.id] === curList);
      document.getElementById('mylib-lists').innerHTML = cloud ? `<div class="card"><button class="btn ${!curList ? 'btn-gold' : ''}" onclick="setCurList('')">الكل</button> ${myLists.map((l) => `<button class="btn ${curList === l.id ? 'btn-gold' : ''}" onclick="setCurList('${l.id}')">${escapeHtml(l.name)}</button>`).join(' ')} <button class="btn" onclick="newList()">＋ قائمة</button>${curList ? ' <button class="btn btn-reject" onclick="delList()">حذف القائمة</button>' : ''}</div>` : '';
      document.getElementById('mylib-grid').innerHTML = works.length ? works.map((w) => `
        <div class="novel-item"><div>${coverImg(w, 60, 86)}<span class="badge">${escapeHtml(w.workType || 'رواية')}</span> ${stBadge(w)} ${tagsHtml(w)}
        <h3>${escapeHtml(w.title)}</h3><p>بقلم: <strong>${escapeHtml(w.author)}</strong>${vb(w.userId)}</p></div>
        <div><button class="btn btn-gold" onclick="openApprovedWork('${w.id}')">قراءة</button>
        <button class="btn btn-reject" onclick="toggleLib('${w.id}')">إزالة</button>
        ${cloud ? `<select onchange="moveToList('${w.id}',this.value)"><option value="">بدون قائمة</option>${myLists.map((l) => `<option value="${l.id}" ${libList[w.id] === l.id ? 'selected' : ''}>${escapeHtml(l.name)}</option>`).join('')}</select>` : ''}</div></div>`).join('')
        : '<div class="card"><p>لا أعمال هنا. احفظي أعمالًا من المكتبة العامة بزر ☆.</p></div>';
    }

    const ICON_ACCOUNT = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="9" r="3.5"/><path d="M5 20c0-3.9 3.1-6 7-6s7 2.1 7 6"/></svg>';
    settingsModal.querySelectorAll('[data-tab]').forEach((b) => b.addEventListener('click', () => { settingsModal.style.display = 'none'; switchTab(b.dataset.tab); }));

    /* ===== محرر الكتابة (شبيه بواتباد) ===== */
    const IMG_PREFIX = SB_URL + '/storage/v1/object/public/chapter-images/';
    function fmtInline(el, text) {
      text.split(/(\*\*[^*]+\*\*|__[^_]+__)/).forEach((part) => {
        if (!part) return; let m;
        if ((m = part.match(/^\*\*([^*]+)\*\*$/))) { const b = document.createElement('strong'); b.textContent = m[1]; el.appendChild(b); }
        else if ((m = part.match(/^__([^_]+)__$/))) { const i = document.createElement('em'); i.textContent = m[1]; el.appendChild(i); }
        else el.appendChild(document.createTextNode(part));
      });
    }
    function buildParas(box, text, bubbles) {
      box.innerHTML = ''; let i = 0;
      String(text || '').split('\n').forEach((raw) => {
        const t = raw.trim(); if (!t) return;
        const k = i++, clean = t.replace(/[\u200B-\u200F\u2060\uFEFF]/g, ''); let m, el;
        if (/^-{3,}$/.test(clean)) { el = document.createElement('hr'); el.className = 'scene'; }
        else if ((m = clean.match(/^!\[[^\]]*\]\(([^)\s]+)\)$/))) {
          if (m[1].startsWith(IMG_PREFIX)) { el = document.createElement('img'); el.className = 'chimg'; el.loading = 'lazy'; el.alt = ''; el.src = m[1]; }
        } else {
          el = document.createElement('p'); el.className = 'para';
          let body = t;
          if (clean.startsWith('> ')) { el.classList.add('quote'); body = t.replace(/^[\u200B-\u200F\u2060\uFEFF]*>\s?/, ''); }
          else if (clean.startsWith(':: ')) { el.classList.add('center'); body = t.replace(/^[\u200B-\u200F\u2060\uFEFF]*::\s?/, ''); }
          const sp = document.createElement('span'); fmtInline(sp, body); el.appendChild(sp);
          if (bubbles && sb) { const b = document.createElement('button'); b.type = 'button'; b.className = 'pbubble'; b.id = 'pb' + k; b.textContent = '💬'; b.onclick = () => toggleParaPanel(k); el.appendChild(b); }
        }
        if (el) box.appendChild(el);
        if (bubbles) { const pc = document.createElement('div'); pc.id = 'pc' + k; pc.className = 'pc'; pc.style.display = 'none'; box.appendChild(pc); }
      });
    }
    function renderParas(text) { openPara = null; paraData = {}; buildParas(document.getElementById('reader-content'), text, true); }
    function previewText(t) { buildParas(document.getElementById('ed-preview-body'), t, false); document.getElementById('ed-preview').style.display = 'block'; }
    function edInsert(ta, txt) {
      let s = ta.value.indexOf('\n', ta.selectionEnd); if (s < 0) s = ta.value.length; ta.value = ta.value.slice(0, s) + txt + ta.value.slice(s); // لا نمسح الكلام المظلل
      ta.focus(); ta.setSelectionRange(s + txt.length, s + txt.length); ta.dispatchEvent(new Event('input'));
    }
    function pickChapterImage(ta) {
      if (!sb || !user) return showToast('سجّلي الدخول لرفع صورة');
      const inp = document.createElement('input'); inp.type = 'file'; inp.accept = 'image/*';
      inp.onchange = () => {
        const f = inp.files[0]; if (!f || !/^image\//.test(f.type)) return;
        const url = URL.createObjectURL(f), img = new Image();
        img.onload = () => {
          const k = Math.min(1, 1000 / img.width), c = document.createElement('canvas');
          c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
          c.getContext('2d').drawImage(img, 0, 0, c.width, c.height); URL.revokeObjectURL(url);
          c.toBlob(async (blob) => {
            showToast('جارٍ رفع الصورة...');
            const path = `${user.id}/${Date.now()}.jpg`;
            const { error } = await sb.storage.from('chapter-images').upload(path, blob, { contentType: 'image/jpeg' });
            if (error) return showToast(error.message);
            edInsert(ta, `\n![](${sb.storage.from('chapter-images').getPublicUrl(path).data.publicUrl})\n`); showToast('تمت إضافة الصورة');
          }, 'image/jpeg', 0.82);
        };
        img.src = url;
      };
      inp.click();
    }
    function makeEditor(id) {
      const ta = document.getElementById(id); if (!ta || ta.dataset.ed) return; ta.dataset.ed = '1';
      const wrap = document.createElement('div'); wrap.className = 'ed-wrap'; ta.parentNode.insertBefore(wrap, ta);
      const bar = document.createElement('div'); bar.className = 'ed-bar';
      bar.innerHTML = '<span class="ed-tools"><button type="button" data-k="b" title="غامق"><b>B</b></button><button type="button" data-k="i" title="مائل"><i>I</i></button><button type="button" data-k="q" title="اقتباس">❝</button><button type="button" data-k="c" title="توسيط">↔</button><button type="button" data-k="h" title="فاصل مشهد">✦</button><button type="button" data-k="img" title="صورة">🖼</button><button type="button" data-k="pv" title="معاينة">👁</button></span><span class="ed-count"></span><button type="button" class="ed-full">ملء الشاشة</button>';
      wrap.appendChild(bar); wrap.appendChild(ta); ta.classList.add('ed-area');
      const cnt = bar.querySelector('.ed-count'), upd = () => { cnt.textContent = (ta.value.trim() ? ta.value.trim().split(/\s+/).length : 0) + ' كلمة'; };
      ta.addEventListener('input', upd); upd();
      // التنسيق سطر بسطر (العلامة لا تعمل لو امتدت على أكثر من سطر)، والضغط مرة ثانية يلغيه
      const wrapSel = (l, r) => {
        const s = ta.selectionStart, e = ta.selectionEnd, mid = ta.value.slice(s, e) || 'نص';
        if (ta.value.slice(s - l.length, s) === l && ta.value.slice(e, e + r.length) === r) {
          ta.value = ta.value.slice(0, s - l.length) + mid + ta.value.slice(e + r.length);
          ta.focus(); ta.setSelectionRange(s - l.length, e - l.length);
        } else {
          const out = mid.split('\n').map((line) => {
            const m = line.match(/^(\s*(?:> |:: )?)(.*?)(\s*)$/);
            if (!m[2]) return line;
            const on = m[2].startsWith(l) && m[2].endsWith(r) && m[2].length > l.length + r.length;
            return m[1] + (on ? m[2].slice(l.length, -r.length) : l + m[2] + r) + m[3];
          }).join('\n');
          ta.value = ta.value.slice(0, s) + out + ta.value.slice(e);
          ta.focus();
          if (mid.includes('\n') || out !== l + mid + r) ta.setSelectionRange(s, s + out.length);
          else ta.setSelectionRange(s + l.length, s + l.length + mid.length);
        }
        ta.dispatchEvent(new Event('input'));
      };
      // معاينة فورية تحت مربع الكتابة
      const live = document.createElement('div'); live.className = 'ed-live'; wrap.appendChild(live);
      const showLive = () => { const on = /\*\*[^*\n]+\*\*|__[^_\n]+__|^(> |:: |---)/m.test(ta.value); live.style.display = on ? 'block' : 'none'; if (on) buildParas(live, ta.value, false); };
      ta.addEventListener('input', showLive); ta.addEventListener('focus', showLive);
      // اقتباس أو توسيط: الضغط مرة ثانية يلغيه، واختيار أحدهما يلغي الآخر
      const prefix = (p) => {
        const v = ta.value, s = ta.selectionStart, e = ta.selectionEnd, a = v.lastIndexOf('\n', s - 1) + 1;
        let b = v.indexOf('\n', e); if (b < 0) b = v.length;
        const lines = v.slice(a, b).split('\n'), all = lines.every((x) => x.startsWith(p));
        const out = lines.map((x) => { const bare = x.replace(/^(> |:: )/, ''); return all ? bare : p + bare; }).join('\n');
        ta.value = v.slice(0, a) + out + v.slice(b); ta.focus(); ta.setSelectionRange(a, a + out.length); ta.dispatchEvent(new Event('input'));
      };
      bar.querySelector('.ed-tools').addEventListener('click', (ev) => {
        const k = ev.target.closest('button') && ev.target.closest('button').dataset.k; if (!k) return;
        if (k === 'b') wrapSel('**', '**'); else if (k === 'i') wrapSel('__', '__'); else if (k === 'q') prefix('> ');
        else if (k === 'c') prefix(':: '); else if (k === 'h') edInsert(ta, '\n---\n'); else if (k === 'img') pickChapterImage(ta); else if (k === 'pv') previewText(ta.value);
      });
      const fb = bar.querySelector('.ed-full');
      fb.addEventListener('click', () => { const on = wrap.classList.toggle('ed-fs'); fb.textContent = on ? 'تصغير' : 'ملء الشاشة'; if (on) ta.focus(); });
      ta.addEventListener('input', () => { if (id === 'ac-text') saveAcDraft(); });
    }
    function saveAcDraft() { if (acId && acMode === 'new') jset('athar_acdraft_' + acId, { t: document.getElementById('ac-title').value, b: document.getElementById('ac-text').value }); }
    document.getElementById('ac-title').addEventListener('input', saveAcDraft);
    document.getElementById('content-input').placeholder = 'اكتب الفصل هنا. كل فقرة في سطر جديد.';
    makeEditor('content-input'); makeEditor('ac-text');

    /* ===== صفحة "قصصي" على طريقة واتباد ===== */
    let formOpen = false;
    function showCoverPreview() {
      const b = document.getElementById('cover-box'); if (!b) return;
      b.style.backgroundImage = pendingCover ? `url(${pendingCover})` : ''; b.textContent = pendingCover ? '' : 'أضف غلافًا';
    }
    function setEditUI(on) {
      document.querySelector('#writer-form button[type=submit]').textContent = on ? 'حفظ التعديلات' : 'إرسال للمراجعة';
      document.getElementById('content-wrap').style.display = on ? 'none' : '';
      if (!on) document.getElementById('edit-chapters').innerHTML = '';
      const t = document.getElementById('sf-title'); if (t) t.textContent = on ? 'تعديل القصة' : 'قصة جديدة';
    }
    function showStoriesView() { if (!sb) return; document.getElementById('stories-view').style.display = 'block'; document.getElementById('story-form-view').style.display = 'none'; }
    function openStoryForm() { if (!sb) return; formOpen = true; document.getElementById('stories-view').style.display = 'none'; document.getElementById('story-form-view').style.display = 'block'; window.scrollTo(0, 0); }
    function closeStoryForm() {
      formOpen = false; editingId = null; setEditUI(false); document.getElementById('writer-form').reset(); updateAuthUI();
      if (sb) { showStoriesView(); renderMyWorks(); }
    }
    function newStory() {
      if (!sb || !user) { showToast('سجّلي الدخول أولًا'); return switchTab('auth'); }
      editingId = null; document.getElementById('writer-form').reset(); setEditUI(false); updateAuthUI(); openStoryForm();
    }
    (function initStories() {
      if (!sb) return;
      document.body.classList.add('cloud');
      const sec = document.getElementById('tab-writer'), card = sec.querySelector(':scope > .card');
      const sv = document.createElement('div'); sv.id = 'stories-view';
      const fv = document.createElement('div'); fv.id = 'story-form-view'; fv.style.display = 'none';
      sec.insertBefore(sv, card); sec.insertBefore(fv, card);
      fv.innerHTML = '<div class="sf-bar"><button type="button" class="btn" onclick="closeStoryForm()">→ تراجع</button><strong id="sf-title">قصة جديدة</strong><button type="button" class="btn btn-gold" onclick="document.getElementById(\'writer-form\').requestSubmit()">إرسال للمراجعة</button></div>';
      fv.appendChild(card);
    })();

    /* ===== مسودات الفصول (في الحساب) ===== */
    let acDraftId = null;
    async function draftList() {
      if (sb && user) { const { data } = await sb.from('drafts').select('*').eq('user_id', user.id).order('updated_at', { ascending: false }); return (data || []).filter((x) => !x.data || x.data.kind !== 'chapter').map((x) => ({ id: x.id, ...x.data })); }
      return jget(DR_KEY, []);
    }
    async function openAddChapter(id, did) {
      if (!sb || !user) return;
      const { data: w } = await sb.from('works').select('title,content').eq('id', id).eq('user_id', user.id).maybeSingle();
      if (!w) return showToast('تعذّر فتح العمل');
      acId = id; acCount = parseChapters(w.content).length; acDraftId = did || null; setAcMode('new');
      let d = null;
      if (did) { const r = await sb.from('drafts').select('data').eq('id', did).eq('user_id', user.id).maybeSingle(); if (r.data) d = { t: r.data.data.title || '', b: r.data.data.body || '' }; }
      else d = jget('athar_acdraft_' + id, null);
      document.getElementById('ac-work').textContent = 'فصل جديد في «' + w.title + '»';
      document.getElementById('ac-title').value = d ? d.t : ''; document.getElementById('ac-text').value = d ? d.b : '';
      document.getElementById('ac-text').dispatchEvent(new Event('input'));
      document.getElementById('chapter-modal').style.display = 'flex';
    }
    document.getElementById('ac-draft').addEventListener('click', async () => {
      const t = document.getElementById('ac-title').value.trim(), b = document.getElementById('ac-text').value.trim();
      if (!t && !b) return showToast('لا يوجد شيء لحفظه');
      if (!acDraftId) acDraftId = 'cd' + Date.now();
      const { error } = await sb.from('drafts').upsert({ id: acDraftId, user_id: user.id, data: { kind: 'chapter', work_id: acId, title: t, body: b }, updated_at: new Date().toISOString() });
      if (error) { acDraftId = null; return showToast(error.message); }
      localStorage.removeItem('athar_acdraft_' + acId);
      document.getElementById('chapter-modal').style.display = 'none'; acDraftId = null;
      showToast('تم حفظ مسودة الفصل في حسابك'); renderMyWorks();
    });
    async function delChapterDraft(did) { await sb.from('drafts').delete().eq('id', did); renderMyWorks(); }

    /* ===== الإشعارات القابلة للفتح ===== */
    function renderNotes() {
      const l = myNotes();
      document.getElementById('notes-list').innerHTML = l.length ? l.map((n) => `
        <div class="card" style="cursor:pointer;${n.read ? 'opacity:.65' : ''}" onclick="openNote(${jsArg(n.id)})"><p>${n.read ? '' : '● '}${escapeHtml(n.text)}</p>
        <p style="font-size:.8rem">${fmt(n.at)}${n.link ? ' • اضغطي للفتح' : ''}</p></div>`).join('') : '<div class="card"><p>لا توجد إشعارات.</p></div>';
    }
    function openNote(id) {
      const all = jget(NOTE_KEY, []), n = all.find((x) => x.id === id); if (!n) return;
      if (!n.read) { jset(NOTE_KEY, all.map((x) => x.id === id ? { ...x, read: true } : x)); cloudMarkRead([id]); updateBadges(); }
      const [k, ...r] = String(n.link || '').split(':'), ref = r.join(':');
      if (k === 'profile') openProfile(ref);
      else if (k === 'tab') switchTab(ref);
      else if (k === 'work' || k === 'latest') {
        if (!getPublishedWorks().some((w) => w.id === ref)) return showToast('هذا العمل غير متاح الآن');
        if (k === 'latest') openLatest(ref); else openApprovedWork(ref);
      } else renderNotes();
    }

    /* ===== صفحة العضو على طريقة واتباد ===== */
    let profTab = 'about';
    function setProfTab(t) { profTab = t; renderProfile(); }
    function cropToDataUrl(file, W, H, q, cb) {
      const url = URL.createObjectURL(file), img = new Image();
      img.onload = () => {
        const c = document.createElement('canvas'); c.width = W; c.height = H;
        const k = Math.max(W / img.width, H / img.height), w = img.width * k, h = img.height * k;
        c.getContext('2d').drawImage(img, (W - w) / 2, (H - h) / 2, w, h); URL.revokeObjectURL(url); cb(c.toDataURL('image/jpeg', q));
      };
      img.src = url;
    }
    function pickBanner() {
      if (!sb || !user) return;
      const inp = document.createElement('input'); inp.type = 'file'; inp.accept = 'image/*';
      inp.onchange = () => {
        const f = inp.files[0]; if (!f || !/^image\//.test(f.type)) return showToast('اختاري صورة');
        cropToDataUrl(f, 900, 260, 0.75, async (d) => {
          const { error } = await sb.from('profiles').update({ banner: d }).eq('id', user.id);
          if (error) return showToast(error.message); showToast('تم تحديث الغلاف'); renderProfile();
        });
      };
      inp.click();
    }
    async function removeBanner() { await sb.from('profiles').update({ banner: null }).eq('id', user.id); renderProfile(); }
    function tagsHtml(w) {
      return (w.tags || []).map((t) => { const c = String(t).replace(/[^\p{L}\p{N}_ \-]/gu, '').slice(0, 20); return c ? `<a href="#" class="badge" onclick="event.preventDefault();document.getElementById('lib-q').value='${c}';switchTab('library');renderLibrary()">#${escapeHtml(c)}</a>` : ''; }).join(' ');
    }
    async function renderProfile() {
      const box = document.getElementById('profile-box');
      if (!sb) { box.innerHTML = '<div class="card"><p>غير متصل بقاعدة البيانات.</p></div>'; return; }
      if (!viewing) { renderMemberSearch(); return; }
      document.getElementById('member-search-card').style.display = 'none';
      let P = await sb.from('profiles').select('id,username,bio,banned,avatar,banner,created_at,trusted').eq('id', viewing).maybeSingle();
      if (P.error) P = await sb.from('profiles').select('id,username,bio,banned,avatar').eq('id', viewing).maybeSingle();
      const p = P.data; if (!p) { box.innerHTML = '<div class="card"><p>العضو غير موجود.</p></div>'; return; }
      const [a, b, w] = await Promise.all([
        sb.from('follows').select('follower_id').eq('followed_id', viewing),
        sb.from('follows').select('followed_id').eq('follower_id', viewing),
        sb.from('works').select(OWN_COLS).eq('user_id', viewing).eq('status', 'approved').order('created_at', { ascending: false })]);
      const followers = (a.data || []).map((x) => x.follower_id), following = (b.data || []).map((x) => x.followed_id), works = (w.data || []).filter((x) => okId(x.id));
      const info = {}, ids = [...new Set([...followers, ...following])];
      if (ids.length) { const r = await sb.from('profiles').select('id,username,avatar').in('id', ids); (r.data || []).forEach((x) => info[x.id] = x); }
      const mine = !!(user && user.id === viewing), isF = !!(user && followers.includes(user.id)), name = escapeHtml(p.username);
      const bn = p.banner && AV_OK.test(p.banner) ? `url(${p.banner})` : 'none';
      const person = (id, z) => `<a href="#" onclick="event.preventDefault();openProfile('${id}')" style="text-decoration:none;color:inherit;display:inline-flex;align-items:center;gap:8px">${avatarHtml((info[id] || {}).avatar, (info[id] || {}).username, z)} <span>${escapeHtml((info[id] || {}).username || '؟')}</span>${vb(id)}</a>`;
      const menu = mine
        ? `<details class="pf-menu"><summary>⋮</summary><div><button class="btn" onclick="editBio()">تعديل النبذة</button><button class="btn" onclick="renameMe()">تغيير الاسم</button><button class="btn" onclick="pickAvatar()">تغيير الصورة</button><button class="btn btn-reject" onclick="removeAvatar()">إزالة الصورة</button><button class="btn" onclick="pickBanner()">تغيير الغلاف</button><button class="btn btn-reject" onclick="removeBanner()">إزالة الغلاف</button>${ownerUnlocked ? '' : '<button class="btn btn-reject" onclick="openDeleteAccount()">حذف الحساب</button>'}</div></details>`
        : (user ? `<details class="pf-menu"><summary>⋮</summary><div><button class="btn" onclick="reportIt('member','${viewing}')">إبلاغ عن العضو</button><button class="btn btn-reject" onclick="toggleBlock('${viewing}')">${myBlocks.has(viewing) ? 'إلغاء الحظر عن مراسلتي' : 'حظر من مراسلتي'}</button>${ownerUnlocked ? `<button class="btn btn-reject" onclick="setBan('${viewing}', ${!p.banned})">${p.banned ? 'رفع الحظر' : 'حظر من النشر'}</button><button class="btn btn-gold" onclick="setTrusted('${viewing}', ${!p.trusted})">${p.trusted ? 'إلغاء كاتب موثوق' : '✓ كاتب موثوق'}</button>` : ''}</div></details>` : '');
      const followBtn = (!mine && user) ? `<button class="btn btn-gold" onclick="toggleFollow('${viewing}', ${isF})">${isF ? 'إلغاء المتابعة' : '＋ متابعة'}</button>` : '';
      const tab = (k, t) => `<span class="pf-tab ${profTab === k ? 'on' : ''}" onclick="setProfTab('${k}')">${t}</span>`;
      const joined = p.created_at ? new Date(p.created_at).toLocaleDateString('ar-EG', { year: 'numeric', month: 'long', day: 'numeric' }) : '';
      const side = `<div class="card"><p>${escapeHtml(p.bio || (mine ? 'أضيفي نبذة عنك من القائمة ⋯' : 'لا توجد نبذة'))}</p>${joined ? `<p class="st-meta">انضم ${joined}</p>` : ''}
        <hr><h4>المتابعون</h4><div class="pf-avs">${followers.slice(0, 7).map((i) => `<a href="#" title="${escapeHtml((info[i] || {}).username || '')}" onclick="event.preventDefault();openProfile('${i}')">${avatarHtml((info[i] || {}).avatar, (info[i] || {}).username, 38)}</a>`).join('') || '<span class="st-meta">لا أحد بعد</span>'}${followers.length > 7 ? `<span class="pf-more" onclick="setProfTab('followers')">+${followers.length - 7}</span>` : ''}</div></div>`;
      const wk = works.length ? works.map((x) => `<div class="pf-work">${x.cover && AV_OK.test(x.cover) ? `<img class="pf-wc" data-story="${x.id}" src="${x.cover}" alt="">` : `<div class="pf-wc" data-story="${x.id}"></div>`}
        <div style="flex:1"><strong>${escapeHtml(x.title)}</strong><div class="st-meta">👁 ${x.reads || 0} • ♥ ${likeCount(x.id)} • ☰ ${x.chapters || 1} فصل</div>
        <p style="font-size:.9rem">${escapeHtml((x.note || '').slice(0, 160))}</p>${stBadge(x)} ${tagsHtml(x)}
        <div><button class="btn btn-gold" onclick="openApprovedWork('${x.id}')">قراءة</button>${mine ? ` <button class="btn" onclick="openAddChapter('${x.id}')">＋ فصل</button> <button class="btn" onclick="startEdit('${x.id}')">تعديل</button>` : ''}</div></div></div>`).join('') : '<p>لا قصص منشورة بعد.</p>';
      const all = getPublishedWorks();
      const lists = (mine && myLists.length) ? `<div class="card"><h3>قوائم القراءة</h3>${myLists.map((l) => { const wids = Object.keys(libList).filter((k) => libList[k] === l.id), cv = all.filter((x) => wids.includes(x.id)).slice(0, 5); return `<div><strong>${escapeHtml(l.name)}</strong> <span class="st-meta">${wids.length} عمل</span><div class="pf-covers">${cv.map((x) => x.cover ? `<img data-story="${x.id}" src="${x.cover}" alt="">` : `<div data-story="${x.id}"></div>`).join('')}</div></div>`; }).join('')}</div>` : '';
      let main = '';
      if (profTab === 'about') main = `<div class="card"><h3>قصص بقلم ${name}</h3><p class="st-meta">${works.length} قصة منشورة</p>${wk}</div>${mine ? '<div id="my-stats" class="card"></div>' : ''}${lists}`;
      else if (profTab === 'followers') main = `<div class="card"><h3>المتابعون (${followers.length})</h3>${followers.map((i) => `<p>${person(i, 36)}</p>`).join('') || '<p>لا أحد بعد.</p>'}</div>`;
      else main = `<div class="card"><h3>يتابع (${following.length})</h3>${following.map((i) => `<p>${person(i, 36)}</p>`).join('') || '<p>لا يتابع أحدًا بعد.</p>'}</div>`;
      const heroBg = (p.banner && AV_OK.test(p.banner)) ? `linear-gradient(rgba(0,0,0,.45), rgba(0,0,0,.72)), url('${p.banner}')` : 'linear-gradient(135deg, #2a2a2a, #0e0e0e)';
      const fBtn = (!mine && user) ? `<button class="pf-follow ${isF ? 'on' : ''}" onclick="toggleFollow('${viewing}', ${isF})">${isF ? '✓ تتابعه' : '＋ متابعة'}</button>` : '';
      box.innerHTML = `<div class="pf-hero" style="background-image:${heroBg}">
          <div class="pf-top">${mine ? '<button class="btn pf-camera" onclick="pickBanner()">📷 الغلاف</button>' : '<span></span>'}${menu}<button type="button" class="pf-share" onclick="shareProfile('${viewing}')" title="مشاركة الملف" aria-label="مشاركة الملف"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 10.5l6.8-4M8.6 13.5l6.8 4"/></svg></button></div>
          ${ringed(viewing, `<span class="pf-av">${avatarHtml(p.avatar, p.username, 96)}</span>`)}
          <h2>${name}${vb(viewing)}</h2><div class="pf-handle">@${name}</div>
          ${fBtn}
          <div class="pf-stats"><span onclick="setProfTab('about')"><b>${works.length}</b>أعمال</span><span onclick="setProfTab('followers')"><b>${followers.length}</b>متابِعون</span><span onclick="setProfTab('following')"><b>${following.length}</b>يتابع</span></div>${p.banned ? '<p>هذا العضو محظور من النشر.</p>' : ''}
        </div>
        <div class="pf-tabs">${tab('about', 'عنّي')}${tab('followers', 'المتابعون')}${tab('following', 'يتابع')}</div>
        <div class="pf-body"><div>${side}</div><div>${main}</div></div>`;
      if (mine && profTab === 'about') loadMyStats();
    }

    /* أيقونة الحساب تفتح الملف الشخصي مباشرة بعد تسجيل الدخول */
    document.querySelector('.nav-tabs').addEventListener('click', (e) => {
      const b = e.target.closest('#auth-nav');
      if (!b || !sb || !user || !profile) return;
      e.stopPropagation(); e.preventDefault();
      openProfile(user.id);
      document.querySelectorAll('.nav-tabs .btn').forEach((x) => x.classList.toggle('btn-active', x === b));
    }, true);

    /* ===== أدوات المالكة: مفاتيح + كاتب موثوق + عدّاد المراجعة ===== */
    async function updateReviewBadge() {
      const el = document.getElementById('rev-count'); if (!el) return;
      if (!sb || !ownerUnlocked) { el.classList.add('zero'); return; }
      const c = (t, col, v) => sb.from(t).select('id', { count: 'exact', head: true }).eq(col, v);
      const [nw, a, b, r, tk] = await Promise.all([c('works', 'status', 'pending'), c('chapter_queue', 'status', 'pending'), c('work_revisions', 'status', 'pending'), c('reports', 'resolved', false), c('support_tickets', 'status', 'new')]);
      const n = (nw.count || 0) + (a.count || 0) + (b.count || 0) + (r.count || 0) + (tk.count || 0);
      el.textContent = n > 99 ? '99+' : n; el.classList.toggle('zero', n === 0);
    }
    async function setTrusted(uid, flag) {
      const { error } = await sb.rpc('set_trusted', { uid, flag });
      showToast(error ? error.message : (flag ? 'تم تفعيل كاتب موثوق' : 'تم إلغاء الثقة'));
      if (!error) { if (flag) trustedIds.add(uid); else trustedIds.delete(uid); }
      if (document.getElementById('tab-keys').classList.contains('active')) loadKeys(); else renderProfile();
    }
    let lastCode = null;
    async function setWorkPass(id) {
      const v = prompt('رمز جديد لهذا العمل (6 أحرف على الأقل). يمكنك استخدام الرمز المقترح:', randomCode()); if (v === null) return;
      const c = v.trim();
      if (c.length < 6 || c === 'athar2026') return showToast('اختاري رمزًا من 6 أحرف على الأقل وغير الرمز القديم');
      const { error } = await sb.rpc('set_work_passcode', { wid: id, code: await sha(c) });
      if (error) return showToast(error.message);
      lastCode = { id, code: c }; showToast('تم تعيين الرمز، انسخيه الآن'); loadKeys();
    }
    function copyLastCode() { if (lastCode) navigator.clipboard.writeText(lastCode.code).then(() => showToast('تم النسخ')); }
    async function changeMyPassword() {
      const p = prompt('كلمة المرور الجديدة لحسابك (8 أحرف على الأقل):'); if (p === null) return;
      if (p.length < 8) return showToast('كلمة المرور 8 أحرف على الأقل');
      const { error } = await sb.auth.updateUser({ password: p }); showToast(error ? error.message : 'تم تغيير كلمة المرور');
    }
    async function resetByEmail() {
      const { error } = await sb.auth.resetPasswordForEmail(user.email, { redirectTo: location.origin + location.pathname });
      showToast(error ? error.message : 'أُرسل رابط الاستعادة إلى بريدك');
    }
    async function loadKeys() {
      const box = document.getElementById('keys-box');
      if (!sb || !ownerUnlocked) { box.innerHTML = '<div class="card"><p>هذه الصفحة للمالكة فقط.</p></div>'; return; }
      const [w, t] = await Promise.all([
        sb.from('works').select('id,title,author').eq('status', 'approved').order('created_at', { ascending: false }),
        sb.from('profiles').select('id,username').eq('trusted', true)]);
      box.innerHTML = `
        <div class="card"><h3>🔑 كلمة مرور حسابك</h3><p>البريد: <strong>${escapeHtml(user.email || '')}</strong></p>
          <p class="st-meta">هي الكلمة الوحيدة التي تحتاجينها داخل أثر: تفتح لوحة المالكة وكل الأعمال. لا يمكن عرضها لأنها محفوظة مشفّرة، لكن يمكنك تغييرها أو استعادتها.</p>
          <button class="btn" onclick="changeMyPassword()">تغيير كلمة المرور</button> <button class="btn" onclick="resetByEmail()">إرسال رابط الاستعادة لبريدي</button></div>
        <div class="card"><h3>رموز وضع الكاتب</h3><p class="st-meta">لا تحتاجين أي رمز: زر "تفعيل وضع الكاتب" يفتح لك أي عمل مباشرة، وكذلك لكل كاتب في أعماله. عيّني رمزًا فقط إن أردتِ مشاركة النسخ مع شخص آخر. الرمز يظهر مرة واحدة بعد تعيينه.</p>
          ${(w.data || []).map((x) => `<p><strong>${escapeHtml(x.title)}</strong> — ${escapeHtml(x.author)}<br>${lastCode && lastCode.id === x.id ? `الرمز الجديد: <code dir="ltr">${escapeHtml(lastCode.code)}</code> <button class="btn btn-gold" onclick="copyLastCode()">نسخ</button> ` : ''}<button class="btn" onclick="setWorkPass(${jsArg(x.id)})">تعيين رمز جديد</button></p>`).join('') || '<p>لا أعمال منشورة.</p>'}</div>
        <div class="card"><h3>كلمات مرور خارج التطبيق</h3><p class="st-meta">ليست محفوظة هنا، ولا يصح وضعها داخل كود الموقع. احفظيها في مدير كلمات مرور:</p>
          <p>• لوحة Supabase (قاعدة البيانات)<br>• حساب استضافة الموقع، والنطاق إن وُجد<br>• بريدك (به تستعيدين بقية الحسابات)</p></div>
        <div class="card"><h3>✓ الكتّاب الموثوقون</h3><p class="st-meta">أعمال هؤلاء وفصولهم وتعديلاتهم تُنشر مباشرة دون مراجعة. لإضافة كاتب: افتحي صفحته واختاري ⋯ ثم "✓ كاتب موثوق".</p>
          ${(t.data || []).map((x) => `<p>${linkName(x.id, x.username)} <button class="btn btn-reject" onclick="setTrusted('${x.id}', false)">إلغاء الثقة</button></p>`).join('') || '<p>لا أحد بعد.</p>'}</div>`;
    }

    /* علامة التوثيق: للكتّاب الموثوقين وللمالكة، تظهر للجميع بجانب الاسم */
    let trustedIds = new Set();
    const vb = (id) => (id && trustedIds.has(id)) ? '<span class="vbadge" title="حساب موثّق">✓</span>' : '';

    /* ===== تواصل معنا ===== */
    function openContact() {
      if (!sb) return showToast('الخدمة تحتاج الاتصال بقاعدة البيانات');
      document.getElementById('settings-modal').style.display = 'none';
      document.getElementById('ct-contact').value = ''; document.getElementById('ct-msg').value = '';
      document.getElementById('ct-contact-label').textContent = user ? 'وسيلة تواصل إضافية (اختياري)' : 'بريدك أو وسيلة للتواصل (مطلوب)';
      document.getElementById('contact-modal').style.display = 'flex';
    }
    document.getElementById('ct-cancel').addEventListener('click', () => { document.getElementById('contact-modal').style.display = 'none'; });
    document.getElementById('ct-send').addEventListener('click', async () => {
      const msg = document.getElementById('ct-msg').value.trim(), contact = document.getElementById('ct-contact').value.trim(), kind = document.getElementById('ct-kind').value;
      if (msg.length < 5) return showToast('اكتب رسالة أوضح');
      if (!user && contact.length < 3) return showToast('اكتب بريدك أو وسيلة للتواصل لنتمكن من الرد');
      const last = +localStorage.getItem('athar_ct_last') || 0;
      if (Date.now() - last < 30000) return showToast('انتظر قليلًا قبل إرسال رسالة أخرى');
      const { error } = await sb.from('support_tickets').insert({ id: 't' + Date.now() + Math.random().toString(36).slice(2, 7), user_id: user ? user.id : null, kind, contact: contact || null, message: msg });
      if (error) return showToast(error.message);
      localStorage.setItem('athar_ct_last', String(Date.now()));
      if (user && profile && !ownerUnlocked) notify('', `رسالة تواصل جديدة من ${profile.username}`, adminId, 'tab:reports');
      document.getElementById('contact-modal').style.display = 'none'; showToast('وصلت رسالتك، شكرًا لتواصلك');
    });
    async function loadTickets() {
      const box = document.getElementById('tickets-box'); if (!box) return;
      if (!sb || !ownerUnlocked) { box.innerHTML = ''; return; }
      const { data } = await sb.from('support_tickets').select('*').eq('status', 'new').order('created_at', { ascending: false });
      const ids = [...new Set((data || []).map((x) => x.user_id).filter(Boolean))], nm = {};
      if (ids.length) { const q = await sb.from('profiles').select('id,username').in('id', ids); (q.data || []).forEach((x) => nm[x.id] = x.username); }
      box.innerHTML = (data || []).length ? '<h3>رسائل التواصل</h3>' + data.map((x) => `<div class="card"><p><strong>${escapeHtml(x.kind)}</strong> — ${x.user_id ? linkName(x.user_id, nm[x.user_id] || '؟') : 'زائر'}${x.contact ? ' • ' + escapeHtml(x.contact) : ''}</p>
        <p style="white-space:pre-wrap">${escapeHtml(x.message)}</p><p class="st-meta">${fmt(x.created_at)}</p>
        ${x.user_id ? `<button class="btn" onclick="replyTicket(${jsArg(x.user_id)})">رد برسالة</button> ` : ''}<button class="btn btn-gold" onclick="ticketDone(${jsArg(x.id)})">تم</button> <button class="btn btn-reject" onclick="ticketDel(${jsArg(x.id)})">حذف</button></div>`).join('') : '';
    }
    async function ticketDone(id) { await sb.from('support_tickets').update({ status: 'done' }).eq('id', id); loadTickets(); updateReviewBadge(); }
    async function ticketDel(id) { await sb.from('support_tickets').delete().eq('id', id); loadTickets(); updateReviewBadge(); }

    /* ===== القراءة بدون إنترنت ===== */
    let offIds = new Set(), offList = [];
    function safeSetPub(list) {
      list = list.map(({ content, ...w }) => w);
      try { localStorage.setItem(PUBLISHED_KEY, JSON.stringify(list)); }
      catch (e) { try { localStorage.setItem(PUBLISHED_KEY, JSON.stringify(list.map((w) => ({ ...w, cover: '' })))); } catch (e2) { console.warn('storage full'); } }
    }
    function idb() {
      return new Promise((res, rej) => {
        const r = indexedDB.open('athar_offline_v1', 1);
        r.onupgradeneeded = () => r.result.createObjectStore('works', { keyPath: 'id' });
        r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error);
      });
    }
    async function offGetAll() { try { const db = await idb(); return await new Promise((res) => { const q = db.transaction('works').objectStore('works').getAll(); q.onsuccess = () => res(q.result || []); q.onerror = () => res([]); }); } catch (e) { return []; } }
    async function offPut(w) { try { const db = await idb(); return await new Promise((res) => { const t = db.transaction('works', 'readwrite'); t.objectStore('works').put(w); t.oncomplete = () => res(true); t.onerror = () => res(false); }); } catch (e) { return false; } }
    async function offDel(id) { try { const db = await idb(); return await new Promise((res) => { const t = db.transaction('works', 'readwrite'); t.objectStore('works').delete(id); t.oncomplete = () => res(true); t.onerror = () => res(false); }); } catch (e) { return false; } }
    function applyOffline() {
      if (navigator.onLine || !offList.length) return;
      const cur = jget(PUBLISHED_KEY, []), have = new Set(cur.map((x) => x.id)), add = offList.filter((x) => !have.has(x.id));
      if (add.length) safeSetPub([...cur, ...add]);
      renderLibrary(); renderHome();
    }
    function refreshReaderOffline() {
      const b = document.getElementById('reader-offline'); if (!b) return;
      b.textContent = currentWorkId && offIds.has(currentWorkId) ? '✓ محمّل (إزالة التنزيل)' : '⬇ تنزيل للقراءة بدون إنترنت';
    }
    function prefetchImages(content) {
      (String(content || '').match(/!\[[^\]]*\]\(([^)\s]+)\)/g) || []).forEach((m) => { const u = (m.match(/\(([^)\s]+)\)/) || [])[1]; if (u && u.startsWith(IMG_PREFIX)) fetch(u).catch(() => {}); });
    }
    async function toggleOffline() {
      const w = currentWork; if (!w) return;
      if (offIds.has(w.id)) { await offDel(w.id); offIds.delete(w.id); offList = offList.filter((x) => x.id !== w.id); showToast('أُزيل التنزيل'); }
      else {
        if (!navigator.onLine) return showToast('يجب أن تكون متصلًا بالإنترنت للتنزيل');
        if (!(await offPut(w))) return showToast('تعذّر التنزيل (قد تكون مساحة التخزين ممتلئة)');
        offIds.add(w.id); offList.push(w); prefetchImages(w.content); showToast('تم التنزيل، يمكنك قراءته بدون إنترنت');
      }
      refreshReaderOffline();
    }
    function updateOnline() { document.getElementById('offline-bar').style.display = navigator.onLine ? 'none' : 'block'; }
    window.addEventListener('online', () => { updateOnline(); if (sb) cloudPull(); });
    window.addEventListener('offline', () => { updateOnline(); applyOffline(); });
    updateOnline();
    offGetAll().then((all) => { offList = all; offIds = new Set(all.map((x) => x.id)); applyOffline(); refreshReaderOffline(); });
    let installEvt = null;
    window.addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); installEvt = e; document.getElementById('install-btn').style.display = 'inline-block'; });
    document.getElementById('install-btn').addEventListener('click', async () => { if (!installEvt) return; installEvt.prompt(); await installEvt.userChoice; installEvt = null; document.getElementById('install-btn').style.display = 'none'; });
    window.addEventListener('appinstalled', () => { document.getElementById('install-btn').style.display = 'none'; showToast('تم تثبيت التطبيق'); });

    /* ===== إصلاحات ومزايا الدفعة الأخيرة ===== */
    const isTrusted = () => !!(profile && (profile.trusted || profile.is_admin));
    let pendingW = (() => { const v = new URLSearchParams(location.search).get('w'); return v && /^[A-Za-z0-9_-]{1,64}$/.test(v) ? v : null; })();
    // رابط فصل (?w=..&c=..) أو ملف شخصي (?u=..)
    var pendingC = null;
    const linkQ = new URLSearchParams(location.search);
    if (pendingW && /^[1-9]\d{0,3}$/.test(linkQ.get('c') || '')) pendingC = +linkQ.get('c') - 1;
    const pendingU = /^[A-Za-z0-9_-]{1,64}$/.test(linkQ.get('u') || '') ? linkQ.get('u') : null;
    if (pendingW || pendingU) history.replaceState(null, '', location.pathname);
    let acMode = 'new', acEditIdx = 0, acEditWork = null, myWorksCache = {};
    /* --- الخطوط --- */
    function applyReaderStyle() { applyFonts(); }
    function applyFonts() {
      const root = document.documentElement.style, b = document.body.classList;
      const sf = localStorage.getItem(FK.site), rf = localStorage.getItem(FK.read), rs = localStorage.getItem(FK.size);
      if (sf && FONTS[sf]) root.setProperty('--site-font', FONTS[sf]); else root.removeProperty('--site-font');
      if (rf && FONTS[rf]) root.setProperty('--reader-font', FONTS[rf]); else root.removeProperty('--reader-font');
      if (rs) root.setProperty('--reader-size', rs + 'px'); else root.removeProperty('--reader-size');
      b.toggle('f-site', !!(sf && FONTS[sf])); b.toggle('f-read', !!(rf && FONTS[rf])); b.toggle('f-size', !!rs);
      const rc = document.getElementById('reader-content'); if (rc) { rc.style.fontFamily = ''; rc.style.fontSize = ''; }
    }
    applyFonts();
    /* --- الرئيسية: أغلفة بجانب بعضها --- */
    const fmtNum = (n) => n >= 1e6 ? (n / 1e6).toFixed(1) + 'M' : n >= 1e3 ? (n / 1e3).toFixed(1) + 'K' : String(n);
    function renderHome() {
      const nw = document.getElementById('home-new'), top = document.getElementById('home-top'), gn = document.getElementById('home-genre'); if (!nw || !top || !gn) return;
      renderContinue();
      const all = getPublishedWorks().slice();
      if (!all.length) { nw.innerHTML = '<p>لا أعمال منشورة بعد.</p>'; top.innerHTML = gn.innerHTML = ''; return; }
      const bt = (w) => new Date(w.submittedAt || 0).getTime();
      const isUp = (w) => w.updatedAt && (new Date(w.updatedAt) - new Date(w.submittedAt)) > 60000;
      const item = (w) => `<div class="hitem" data-story="${escapeHtml(w.id)}" title="${escapeHtml(w.title)}">
        <div class="hcover${w.cover ? '' : ' empty'}"${w.cover ? ` style="background-image:url('${w.cover}')"` : ''}>${w.cover ? '' : `<span>${escapeHtml(w.title)}</span>`}${isUp(w) ? '<em class="hnew">فصل جديد</em>' : ''}</div>
        <div class="hname">${escapeHtml(w.title)}</div><div class="hviews">★ ${fmtNum(likeCount(w.id))} • 👁 ${fmtNum(w.reads || 0)}</div></div>`;
      const row = (box, title, list) => { box.innerHTML = list.length ? `<h2 class="home-h">${title}</h2><div class="hrow">${list.slice(0, 12).map(item).join('')}</div>` : ''; };
      row(nw, 'مقترحات وصلت حديثًا', all.slice().sort((a, b) => bt(b) - bt(a)));
      // التقييم والمشاهدة بوزن متساوٍ
      const maxL = Math.max(1, ...all.map((w) => likeCount(w.id))), maxR = Math.max(1, ...all.map((w) => w.reads || 0));
      const score = (w) => likeCount(w.id) / maxL + (w.reads || 0) / maxR;
      row(top, 'الأعلى تقييمًا ومشاهدة', all.slice().sort((a, b) => score(b) - score(a)));
      // تصنيفات ما يقرؤه (ثم المكتبة والإعجابات): غير المقروء أولًا
      const pr = jget(PROG_KEY, {}), fav = {};
      [...Object.keys(pr), ...jget(LIB_KEY, []), ...myLikes].forEach((id) => { const w = all.find((x) => x.id === id); if (w && w.genre) fav[w.genre] = (fav[w.genre] || 0) + 1; });
      const same = all.filter((w) => fav[w.genre]).sort((a, b) => (pr[a.id] ? 1 : 0) - (pr[b.id] ? 1 : 0) || fav[b.genre] - fav[a.genre] || score(b) - score(a));
      row(gn, 'من التصنيف الذي تقرؤه', same);
      if (!same.length) gn.innerHTML = '<h2 class="home-h">من التصنيف الذي تقرؤه</h2><p class="st-meta">ابدأ قراءة رواية، وستظهر هنا روايات من نفس تصنيفها.</p>';
    }
    /* --- نافذة الفصل: وضع التعديل --- */
    function setAcMode(m) {
      acMode = m; const edit = m === 'edit', when = document.getElementById('ac-when');
      document.getElementById('ac-save').textContent = edit ? 'حفظ التعديل' : (isTrusted() ? 'نشر الفصل' : 'إرسال للمراجعة');
      when.style.display = edit ? 'none' : ''; if (when.previousElementSibling) when.previousElementSibling.style.display = edit ? 'none' : '';
      document.getElementById('ac-draft').style.display = edit ? 'none' : '';
    }
    const rebuildContent = (chs) => (chs.length === 1 && !chs[0].title) ? chs[0].text : chs.map((c, i) => '## ' + (c.title || 'الفصل ' + (i + 1)) + '\n' + c.text).join('\n\n');
    async function submitRevisionFromWork(wid, w, content) {
      await sb.from('work_revisions').delete().eq('work_id', wid).eq('user_id', user.id).eq('status', 'pending');
      const { error } = await sb.from('work_revisions').insert({ id: 'v' + Date.now(), work_id: wid, user_id: user.id, title: w.title, genre: w.genre, age_rating: w.age_rating, note: w.note, tags: w.tags || [], cover: w.cover || null, content });
      if (error) { showToast(error.message); return false; }
      if (!isTrusted()) notify('', `${profile.username} أرسل تعديلًا على «${w.title}» للمراجعة`, adminId, 'tab:reports');
      return true;
    }
    async function openEditChapter(wid, idx) {
      const w = await loadForEdit(wid);
      const c = w && parseChapters(w.content)[idx]; if (!c) return showToast('تعذّر فتح الفصل');
      acId = wid; acEditIdx = idx; acEditWork = w; acDraftId = null; setAcMode('edit');
      document.getElementById('ac-work').textContent = 'تعديل الفصل ' + (idx + 1) + ' في «' + w.title + '»';
      document.getElementById('ac-title').value = c.title || ''; document.getElementById('ac-text').value = c.text;
      document.getElementById('ac-text').dispatchEvent(new Event('input'));
      document.getElementById('chapter-modal').style.display = 'flex';
    }
    async function saveChapterEdit() {
      const t = document.getElementById('ac-title').value.trim().replace(/^#+\s*/, '').replace(/\n/g, ' ').slice(0, 120) || 'الفصل ' + (acEditIdx + 1);
      const b = document.getElementById('ac-text').value.trim(); if (!b) return showToast('نص الفصل فارغ');
      const chs = parseChapters(acEditWork.content); chs[acEditIdx] = { title: t, text: b };
      if (!(await submitRevisionFromWork(acId, acEditWork, rebuildContent(chs)))) return;
      document.getElementById('chapter-modal').style.display = 'none';
      showToast(isTrusted() ? 'تم حفظ التعديل ونشره' : 'أُرسل التعديل للمراجعة'); await cloudPull(); renderMyWorks();
      if (editingId === acId) { const n = await loadForEdit(acId); if (n) renderEditChapters(acId, n.content); }
    }
    async function deleteChapter(wid, idx) {
      const w = await loadForEdit(wid); if (!w) return;
      const chs = parseChapters(w.content);
      if (chs.length <= 1) return showToast('لا يمكن حذف الفصل الوحيد، احذفي القصة بدلًا من ذلك');
      if (!confirm('حذف هذا الفصل؟' + (isTrusted() ? '' : ' (سيُرسل طلب الحذف للمراجعة)'))) return;
      chs.splice(idx, 1);
      if (!(await submitRevisionFromWork(wid, w, rebuildContent(chs)))) return;
      showToast(isTrusted() ? 'تم حذف الفصل' : 'أُرسل طلب الحذف للمراجعة'); await cloudPull(); renderMyWorks();
    }
    /* --- أعمالي: حذف وإلغاء نشر ومعاينة وإحصائيات ومشاركة --- */
    async function deleteMyWork(id) {
      if (!confirm('هل تريدين حذف القصة نهائيًا مع فصولها وتعليقاتها؟ لا يمكن التراجع.')) return;
      const { error } = await sb.rpc('delete_my_work', { wid: id }); if (error) return showToast(error.message);
      showToast('تم حذف القصة'); await cloudPull(); renderMyWorks();
    }
    async function setMyVisibility(id, pub) {
      const { error } = await sb.rpc('set_my_work_visibility', { wid: id, pub }); if (error) return showToast(error.message);
      showToast(pub ? 'تمت إعادة النشر' : 'تم إلغاء النشر'); await cloudPull(); renderMyWorks();
    }
    function previewMyWork(id) { const w = myWorksCache[id]; if (w) previewText(w.content); }
    /* ===== صفحة الرواية ===== */
    var storyId = null, storyTab = 'sum', storySeq = 0;
    const shortNum = (n) => n >= 1000 ? (n / 1000).toFixed(1).replace(/\.0$/, '') + 'K' : String(n || 0);
    const arDate = (d) => d ? new Date(d).toLocaleDateString('ar-EG', { year: 'numeric', month: 'short', day: 'numeric' }) : '';
    const spIc = (d) => `<svg class="sp-ic" viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
    const SP_IC = {
      eye: '<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
      star: '<path d="M12 3l2.8 5.8 6.2.8-4.6 4.3 1.2 6.1-5.6-3.1L6.4 20l1.2-6.1L3 9.6l6.2-.8z"/>',
      list: '<path d="M9 6h12M9 12h12M9 18h12M3.5 6h.5M3.5 12h.5M3.5 18h.5"/>',
      book: '<path d="M12 6c-2-1.5-5-2-9-1.5v14c4-.5 7 0 9 1.5 2-1.5 5-2 9-1.5v-14c-4-.5-7 0-9 1.5zM12 6v14"/>',
      horn: '<path d="M4 9v5h3l9 5V4L7 9H4zM8 14l1 6h3l-1-5M19 9v5"/>',
      info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>'
    };
    async function openStory(id) {
      const w = getPublishedWorks().find((x) => x.id === id) || offList.find((x) => x.id === id);
      if (!w) return showToast('هذا العمل غير متاح');
      if (storyId !== id) storyTab = 'sum';
      storyId = id; const seq = ++storySeq;
      let content = w.content, author = {}, dates = {};
      switchTab('story'); window.scrollTo(0, 0);
      const box = document.getElementById('story-box');
      box.innerHTML = '<p>جارٍ التحميل...</p>';
      if (sb && navigator.onLine) {
        try {
          const [c, a, d] = await Promise.all([fetchContent(id),
            w.userId ? sb.from('profiles').select('username,avatar').eq('id', w.userId).maybeSingle() : {},
            sb.from('chapter_dates').select('title,published_at').eq('work_id', id)]);
          content = c || content; author = a.data || {};
          (d.data || []).forEach((x) => dates[x.title] = x.published_at);
        } catch (e) {}
      }
      if (seq !== storySeq) return;
      const chs = content ? parseChapters(content) : [];
      const total = chs.length || w.chapters || 1, pr = jget(PROG_KEY, {})[id];
      const fresh = Object.values(dates).filter((d) => Date.now() - new Date(d) < 7 * 864e5).length;
      const desc = w.note || w.excerpt || '';
      const parts = chs.length ? chs.map((c, k) => `<button type="button" class="sp-part" onclick="readPart(${k})"><span>${escapeHtml(c.title || (chs.length > 1 ? 'الفصل ' + (k + 1) : w.title))}</span><span class="st-meta">${arDate(dates[c.title] || (k === 0 ? w.submittedAt : ''))}</span></button>`).join('') : '<p>تعذّر تحميل الفصول، تأكد من الاتصال.</p>';
      box.innerHTML = `
        <button type="button" class="sp-back" onclick="history.back()">→ رجوع</button>
        <div class="sp-head">
          <div class="sp-cover"${w.cover ? ` style="background-image:url('${w.cover}')"` : ''}>${w.cover ? '' : escapeHtml(w.title)}</div>
          <div class="sp-info"><h2>${escapeHtml(w.title)}</h2>
            <div class="sp-author" ${w.userId ? `onclick="openProfile(${jsArg(w.userId)})"` : ''}>${avatarHtml(author.avatar, w.author, 36)} <span>${escapeHtml(author.username || w.author)}</span>${vb(w.userId)}</div>
            <div class="sp-stats"><span>${spIc(SP_IC.eye)}${shortNum(w.reads)}</span><span>${spIc(SP_IC.star)}${shortNum(likeCount(id))}</span><span>${spIc(SP_IC.list)}<bdi>${total} فصل</bdi></span></div>
          </div>
        </div>
        <div class="sp-tabs"><button type="button" data-sp="sum" onclick="setStoryTab('sum')"><span>الملخص</span></button><button type="button" data-sp="parts" onclick="setStoryTab('parts')"><span>الفصول${fresh ? ` <small>${fresh} جديد</small>` : ''}</span></button></div>
        <div id="sp-sum">
          ${isNovel(w) ? `<p class="sp-line">${spIc(SP_IC.book)}<strong>${w.completed ? 'مكتملة' : 'مستمرة'}</strong></p>` : ''}
          <p class="sp-line">${spIc(SP_IC.horn)}<span>آخر نشر ${arDate(Object.values(dates).sort().pop() || w.updatedAt || w.submittedAt)}</span></p>
          <p class="sp-line">${spIc(SP_IC.info)}<span>${escapeHtml(w.workType || 'رواية')} • ${escapeHtml(w.genre || 'أدب')}${w.ageRating === '16' ? ' • +16' : ''}</span></p>
          <hr>${(w.tags || []).length ? `<p class="sp-tags">الوسوم ${tagsHtml(w)}</p>` : ''}
          <p class="sp-desc${desc.length > 220 ? ' short' : ''}">${escapeHtml(desc)}</p>
          ${desc.length > 220 ? '<button type="button" class="sp-more" onclick="this.previousElementSibling.classList.remove(\'short\');this.remove()">قراءة المزيد</button>' : ''}
          <hr><p><button type="button" class="btn" onclick="shareLink(document.querySelector('#story-box h2').textContent, '?w=${id}')">🔗 مشاركة</button> <button type="button" class="btn" onclick="reportIt('work','${id}')">إبلاغ</button></p>
        </div>
        <div id="sp-parts">${parts}</div>
        <div class="sp-bottom"><button type="button" class="sp-read" onclick="openApprovedWork('${id}')">${pr ? 'متابعة القراءة' : 'ابدأ القراءة'}</button><button type="button" class="sp-add" onclick="storyLib()" aria-label="حفظ في مكتبتي">${jget(LIB_KEY, []).includes(id) ? '✓' : '＋'}</button></div>`;
      setStoryTab(storyTab);
    }
    function setStoryTab(t) {
      storyTab = t;
      ['sum', 'parts'].forEach((k) => { document.getElementById('sp-' + k).style.display = k === t ? 'block' : 'none'; document.querySelector(`[data-sp="${k}"]`).classList.toggle('on', k === t); });
    }
    function storyLib() { toggleLib(storyId); document.querySelector('.sp-add').textContent = jget(LIB_KEY, []).includes(storyId) ? '✓' : '＋'; }
    async function readPart(k) { pendingC = k; await openApprovedWork(storyId); pendingC = null; }
    // الضغط على أي غلاف رواية يفتح صفحتها
    document.addEventListener('click', (e) => {
      const c = e.target.closest('[data-story]');
      if (!c) return;
      e.preventDefault(); e.stopPropagation(); storyTab = 'sum'; openStory(c.dataset.story);
    }, true);

    /* ===== المشاركة ===== */
    function shareLink(title, query) {
      const url = location.origin + location.pathname + query;
      const copy = () => { if (navigator.clipboard) navigator.clipboard.writeText(url).then(() => showToast('تم نسخ الرابط')).catch(() => prompt('انسخ الرابط:', url)); else prompt('انسخ الرابط:', url); };
      if (navigator.share) navigator.share({ title, url }).catch((e) => { if (e.name !== 'AbortError') copy(); });
      else copy();
    }
    function shareWork(id) { const w = myWorksCache[id]; shareLink(w ? w.title : 'أثر', '?w=' + id); }
    function shareChapter() {
      if (!currentWork || !currentWorkId) return showToast('افتح عملًا أولًا');
      shareLink(`${currentWork.title} - ${(readerChapters[readerIdx] || {}).title || 'الفصل ' + (readerIdx + 1)}`, `?w=${currentWorkId}&c=${readerIdx + 1}`);
    }
    function shareProfile(id) { shareLink('ملف على أثر', '?u=' + id); }
    async function toggleStats(id) {
      const box = document.getElementById('stats-' + id); if (!box) return;
      if (box.style.display === 'block') { box.style.display = 'none'; return; }
      box.style.display = 'block'; box.innerHTML = 'جارٍ التحميل...';
      const [cr, cm] = await Promise.all([sb.from('chapter_reads').select('*').eq('work_id', id), sb.from('comments').select('chapter').eq('work_id', id)]);
      const w = myWorksCache[id], chs = parseChapters(w.content);
      box.innerHTML = chs.map((c, k) => { const r = (cr.data || []).find((x) => x.chapter === k); return `<div class="sw-chrow"><span>${k + 1}. ${escapeHtml(c.title || 'الفصل ' + (k + 1))}</span><span class="st-meta">👁 ${r ? r.reads : 0} • 💬 ${(cm.data || []).filter((x) => x.chapter === k).length}</span></div>`; }).join('');
    }
    async function renderMyWorks() {
      const sv = document.getElementById('stories-view'); if (!sv || !sb) return;
      const old = document.getElementById('my-works-box'); if (old) old.innerHTML = '';
      if (!formOpen) showStoriesView();
      if (!user || !profile) { sv.innerHTML = '<div class="card st-empty"><p>سجّلي الدخول لتبدئي الكتابة.</p><button class="btn btn-gold" onclick="switchTab(\'auth\')">تسجيل الدخول</button></div>'; return; }
      const [w, q, dr] = await Promise.all([
        sb.from('works').select(OWN_COLS).eq('user_id', user.id).order('created_at', { ascending: false }),
        sb.from('chapter_queue').select('*').eq('user_id', user.id).in('status', ['pending', 'approved']).order('created_at'),
        sb.from('drafts').select('*').eq('user_id', user.id).order('updated_at', { ascending: false })]);
      const data = w.data || [], qBy = {}, dBy = {}; myWorksCache = {}; data.forEach((x) => myWorksCache[x.id] = x);
      const rv = await sb.from('work_revisions').select('work_id,content').eq('user_id', user.id).eq('status', 'pending');
      const rev = {}; (rv.data || []).forEach((r) => rev[r.work_id] = r.content);
      const cmc = {};
      if (data.length) { const c = await sb.from('comments').select('work_id').in('work_id', data.map((x) => x.id)); (c.data || []).forEach((x) => cmc[x.work_id] = (cmc[x.work_id] || 0) + 1); }
      (q.data || []).forEach((c) => (qBy[c.work_id] = qBy[c.work_id] || []).push(c));
      (dr.data || []).filter((d) => d.data && d.data.kind === 'chapter').forEach((d) => (dBy[d.data.work_id] = dBy[d.data.work_id] || []).push(d));
      const head = '<div class="st-head"><h2>قصصي</h2><button class="btn btn-gold" onclick="newStory()">＋ اكتب قصة</button></div><div><span class="st-tab">كل القصص</span></div>';
      if (!data.length) {
        sv.innerHTML = head + `<div class="card st-empty"><svg width="84" height="84" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" style="color:var(--silver-muted)"><path d="M5 4v16"/><path d="M10 4v16"/><path d="M15 5.5l4 14.5"/></svg>
          <p>مرحبًا، ${escapeHtml(profile.username)}! لم تقومي بكتابة أي قصة بعد.</p><button class="btn btn-gold" onclick="newStory()">＋ اكتب قصة</button></div>`;
        return;
      }
      sv.innerHTML = head + data.map((x) => {
        const chs = parseChapters(x.content), ok = x.status === 'approved', unpub = x.status === 'unpublished', nd = (dBy[x.id] || []).length;
        const label = ok ? (chs.length === 1 ? 'فصل (1) منشور' : chs.length + ' فصلًا منشورًا') : (unpub ? 'غير منشورة' : 'قيد المراجعة');
        const when = x.updated_at || x.created_at, dt = when ? new Date(when).toLocaleDateString('ar-EG', { year: 'numeric', month: 'long', day: 'numeric' }) : '';
        const cover = coverImg({ id: ok ? x.id : '', cover: AV_OK.test(x.cover || '') ? x.cover : '' }, 100, 140) || '<div style="width:100px;height:140px;border-radius:8px;background:var(--bg-deep)"></div>';
        return `<div class="sw-row">
          <div class="sw-main">${cover}<div><h3>${escapeHtml(x.title)}</h3>
            <div class="sw-sub">${label}${nd ? ' - ' + nd + ' مسودة' : ''}</div>${stBadge(x)}
            <div class="st-meta">تم التحديث ${dt}</div>
            <div class="st-meta">💬 ${cmc[x.id] || 0} &nbsp; ★ ${likeCount(x.id)} &nbsp; 👁 ${x.reads || 0}</div></div></div>
          <div class="sw-actions">
            ${ok ? `<details class="sw-menu"><summary class="btn btn-gold">واصل الكتابة ⌄</summary><div><button class="btn" onclick="openAddChapter('${x.id}')">＋ فصل جديد</button><button class="btn" onclick="startEdit('${x.id}')">تعديل بيانات القصة</button></div></details>` : ''}
            <button class="btn" onclick="toggleStats('${x.id}')">الإحصائيات</button>${ok && isNovel(x) ? ` <button class="btn" onclick="setCompleted('${x.id}', ${!x.completed})">${x.completed ? 'إعادتها إلى مستمرة' : 'تحديد كمكتملة'}</button>` : ''}
            ${ok ? `<button class="btn" onclick="shareWork('${x.id}')">شارك</button>` : ''}
            <details class="pf-menu"><summary>⋮</summary><div><button class="btn" onclick="previewMyWork('${x.id}')">معاينة</button>${ok ? `<button class="btn" onclick="setMyVisibility('${x.id}', false)">إلغاء النشر</button>` : ''}${unpub ? `<button class="btn btn-gold" onclick="setMyVisibility('${x.id}', true)">إعادة النشر</button>` : ''}<button class="btn btn-reject" onclick="deleteMyWork('${x.id}')">احذف القصة</button></div></details>
          </div>
          <div id="stats-${x.id}" class="sw-chs" style="display:none"></div>
          <div class="sw-chs">${parseChapters(rev[x.id] || x.content).map((c, k) => `<div class="sw-chrow"><span>${k + 1}. ${escapeHtml(c.title || 'الفصل ' + (k + 1))}</span>${ok ? `<span><button class="btn" onclick="openEditChapter('${x.id}', ${k})">تعديل</button> <button class="btn btn-reject" onclick="deleteChapter('${x.id}', ${k})">حذف</button></span>` : ''}</div>`).join('')}
            ${rev[x.id] ? '<div class="st-meta">⏳ فيه تعديلات بانتظار المراجعة</div>' : ''}
            ${(qBy[x.id] || []).map((c) => `<div class="sw-chrow" style="opacity:.75">⏳ ${escapeHtml(c.title)} — ${c.status === 'pending' ? 'بانتظار موافقة المالكة' : (c.publish_at ? 'سيُنشر ' + fmt(c.publish_at) : 'يُنشر الآن')}</div>`).join('')}
            ${(dBy[x.id] || []).map((d) => `<div class="sw-chrow" style="opacity:.85"><span>📝 مسودة: ${escapeHtml(d.data.title || 'فصل دون عنوان')}</span><span><button class="btn" onclick="openAddChapter('${x.id}','${d.id}')">متابعة</button> <button class="btn btn-reject" onclick="delChapterDraft('${d.id}')">حذف</button></span></div>`).join('')}
            ${ok ? `<button class="story-add" onclick="openAddChapter('${x.id}')">＋ إضافة فصل جديد</button>` : ''}</div>
        </div>`;
      }).join('');
    }

    /* ===== بحث الأعضاء + اختيار المستلم من المتابَعين ===== */
    let searchMode = false, followingUsers = [], msT = null;
    function openMemberSearch() {
      searchMode = true; viewing = null; switchTab('profile');
      const q = document.getElementById('member-q'); q.value = ''; setTimeout(() => q.focus(), 60);
    }
    async function renderMemberSearch() {
      const box = document.getElementById('profile-box'); if (!box) return;
      document.getElementById('member-search-card').style.display = 'block';
      if (!sb) { box.innerHTML = '<div class="card"><p>غير متصل بقاعدة البيانات.</p></div>'; return; }
      const q = (document.getElementById('member-q').value || '').trim().replace(/[%_\\,()]/g, '');
      let list = [], title = '';
      if (q) {
        const { data } = await sb.from('profiles').select('id,username,avatar').ilike('username', '%' + q + '%').limit(20);
        list = data || []; title = 'نتائج البحث';
      } else if (user) {
        await loadFollowing(); list = followingUsers; title = 'الأعضاء الذين تتابعهم';
      } else title = 'اكتب اسم العضو في خانة البحث';
      box.innerHTML = `<div class="card"><h3>${title}</h3>${list.map((x) => `<p><a href="#" style="text-decoration:none;color:inherit;display:inline-flex;align-items:center;gap:8px" onclick="event.preventDefault();openProfile('${x.id}')">${avatarHtml(x.avatar, x.username, 36)} <span>${escapeHtml(x.username)}</span>${vb(x.id)}</a></p>`).join('') || (q || user ? '<p>لا توجد نتائج.</p>' : '')}</div>`;
    }
    document.getElementById('member-q').addEventListener('input', () => {
      clearTimeout(msT); msT = setTimeout(() => { searchMode = true; viewing = null; renderMemberSearch(); }, 250);
    });
    async function loadFollowing() {
      if (!sb || !user) { followingUsers = []; } else {
        const f = await sb.from('follows').select('followed_id').eq('follower_id', user.id), ids = (f.data || []).map((x) => x.followed_id);
        if (ids.length) { const r = await sb.from('profiles').select('id,username,avatar').in('id', ids); followingUsers = (r.data || []).sort((a, b) => a.username.localeCompare(b.username, 'ar')); }
        else followingUsers = [];
      }
      const dl = document.getElementById('msg-to-list'), ch = document.getElementById('msg-to-chips');
      if (dl) dl.innerHTML = followingUsers.map((x) => `<option value="${escapeHtml(x.username)}"></option>`).join('');
      if (ch) ch.innerHTML = followingUsers.length ? '<span class="st-meta" style="width:100%">من تتابعهم (اضغطي على الاسم):</span>' + followingUsers.slice(0, 30).map((x) => `<button type="button" class="btn" data-n="${escapeHtml(x.username)}" onclick="pickRecipient(this.dataset.n)">${avatarHtml(x.avatar, x.username, 22)} ${escapeHtml(x.username)}</button>`).join('') : '';
    }
    function pickRecipient(name) { document.getElementById('msg-to').value = name; document.getElementById('msg-text').focus(); }
    document.querySelector('.nav-tabs').addEventListener('click', (e) => {
      const b = e.target.closest('#members-nav'); if (!b) return;
      e.stopPropagation(); e.preventDefault(); openMemberSearch();
      document.querySelectorAll('.nav-tabs .btn').forEach((x) => x.classList.toggle('btn-active', x === b));
    }, true);

    /* ===== سياستنا + من نحن ===== */
    function openLegal(kind) {
      const t = document.getElementById(kind === 'about' ? 'tpl-about' : 'tpl-policy');
      document.getElementById('legal-body').innerHTML = ''; document.getElementById('legal-body').appendChild(t.content.cloneNode(true));
      const m = document.getElementById('legal-modal'); m.style.display = 'block'; m.scrollTop = 0;
    }
    var consentGiven = false;
    const consentBoxes = ['consent-terms', 'consent-age'].map((i) => document.getElementById(i));
    function openConsent() {
      const body = document.getElementById('consent-body');
      body.innerHTML = ''; body.appendChild(document.getElementById('tpl-policy').content.cloneNode(true));
      consentBoxes.forEach((c) => c.checked = false); document.getElementById('consent-ok').disabled = true;
      const m = document.getElementById('consent-modal'); m.style.display = 'block'; m.scrollTop = 0; body.scrollTop = 0;
    }
    consentBoxes.forEach((c) => c.addEventListener('change', () => document.getElementById('consent-ok').disabled = !consentBoxes.every((x) => x.checked)));
    document.getElementById('consent-ok').addEventListener('click', () => {
      consentGiven = true; document.getElementById('consent-modal').style.display = 'none';
      document.getElementById('auth-form').requestSubmit();
    });
    function closeLegal() { document.getElementById('legal-modal').style.display = 'none'; }
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeLegal(); });
    /* ===== تحميل خفيف: القوائم بلا نصوص، والنص عند الفتح ===== */
    var currentWork = null, myBlocks = new Set();
    const META = 'id,title,author,work_type,genre,note,status,created_at,updated_at,user_id,age_rating,reads,tags,completed,excerpt,chapters';
    const OWN_COLS = META + ',cover,content';
    const covers = new Map(), offFresh = new Set();
    const metaWork = (r) => ({ ...toWork({ ...r, cover: covers.get(r.id) || '' }), excerpt: r.excerpt, chapters: r.chapters });
    async function fetchContent(id) { const { data } = await sb.from('works').select('content').eq('id', id).maybeSingle(); return data && data.content; }
    async function pullPublished() {
      const { data } = await sb.from('works').select(META).eq('status', 'approved').order('created_at', { ascending: false });
      if (!data) return;
      const need = data.filter((r) => !covers.has(r.id)).map((r) => r.id);
      for (let i = 0; i < need.length; i += 40) {
        const c = await sb.from('works').select('id,cover').in('id', need.slice(i, i + 40));
        (c.data || []).forEach((x) => covers.set(x.id, x.cover || ''));
      }
      const list = data.filter((r) => okId(r.id)).map(metaWork); safeSetPub(list);
      for (const w of list) {
        if (!offIds.has(w.id)) continue;
        const old = offList.find((x) => x.id === w.id), key = w.id + w.updatedAt + w.chapters;
        if (offFresh.has(key)) continue;
        const content = await fetchContent(w.id); if (!content) continue;
        const full = { ...old, ...w, content };
        if (await offPut(full)) { offList = [...offList.filter((x) => x.id !== w.id), full]; offFresh.add(key); }
      }
      if (user) { const b = await sb.from('blocks').select('blocked_id'); myBlocks = new Set((b.data || []).map((x) => x.blocked_id)); await loadRings(); }
    }
    let openSeq = 0;
    // نافذة سؤال بتصميم الموقع: ترجع النص أو true، و null عند الإلغاء
    let askDone = null;
    function askBox({ title, message = '', value, ok = 'موافق', max }) {
      if (askDone) askDone(null);
      const el = (i) => document.getElementById(i), input = el('ask-input'), edit = value !== undefined;
      el('ask-title').textContent = title; el('ask-msg').textContent = message; el('ask-ok').textContent = ok;
      input.style.display = edit ? '' : 'none'; input.value = edit ? value : '';
      if (max) input.maxLength = max; else input.removeAttribute('maxlength');
      el('ask-modal').style.display = 'flex'; (edit ? input : el('ask-ok')).focus();
      return new Promise((res) => {
        askDone = (v) => { askDone = null; el('ask-modal').style.display = 'none'; res(v); };
        el('ask-ok').onclick = () => askDone(edit ? input.value : true);
        el('ask-no').onclick = () => askDone(null);
      });
    }
    window.addEventListener('popstate', () => { if (askDone) askDone(null); });
    async function downloadBackup() {
      if (!sb || !ownerUnlocked) return showToast('هذا الزر للمالكة فقط');
      const btn = document.getElementById('backup-btn'); btn.disabled = true;
      const out = { created_at: new Date().toISOString() };
      try {
        for (const [table, cols, order] of [['works', OWN_COLS, ['id']], ['chapter_queue', '*', ['id']], ['work_revisions', '*', ['id']], ['profiles', '*', ['id']], ['comments', '*', ['id']], ['follows', '*', ['follower_id', 'followed_id']], ['reports', '*', ['id']]]) {
          const rows = [];
          for (let from = 0; ; ) {
            let q = sb.from(table).select(cols); order.forEach((o) => q = q.order(o));
            const { data, error } = await q.range(from, from + 99);
            if (error) throw new Error(table + ': ' + error.message);
            if (!data.length) break;
            rows.push(...data); from += data.length;
          }
          out[table] = rows;
        }
        const a = document.createElement('a');
        a.href = URL.createObjectURL(new Blob([JSON.stringify(out)], { type: 'application/json' }));
        a.download = 'athar-backup-' + out.created_at.slice(0, 10) + '.json';
        document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
        showToast(`تم تنزيل النسخة: ${out.works.length} عمل`);
      } catch (e) { showToast('فشلت النسخة: ' + e.message); }
      btn.disabled = false;
    }
    async function ageOk(w) {
      if (w.ageRating !== '16' || (user && w.userId === user.id)) return true;
      const key = 'athar_age16_' + w.id;
      if (sessionStorage.getItem(key)) return true;
      const yes = await askBox({ title: 'تنبيه +16', message: 'هذا العمل مخصص لمن عمرهم 16 سنة فأكثر. هل عمرك 16 سنة أو أكثر؟', ok: 'نعم، أكمل القراءة' });
      if (yes) sessionStorage.setItem(key, '1');
      return !!yes;
    }
    async function openApprovedWork(id) {
      const seq = ++openSeq, off = offList.find((x) => x.id === id);
      const meta = getPublishedWorks().find((x) => x.id === id) || off; if (!meta) return;
      if (!(await ageOk(meta)) || seq !== openSeq) return;
      let content = null;
      if (sb && navigator.onLine) { try { content = await fetchContent(id); } catch (e) {} }
      content = content || (off && off.content) || meta.content;
      if (seq !== openSeq) return;
      if (!content) return showToast('هذا العمل غير محمّل، اتصل بالإنترنت لقراءته');
      currentWork = { ...meta, content }; showWork(currentWork);
    }
    async function checkPass(work, code) {
      if (!work || !code || code === 'athar2026') return false;
      if (!sb) return !!work.passcode && passOk(code, work.passcode);
      const { data } = await sb.rpc('check_work_passcode', { wid: work.id, code, hashed: await sha(code) });
      return data === true;
    }
    function renderContinue() {
      const box = document.getElementById('home-continue'), pr = jget(PROG_KEY, {});
      const list = getPublishedWorks().filter((w) => pr[w.id]).sort((a, b) => (pr[b.id].t || 0) - (pr[a.id].t || 0)).slice(0, 12);
      const item = (w) => {
        const total = w.chapters || parseChapters(w.content).length || 1, at = Math.min(pr[w.id].ch + 1, total);
        return `<div class="hitem" onclick="openApprovedWork(${jsArg(w.id)})" title="${escapeHtml(w.title)}">
          <div class="hcover${w.cover ? '' : ' empty'}"${w.cover ? ` style="background-image:url('${w.cover}')"` : ''}>${w.cover ? '' : `<span>${escapeHtml(w.title)}</span>`}</div>
          <div class="hname">${escapeHtml(w.title)}</div><div class="hviews">الفصل ${at} من ${total}</div></div>`;
      };
      box.innerHTML = list.length ? '<h2 class="home-h">تابع القراءة</h2><div class="hrow">' + list.map(item).join('') + '</div>' : '';
    }
    async function toggleBlock(id) {
      const on = myBlocks.has(id);
      const { error } = on ? await sb.from('blocks').delete().eq('blocker_id', user.id).eq('blocked_id', id) : await sb.from('blocks').insert({ blocker_id: user.id, blocked_id: id });
      if (error) return showToast(error.message);
      if (on) myBlocks.delete(id); else myBlocks.add(id);
      showToast(on ? 'أُلغي الحظر' : 'لن يستطيع مراسلتك'); renderProfile();
    }

    /* ===== المحادثات ===== */
    var curChat = null, chatName = '', chatAv = {}, openReport = '';
    const safeId = (v) => String(v || '').replace(/[^\w-]/g, '');
    async function pullMessages() {
      if (!sb || !user) return;
      const { data } = await sb.from('messages').select('*').order('created_at', { ascending: false });
      if (data) jset(MSG_KEY, data.map((x) => ({ id: x.id, from: x.from_name, to: x.to_name, fromId: x.from_id, toId: x.to_id, text: x.text, at: x.created_at, read: !!x.read_at, edited: !!x.edited_at })));
      msgBadge();
    }
    function msgBadge() {
      const btn = document.querySelector('.nav-tabs [data-tab="messages"]');
      let b = btn.querySelector('.nav-badge');
      if (!b) { b = document.createElement('span'); b.className = 'nav-badge zero'; btn.appendChild(b); }
      const n = user ? jget(MSG_KEY, []).filter((m) => m.toId === user.id && !m.read).length : 0;
      b.textContent = n > 99 ? '99+' : n; b.classList.toggle('zero', !n);
    }
    function openChat(id, name) { curChat = id; if (name) chatName = name; switchTab('messages'); renderChats(); }
    function closeChat() { curChat = null; renderChats(); }
    async function renderChats() {
      const box = document.getElementById('msg-list'), card = document.querySelector('#tab-messages > .card');
      card.style.display = curChat ? 'none' : '';
      if (!user) { box.innerHTML = '<div class="card"><p>سجّلي الدخول لرؤية رسائلك.</p></div>'; return; }
      document.getElementById('me-line').textContent = '';
      const all = jget(MSG_KEY, []), other = (m) => m.fromId === user.id ? m.toId : m.fromId;
      const miss = [...new Set([...all.map(other), curChat].filter((k) => k && !(k in chatAv)))];
      if (miss.length) { const q = await sb.from('profiles').select('id,avatar').in('id', miss); miss.forEach((k) => chatAv[k] = ''); (q.data || []).forEach((x) => chatAv[x.id] = x.avatar || ''); }
      if (!curChat) {
        box.dataset.chat = '';
        const chats = new Map();
        all.forEach((m) => { const k = other(m), c = chats.get(k) || { last: m, n: 0 }; if (m.toId === user.id && !m.read) c.n++; chats.set(k, c); });
        box.innerHTML = '<div class="wa-list">' + ([...chats].map(([k, c]) => `<div class="sw-row" style="cursor:pointer;justify-content:flex-start;align-items:center" data-n="${escapeHtml(c.last.fromId === user.id ? c.last.to : c.last.from)}" onclick="openChat('${k}', this.dataset.n)">${ringed(k, avatarHtml(chatAv[k], c.last.fromId === user.id ? c.last.to : c.last.from, 40))}<div><strong>${escapeHtml(c.last.fromId === user.id ? c.last.to : c.last.from)}</strong><div class="st-meta">${escapeHtml(c.last.text.slice(0, 60))}</div></div>${c.n ? `<span class="badge">${c.n} جديدة</span>` : ''}</div>`).join('') || '<div class="card"><p>لا توجد رسائل.</p></div>') + '</div>';
        return;
      }
      if (box.dataset.chat !== curChat) {
        box.dataset.chat = curChat; box.dataset.count = '';
        box.innerHTML = `<div class="wa-chat"><div class="wa-head"><button type="button" onclick="closeChat()" aria-label="رجوع">→</button>${ringed(curChat, avatarHtml(chatAv[curChat], chatName, 40))}<strong style="cursor:pointer" onclick="openProfile('${safeId(curChat)}')">${escapeHtml(chatName)}</strong></div><div id="chat-body"></div><div class="wa-bar"><input type="text" id="chat-text" placeholder="اكتب رسالة" autocomplete="off" onkeydown="if(event.key==='Enter'&&!event.isComposing)sendChat()" /><button type="button" class="wa-send" onclick="sendChat()" aria-label="إرسال"><svg viewBox="0 0 24 24"><path d="M3 20l18-8L3 4v6l12 2-12 2z"/></svg></button></div></div>`;
      }
      const list = all.filter((m) => other(m) === curChat).reverse(), body = document.getElementById('chat-body');
      body.innerHTML = list.map((m) => { const me = m.fromId === user.id; return `<div data-m="${safeId(m.id)}" class="wa-msg${me ? ' me' : ''}"><div style="white-space:pre-wrap;overflow-wrap:anywhere">${escapeHtml(m.text)}</div><div style="font-size:.65rem;opacity:.6;line-height:1.2;text-align:left">${m.edited ? 'معدّلة • ' : ''}${new Date(m.at).toLocaleTimeString('ar-EG', { hour: 'numeric', minute: '2-digit' })}</div>${me ? `<a href="#" class="st-meta msg-report" style="display:${openReport === m.id ? 'block' : 'none'}" onclick="event.preventDefault();event.stopPropagation();editMsg('${safeId(m.id)}')">تعديل</a>` : `<a href="#" class="st-meta msg-report" style="display:${openReport === m.id ? 'block' : 'none'}" onclick="event.preventDefault();event.stopPropagation();reportIt('message','${safeId(m.id)}')">إبلاغ</a>`}</div>`; }).join('');
      body.onclick = (e) => {
        const a = e.target.closest('[data-m]'); if (!a) return;
        const link = a.querySelector('.msg-report'); if (!link) return;
        openReport = openReport === a.dataset.m ? '' : a.dataset.m; link.style.display = openReport ? 'block' : 'none';
      };
      if (box.dataset.count !== String(list.length)) { box.dataset.count = list.length; body.scrollTop = body.scrollHeight; }
      if (document.getElementById('tab-messages').classList.contains('active') && list.some((m) => m.toId === user.id && !m.read)) {
        const { error } = await sb.rpc('mark_messages_read', { other: curChat });
        if (!error) { jset(MSG_KEY, jget(MSG_KEY, []).map((m) => m.fromId === curChat ? { ...m, read: true } : m)); msgBadge(); }
      }
    }
    async function editMsg(id) {
      const m = jget(MSG_KEY, []).find((x) => safeId(x.id) === id); if (!m || !sb || !user) return;
      const text = (await askBox({ title: 'تعديل الرسالة', value: m.text, ok: 'حفظ' }) || '').trim(); if (!text || text === m.text) return;
      const { data, error } = await sb.rpc('edit_message', { mid: String(m.id), new_text: text });
      if (error || !data) return showToast('تعذّر تعديل الرسالة');
      openReport = ''; await pullMessages(); renderChats();
    }
    async function sendChat() {
      const input = document.getElementById('chat-text'), text = input.value.trim(); if (!text || !profile) return;
      input.value = '';
      const { error } = await sb.from('messages').insert({ id: 'm' + Date.now(), from_id: user.id, to_id: curChat, from_name: profile.username, to_name: chatName, text });
      if (error) { input.value = text; return showToast(error.message); }
      notify('', `رسالة جديدة من ${profile.username}`, curChat, 'tab:messages');
      await pullMessages(); renderChats();
    }
    async function replyTicket(uid) {
      const { data } = await sb.from('profiles').select('username').eq('id', uid).maybeSingle();
      if (data) openChat(uid, data.username);
    }
    setInterval(async () => { if (user && curChat && !document.hidden && document.getElementById('tab-messages').classList.contains('active')) { await pullMessages(); renderChats(); } }, 6000);

    /* ===== التعليقات مع الردود ===== */
    var cmCache = {};
    async function cmPeople(rows) {
      const ids = [...new Set(rows.map((x) => x.user_id))], p = {};
      if (ids.length) { const q = await sb.from('profiles').select('id,username,avatar').in('id', ids); (q.data || []).forEach((x) => p[x.id] = x); }
      return p;
    }
    function cmHtml(rows, p) {
      const one = (x, root) => { const u = p[x.user_id] || {}, id = safeId(x.id); cmCache[id] = { ...x, root };
        return `<div style="border-bottom:1px solid #8884;padding:6px 0${x.parent_id ? ';margin-inline-start:28px' : ''}">${avatarHtml(u.avatar, u.username, 26)} <strong>${linkName(x.user_id, u.username || '؟')}</strong>${vb(x.user_id)} <span style="font-size:.75rem">${stAgo(x.created_at)}${x.edited_at ? ' • معدّلة' : ''}</span><p style="margin:2px 0">${escapeHtml(x.text)}</p>
          <button type="button" class="btn" id="cl-${id}" onclick="likeComment('${id}')">♡</button> <button type="button" class="btn" onclick="replyBox('${id}')">رد</button> ${user && user.id !== x.user_id ? `<button type="button" class="btn" onclick="reportIt('comment','${id}')">إبلاغ</button>` : ''} ${user && user.id === x.user_id ? `<button type="button" class="btn" onclick="editComment('${id}')">تعديل</button>` : ''} ${user && (user.id === x.user_id || ownerUnlocked) ? `<button type="button" class="btn btn-reject" onclick="removeComment('${id}')">حذف</button>` : ''}<div id="rp-${id}"></div></div>`; };
      setTimeout(() => paintLikes(rows.map((x) => safeId(x.id))), 0);
      return rows.filter((x) => !x.parent_id).map((r) => one(r, r.id) + rows.filter((x) => x.parent_id === r.id).map((x) => one(x, r.id)).join('')).join('');
    }
    async function loadComments() {
      const box = document.getElementById('comments-list');
      if (!sb || !currentWorkId) { box.innerHTML = ''; return; }
      const wid = currentWorkId, ch = readerIdx;
      const { data } = await sb.from('comments').select('*').eq('work_id', wid).eq('chapter', ch).is('para', null).order('created_at');
      const p = await cmPeople(data || []);
      if (wid !== currentWorkId || ch !== readerIdx) return;
      box.innerHTML = cmHtml(data || [], p) || '<p>لا تعليقات بعد، كوني أول من يعلّق.</p>';
    }
    function renderParaPanel(i) {
      const pc = document.getElementById('pc' + i); if (!pc) return;
      const p = {}; Object.keys(paraNames).forEach((k) => p[k] = { username: paraNames[k], avatar: paraAv[k] });
      pc.innerHTML = (cmHtml(paraData[i] || [], p) || '<p>لا تعليقات على هذه الفقرة بعد.</p>') + `<textarea id="pc-text-${i}" maxlength="500" placeholder="علّقي على هذه الفقرة..."></textarea><button class="btn btn-gold" type="button" onclick="postParaComment(${i})">إرسال</button>`;
    }
    function replyBox(id) {
      if (!user) { showToast('سجّلي الدخول للرد'); return switchTab('auth'); }
      const b = document.getElementById('rp-' + id);
      b.innerHTML = b.innerHTML ? '' : `<input type="text" id="rt-${id}" maxlength="500" placeholder="اكتبي ردك" /><button type="button" class="btn btn-gold" onclick="sendReply('${id}')">إرسال الرد</button>`;
    }
    async function sendReply(id) {
      const c = cmCache[id], t = document.getElementById('rt-' + id).value.trim(); if (!c || !t) return;
      const { error } = await sb.from('comments').insert({ id: 'c' + Date.now(), work_id: c.work_id, chapter: c.chapter, para: c.para, parent_id: c.root, user_id: user.id, text: t });
      if (error) return showToast(error.message);
      if (c.user_id !== user.id) notify('', `${profile.username} ردّ على تعليقك`, c.user_id, 'work:' + c.work_id);
      loadComments(); loadParaComments();
    }
    async function editComment(id) {
      const c = cmCache[id]; if (!c || !sb || !user) return;
      const text = (await askBox({ title: 'تعديل التعليق', value: c.text, ok: 'حفظ', max: 500 }) || '').trim(); if (!text || text === c.text) return;
      const { data, error } = await sb.rpc('edit_comment', { cid: String(c.id), new_text: text });
      if (error || !data) return showToast('تعذّر تعديل التعليق');
      loadComments(); loadParaComments();
    }
    async function removeComment(id) { await sb.from('comments').delete().eq('id', id); loadComments(); loadParaComments(); }

    /* ===== دائرة الحالة والرد عليها ===== */
    var ringMap = {};
    async function loadRings() {
      if (!user) return;
      const [r, v] = await Promise.all([
        sb.from('statuses').select('id,user_id').gt('created_at', new Date(Date.now() - 864e5).toISOString()).order('created_at'),
        sb.from('status_views').select('status_id').eq('viewer_id', user.id)]);
      const seen = new Set((v.data || []).map((x) => x.status_id));
      ringMap = {}; ringSegs = {};
      (r.data || []).forEach((x) => { (ringSegs[x.user_id] = ringSegs[x.user_id] || []).push(x.user_id === user.id || !seen.has(x.id)); ringMap[x.user_id] = ringMap[x.user_id] || x.user_id === user.id || !seen.has(x.id); });
    }
    // دائرة مقسمة على عدد الحالات: أخضر للجديدة ورمادي للمشاهدة
    function ringAttrs(flags) {
      const n = flags.length;
      if (n < 2) return `class="st-ring ${flags[0] ? '' : 'seen'}"`;
      const size = 360 / n, gap = Math.min(10, size / 4);
      const parts = flags.map((f, k) => `transparent ${k * size}deg ${k * size + gap}deg, ${f ? '#25d366' : '#8886'} ${k * size + gap}deg ${(k + 1) * size}deg`);
      return `class="st-ring seg" style="--seg:conic-gradient(${parts.join(',')})"`;
    }
    function ringed(id, html) {
      return id in ringMap ? `<span ${ringAttrs(ringSegs[id] || [ringMap[id]])} title="عرض الحالة" onclick="event.stopPropagation();openStatusOf('${safeId(id)}')">${html}</span>` : html;
    }
    async function openStatusOf(uid) {
      const [r, v] = await Promise.all([
        sb.from('statuses').select('*').eq('user_id', uid).gt('created_at', new Date(Date.now() - 864e5).toISOString()).order('created_at'),
        sb.from('status_views').select('status_id').eq('viewer_id', user.id)]);
      if (!(r.data || []).length) return showToast('انتهت هذه الحالة');
      stSeen = new Set((v.data || []).map((x) => x.status_id)); stGroups[uid] = r.data; viewStatus(uid);
    }
    async function replyStatus() {
      const st = stList[stIdx], input = document.getElementById('st-reply'), t = input.value.trim();
      if (!st || !t || !profile) return;
      const p = await sb.from('profiles').select('username').eq('id', st.user_id).maybeSingle(); if (!p.data) return;
      const quote = (st.image ? '📷 ' : '') + (st.text === '📷' ? 'صورة' : st.text.slice(0, 80));
      const { error } = await sb.from('messages').insert({ id: 'm' + Date.now(), from_id: user.id, to_id: st.user_id, from_name: profile.username, to_name: p.data.username, text: `↩️ رد على حالة: «${quote}»\n${t}` });
      if (error) return showToast(error.message);
      input.value = ''; showToast('أُرسل الرد إلى المحادثة');
      notify('', `${profile.username} ردّ على حالتك`, st.user_id, 'tab:messages'); pullMessages();
    }

    /* ===== الإعجاب بالتعليقات والحالات ===== */
    var cl = {};
    function drawLike(id) {
      const b = document.getElementById('cl-' + id), v = cl[id]; if (!b) return;
      b.textContent = `${v && v.mine ? '♥' : '♡'}${v && v.n ? ' ' + v.n : ''}`;
    }
    async function paintLikes(ids) {
      if (!ids.length) return;
      const { data, error } = await sb.from('comment_likes').select('comment_id,user_id').in('comment_id', ids); if (error) return;
      ids.forEach((id) => { const l = data.filter((x) => x.comment_id === id); cl[id] = { n: l.length, mine: !!user && l.some((x) => x.user_id === user.id) }; drawLike(id); });
    }
    async function likeComment(id) {
      if (!user) { showToast('سجّلي الدخول للإعجاب'); return switchTab('auth'); }
      const v = cl[id] || { n: 0, mine: false }, c = cmCache[id];
      const { error } = v.mine ? await sb.from('comment_likes').delete().eq('comment_id', id).eq('user_id', user.id) : await sb.from('comment_likes').insert({ comment_id: id, user_id: user.id });
      if (error) return showToast(error.message);
      cl[id] = { n: v.n + (v.mine ? -1 : 1), mine: !v.mine }; drawLike(id);
      if (!v.mine && c && c.user_id !== user.id) notify('', `${profile.username} أعجبه تعليقك`, c.user_id, 'work:' + c.work_id);
    }
    async function paintStatusLike(id, mine) {
      const { data, error } = await sb.from('status_likes').select('user_id').eq('status_id', id); if (error) return;
      let names = [];
      if (mine && data.length) { const q = await sb.from('profiles').select('username').in('id', data.map((x) => x.user_id)); names = (q.data || []).map((x) => x.username); }
      const box = document.getElementById('st-like'), cur = stList[stIdx]; if (!box || !cur || cur.id !== id) return;
      if (mine) box.textContent = names.length ? `♥ ${names.length}: ${names.join('، ')}` : '♡ لا إعجابات بعد';
      else { const on = data.some((x) => x.user_id === user.id); box.innerHTML = `<button type="button" class="st-ic ${on ? 'liked' : ''}" onclick="likeStatus(${on})" aria-label="إعجاب">${on ? '♥' : '♡'}</button>`; }
    }
    async function likeStatus(on) {
      const st = stList[stIdx]; if (!st) return;
      const { error } = on ? await sb.from('status_likes').delete().eq('status_id', st.id).eq('user_id', user.id) : await sb.from('status_likes').insert({ status_id: st.id, user_id: user.id });
      if (error) return showToast(error.message);
      if (!on) notify('', `${profile.username} أعجبته حالتك`, st.user_id, 'tab:status');
      paintStatusLike(st.id, false);
    }

    /* ===== حالة العمل ===== */
    function isNovel(w) { return ['رواية', 'قصة قصيرة'].includes(w.workType || w.work_type || 'رواية'); }
    function stBadge(w) { return isNovel(w) ? `<span class="badge">${w.completed ? '✓ مكتملة' : '✎ مستمرة'}</span>` : ''; }
    async function setCompleted(id, done) {
      const { error } = await sb.rpc('set_work_completed', { wid: id, done });
      if (error) return showToast(error.message);
      showToast(done ? 'أصبحت القصة مكتملة' : 'أصبحت القصة مستمرة'); await cloudPull(); renderMyWorks();
    }

    function syncStatusField() {
      document.getElementById('status-wrap').style.display = isNovel({ workType: document.getElementById('type-input').value }) ? '' : 'none';
    }
    document.getElementById('type-input').addEventListener('change', syncStatusField);
    document.getElementById('writer-form').addEventListener('reset', () => setTimeout(syncStatusField, 0));

    /* ===== نسيت كلمة المرور ===== */
    async function forgotPassword() {
      if (!sb) return showToast('الموقع غير مربوط بقاعدة البيانات');
      const input = document.getElementById('auth-email'), email = input.value.trim();
      if (!email || !input.checkValidity()) { input.focus(); return showToast('اكتب بريدك في خانة البريد ثم اضغط مرة أخرى'); }
      const { error } = await sb.auth.resetPasswordForEmail(email, { redirectTo: location.origin + location.pathname });
      showToast(error ? 'تعذّر الإرسال، حاول بعد قليل' : 'إن كان البريد مسجّلًا فسيصلك رابط الاستعادة');
    }
    document.getElementById('reset-form').addEventListener('submit', async (e) => {
      e.preventDefault();
      const p = document.getElementById('reset-pass').value;
      if (p !== document.getElementById('reset-pass2').value) return showToast('كلمتا المرور غير متطابقتين');
      const { error } = await sb.auth.updateUser({ password: p });
      if (error) return showToast(error.message);
      e.target.reset(); document.getElementById('reset-modal').style.display = 'none'; showToast('تم تغيير كلمة المرور');
    });
    if (/error_code=otp_expired/.test(AUTH_HASH)) setTimeout(() => showToast('انتهت صلاحية رابط الاستعادة، اطلب رابطًا جديدًا'), 300);

    /* ===== زر الرجوع في الهاتف ===== */
    let navCur = null, navRestoring = false;
    const baseSwitchTab = switchTab;
    switchTab = function (tab) {
      baseSwitchTab(tab);
      if (navRestoring) return;
      const st = { tab, viewing: tab === 'profile' ? viewing : null, work: tab === 'reader' ? currentWorkId : tab === 'story' ? storyId : null, prof: profTab };
      if (navCur && navCur.tab === st.tab && navCur.viewing === st.viewing && navCur.work === st.work) return;
      navCur = st; history.pushState(st, '');
    };
    /* ===== حذف الحساب ===== */
    function openDeleteAccount() {
      if (!sb || !user) return;
      document.getElementById('delacc-pass').value = '';
      document.getElementById('delacc-modal').style.display = 'flex';
    }
    async function confirmDeleteAccount() {
      const pass = document.getElementById('delacc-pass').value, btn = document.getElementById('delacc-ok');
      if (!pass) return;
      btn.disabled = true;
      const { error } = await sb.rpc('delete_my_account', { pass });
      if (error) {
        btn.disabled = false;
        return showToast(/wrong_password/.test(error.message) ? 'كلمة المرور غير صحيحة' : 'تعذّر حذف الحساب: ' + error.message);
      }
      await sb.auth.signOut({ scope: 'local' });
      [LIB_KEY, MSG_KEY, NOTE_KEY, ME_KEY, PROG_KEY, DR_KEY, PENDING_KEY, PUBLISHED_KEY].forEach((k) => localStorage.removeItem(k));
      document.getElementById('delacc-modal').style.display = 'none';
      showToast('تم حذف حسابك');
      setTimeout(() => location.reload(), 1500);
    }

    document.addEventListener('click', (e) => {
      if (!e.target.closest('#chapter-list, #ch-menu')) toggleChList(false);
    });
    function closeTopLayer() {
      if (document.getElementById('chapter-list').style.display === 'block' && document.getElementById('tab-reader').classList.contains('active')) { toggleChList(false); return true; }
      const full = document.querySelector('.ed-wrap.ed-fs');
      if (full) { full.querySelector('.ed-full').click(); return true; }
      for (const id of ['delacc-modal', 'consent-modal', 'reset-modal', 'ed-preview', 'legal-modal', 'st-view', 'st-compose', 'chapter-modal', 'contact-modal', 'settings-modal']) {
        const el = document.getElementById(id);
        if (el && getComputedStyle(el).display !== 'none') {
          el.style.display = 'none';
          if (id === 'chapter-modal') acDraftId = null;
          if (id === 'st-view') loadStatuses();
          return true;
        }
      }
      if (curChat && document.getElementById('tab-messages').classList.contains('active')) { closeChat(); return true; }
      if (formOpen && document.getElementById('tab-writer').classList.contains('active')) {
        if (confirm('الخروج من صفحة القصة؟ ما لم تحفظه سيضيع.')) closeStoryForm();
        return true;
      }
      return false;
    }
    window.addEventListener('popstate', (e) => {
      const app = document.getElementById('main-app');
      if (app.style.display === 'none') return;
      if (closeTopLayer()) { history.pushState(navCur, ''); return; }
      const st = e.state;
      if (!st) { navCur = null; app.style.display = 'none'; document.getElementById('splash-screen').style.display = 'flex'; return; }
      navRestoring = true; navCur = st;
      if (st.tab === 'reader' && st.work) openApprovedWork(st.work);
      else if (st.tab === 'story' && st.work) openStory(st.work);
      else {
        if (st.tab === 'profile') { viewing = st.viewing; searchMode = !st.viewing; profTab = st.prof || 'about'; }
        switchTab(st.tab);
      }
      navRestoring = false;
    });

    /* ===== البقاء في نفس الصفحة بعد التحديث ===== */
    document.getElementById('go-splash').addEventListener('click', () => { navCur = null; history.replaceState(null, ''); });
    const saved = !pendingW && !pendingU && history.state && history.state.tab ? history.state : null;
    function restorePage(st) {
      navRestoring = true; navCur = st;
      if (st.tab === 'profile') { viewing = st.viewing; searchMode = !st.viewing; profTab = st.prof || 'about'; }
      if (st.tab === 'reader' && st.work) { switchTab('reader'); openApprovedWork(st.work); }
      else if (st.tab === 'story' && st.work) openStory(st.work);
      else switchTab(st.tab);
      navRestoring = false;
    }
    if (saved) {
      document.getElementById('splash-screen').style.display = 'none';
      document.getElementById('main-app').style.display = 'block';
      renderLibrary(); updatePendingBadge(); restorePage(saved);
    }

    if (pendingU && sb) {
      document.getElementById('splash-screen').style.display = 'none';
      document.getElementById('main-app').style.display = 'block';
      renderLibrary(); openProfile(pendingU);
    }

    if (sb) { (saved ? loadUser().then(() => { if (navCur === saved && saved.tab !== 'reader' && saved.tab !== 'story') restorePage(saved); }) : loadUser().then(() => { if (pendingU && viewing === pendingU) renderProfile(); })); setInterval(() => { if (!document.hidden) cloudPull(); }, 30000); }

    setDisplayMode(localStorage.getItem(DISPLAY_MODE_KEY));

    const pendingN = new URLSearchParams(location.search).get('n');
    if (pendingN) { history.replaceState(history.state, '', location.pathname); openFromPush(pendingN); }

    if ('serviceWorker' in navigator) {
      window.addEventListener('load', () => {
        navigator.serviceWorker.register('./service-worker.js').catch(() => {});
      });
    }
  </script>
</body>
</html>
