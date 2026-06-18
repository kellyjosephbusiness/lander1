// Downloads all Ethos.com assets (fonts, images, video) to public/.
// Run: node scripts/download-assets.mjs
import { writeFile, mkdir } from "node:fs/promises";
import { dirname, join } from "node:path";

const ROOT = decodeURIComponent(new URL("..", import.meta.url).pathname);
const E = "https://www.ethos.com";

const ASSETS = [
  // ---- Fonts ----
  [`${E}/_next/static/media/Hauss_Regular-s.p.382fc4a5.woff2`, "public/fonts/Hauss-Regular.woff2"],
  [`${E}/_next/static/media/Hauss_Medium-s.p.7abc4c5d.woff2`, "public/fonts/Hauss-Medium.woff2"],
  [`${E}/_next/static/media/Hauss_Bold-s.p.e5c32537.woff2`, "public/fonts/Hauss-Bold.woff2"],
  [`${E}/_next/static/media/Portada_Regular-s.p.087300fc.woff2`, "public/fonts/Portada-Regular.woff2"],
  [`${E}/_next/static/media/Portada_Semibold-s.p.1bbf5755.woff2`, "public/fonts/Portada-Semibold.woff2"],
  [`${E}/_next/static/media/Portada_Bold-s.p.38d95b02.woff2`, "public/fonts/Portada-Bold.woff2"],
  [`${E}/_next/static/media/Portada_Extrabold-s.p.b33f4645.woff2`, "public/fonts/Portada-Extrabold.woff2"],
  [`${E}/_next/static/media/Portada_BoldItalic-s.p.47d54228.woff2`, "public/fonts/Portada-BoldItalic.woff2"],
  [`${E}/_next/static/media/Portada_ExtraboldItalic-s.p.681d355a.woff2`, "public/fonts/Portada-ExtraboldItalic.woff2"],
  [`${E}/_next/static/media/Portada_SemiboldItalic-s.p.5fe66b5d.woff2`, "public/fonts/Portada-SemiboldItalic.woff2"],

  // ---- Logos / nav ----
  [`${E}/_next/static/media/ethos-logo-white.734ab6be.svg`, "public/images/ethos-logo-white.svg"],

  // ---- Hero ----
  [`https://res.cloudinary.com/getethos/image/upload/c_fill,dpr_2.0,f_auto,fl_progressive:semi,h_780,q_auto:eco,w_1804/v1779168730/children_lying_on_grass.png`, "public/images/hero-children-grass.png"],
  [`${E}/_next/static/media/trust-pilot-5-star.fe4246b7.svg`, "public/images/trustpilot-5-star.svg"],

  // ---- Testimonials ----
  [`https://res.cloudinary.com/getethos/image/upload/v1769650127/00_CMS/green-star_bibcfc.svg`, "public/images/green-star.svg"],
  [`https://res.cloudinary.com/getethos/image/upload/v1760101794/trustpilot_ukcx8b.svg`, "public/images/trustpilot-logo.svg"],
  [`https://res.cloudinary.com/getethos/image/upload/v1768286469/google-4-6-stars_c3trqy_b26qq9.svg`, "public/images/google-4-6-stars.svg"],
  [`https://res.cloudinary.com/getethos/image/upload/c_scale,q_auto:good,w_900/v1769647712/00_CMS/boomer-og_htecpc.png`, "public/images/testimonial-boomer.png"],

  // ---- Value props icons ----
  [`https://res.cloudinary.com/getethos/image/upload/v1753700616/Policy_thunder_o0aygk.svg`, "public/images/icon-policy-thunder.svg"],
  [`https://res.cloudinary.com/getethos/image/upload/v1753700616/Hand_float_money_pw8pqq.svg`, "public/images/icon-hand-money.svg"],
  [`https://res.cloudinary.com/getethos/image/upload/v1753700616/Estate_Planning_lzpipi.svg`, "public/images/icon-estate-planning.svg"],
  [`https://res.cloudinary.com/getethos/image/upload/v1753700616/Hand_shake_c1gvb8.svg`, "public/images/icon-handshake.svg"],

  // ---- How it works (video) ----
  [`https://res.cloudinary.com/getethos/video/upload/v1753709301/2025-Term-Questions-WhiteBKGRD-v2_qetfh0.mp4`, "public/videos/how-it-works-questions.mp4"],

  // ---- Comparison table ----
  [`https://res.cloudinary.com/getethos/image/upload/c_fill,dpr_2.0,f_auto,fl_progressive:semi,h_21,q_auto:eco,w_110/v1753692908/Copy_of_2025-Ethos-Logo-White_cyz3lf.png`, "public/images/ethos-logo-white-sm.png"],
  [`${E}/_next/static/media/rebrabded-checkmark-icon.e84b6fef.svg`, "public/images/checkmark-green.svg"],
  [`${E}/_next/static/media/rebranded-gray-icon.9491616c.svg`, "public/images/ring-gray.svg"],

  // ---- Wills & Trusts / Final CTA ----
  [`https://res.cloudinary.com/getethos/image/upload/v1753332492/AdobeStock_410553412_web_1_ocrdrt.png`, "public/images/wills-phone.png"],
  [`https://res.cloudinary.com/getethos/image/upload/v1753450935/AdobeStock_608942579_web_cutout_1_ohvbox.png`, "public/images/family-cutout.png"],

  // ---- Footer socials ----
  [`${E}/_next/static/media/facebook-icon-white.41f9a770.svg`, "public/images/social-facebook.svg"],
  [`${E}/_next/static/media/x-logo-white.9dd29416.png`, "public/images/social-x.png"],
  [`${E}/_next/static/media/instagram-icon-white.1c5783d5.svg`, "public/images/social-instagram.svg"],
  [`${E}/_next/static/media/linkedin-icon-white.83b4672b.svg`, "public/images/social-linkedin.svg"],

  // ---- Favicons ----
  [`${E}/favicon.ico`, "public/seo/favicon.ico"],
  [`${E}/favicon-16x16.png`, "public/seo/favicon-16x16.png"],
  [`${E}/favicon-32x32.png`, "public/seo/favicon-32x32.png"],
];

async function dl([url, dest]) {
  try {
    const res = await fetch(url, { headers: { "User-Agent": "Mozilla/5.0", Accept: "*/*" } });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const buf = Buffer.from(await res.arrayBuffer());
    const out = join(ROOT, dest);
    await mkdir(dirname(out), { recursive: true });
    await writeFile(out, buf);
    console.log(`OK  ${dest}  (${(buf.length / 1024).toFixed(1)} KB)`);
    return true;
  } catch (e) {
    console.error(`FAIL ${dest}  <- ${url}\n     ${e.message}`);
    return false;
  }
}

const BATCH = 4;
let ok = 0;
for (let i = 0; i < ASSETS.length; i += BATCH) {
  const results = await Promise.all(ASSETS.slice(i, i + BATCH).map(dl));
  ok += results.filter(Boolean).length;
}
console.log(`\nDone: ${ok}/${ASSETS.length} assets downloaded.`);
if (ok < ASSETS.length) process.exitCode = 1;
