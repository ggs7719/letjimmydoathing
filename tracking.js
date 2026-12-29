/* 吉米の萬事屋 追蹤碼：分頁瀏覽數 + 按鈕/連結點擊數
   - 未設定 GA4 時：只存 localStorage 並 console 輸出，不載入外部腳本。
   - 設定方式：在引入本檔前加 <script>window.GA_MEASUREMENT_ID='G-XXXXXXXXXX';</script>
     或直接把下方 GA_MEASUREMENT_ID 改成 Jimmy 提供的 GA4 評估 ID，即自動載入 gtag 彙總跨裝置數據。 */
(function () {
  'use strict';
  var GA_MEASUREMENT_ID = window.GA_MEASUREMENT_ID || 'G-TV9L1WCZLS';
  var KEY = 'letjimmydoathing:stats';

  function load() {
    try { return JSON.parse(localStorage.getItem(KEY)) || { pageviews: {}, clicks: {} }; }
    catch (e) { return { pageviews: {}, clicks: {} }; }
  }
  function save(s) { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) {} }

  // GA4（有設定才載入）
  if (GA_MEASUREMENT_ID) {
    var g = document.createElement('script');
    g.async = true;
    g.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(GA_MEASUREMENT_ID);
    document.head.appendChild(g);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', GA_MEASUREMENT_ID);
  }
  function gaEvent(name, params) {
    if (GA_MEASUREMENT_ID && window.gtag) window.gtag('event', name, params || {});
  }

  // Pageview
  var path = location.pathname;
  var stats = load();
  stats.pageviews[path] = (stats.pageviews[path] || 0) + 1;
  save(stats);
  console.log('[萬事屋追蹤] pageview', path, '累計', stats.pageviews[path]);
  gaEvent('page_view', { page_path: path, page_title: document.title });

  // Clicks：所有 a / button，標籤自動產生（data-track 優先，否則文字＋href）
  document.addEventListener('click', function (ev) {
    var el = ev.target.closest ? ev.target.closest('a,button') : null;
    if (!el) return;
    var label = el.getAttribute('data-track') ||
      ((el.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 40) || el.tagName) +
      (el.getAttribute('href') ? ' -> ' + el.getAttribute('href') : '');
    var s = load();
    var key = path + ' | ' + label;
    s.clicks[key] = (s.clicks[key] || 0) + 1;
    save(s);
    console.log('[萬事屋追蹤] click', key, '累計', s.clicks[key]);
    gaEvent('click', { page_path: path, link_text: label, link_url: el.getAttribute('href') || '' });
  }, true);

  // 供 Jimmy 在 console 查看：window.wanshiStats()
  window.wanshiStats = function () { return load(); };
})();
