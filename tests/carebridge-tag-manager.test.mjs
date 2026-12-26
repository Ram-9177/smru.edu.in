import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { hasTagManager, stripTagManager } from "../scripts/sync-carebridge-homepage.mjs";

const PAGE = new URL("../public/partners/carebridge/index.html", import.meta.url);

const PARTNER_MARKUP = `<script>
  window.CAREBRIDGE_ANALYTICS = {
    gaId: 'G-TEST000000',
    gtmId: 'GTM-TEST000'
  };
</script>
<body>
<!-- Google Tag Manager (noscript) -->
<noscript><iframe src="https://www.googletagmanager.com/ns.html?id=GTM-TEST000"></iframe></noscript>
<!-- End Google Tag Manager (noscript) -->
<p>Copy</p>
<script>
    const { gaId, gtmId } = window.CAREBRIDGE_ANALYTICS || {};
    if (!gaId || !gtmId) return;
      window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });

      const gtmScript = document.createElement('script');
      gtmScript.src = 'https://www.googletagmanager.com/gtm.js?id=' + gtmId;
      document.head.appendChild(gtmScript);

      const gaScript = document.createElement('script');
</script>`;

test("the served Carebridge page has no Tag Manager and keeps its Analytics loader", () => {
  const html = readFileSync(PAGE, "utf8");
  assert.equal(hasTagManager(html), false);
  assert.match(html, /gaId: 'G-[A-Z0-9]+'/);
  assert.match(html, /if \(!gaId\) return;/);
  assert.match(html, /gtag\/js\?id=' \+ gaId/);
});

test("a re-sync removes Tag Manager from the partner's markup and keeps the rest", () => {
  assert.equal(hasTagManager(PARTNER_MARKUP), true);
  const out = stripTagManager(PARTNER_MARKUP);
  assert.equal(hasTagManager(out), false);
  assert.match(out, /gaId: 'G-TEST000000'\n/);
  assert.match(out, /<p>Copy<\/p>/);
  assert.match(out, /const gaScript/);
});
