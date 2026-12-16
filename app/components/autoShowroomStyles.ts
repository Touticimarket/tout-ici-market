export const autoShowroomStyles = `
body:has(.auto-showroom-page[data-auto-showroom]) > .tim-header,
body:has(.auto-showroom-page[data-auto-showroom]) > .tim-navbar {
  display: none !important;
}

.auto-showroom-page { max-width: 1280px; margin: auto; padding: 8px 12px 32px; color: #082653; font: 16px/1.5 Arial, sans-serif; }
.auto-showroom-page *, .auto-showroom-page { box-sizing: border-box; }
.auto-showroom-page a:focus-visible { outline: 3px solid #2367c6; outline-offset: 3px; }
.auto-showroom-nav, .auto-showroom-network-heading { display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 12px; }
.auto-showroom-nav { padding: 6px 0 15px; }
.auto-showroom-nav a, .auto-showroom-network a, .auto-showroom-related { color: #154d9f; font-weight: 750; }
.auto-showroom-page .showroom-hero { display: grid; align-items: end; isolation: isolate; overflow: hidden; position: relative; min-height: clamp(320px, 42vw, 460px); border-radius: 20px; color: white; background: #283542; }
.auto-showroom-page .showroom-hero > img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: center; z-index: -2; }
.auto-showroom-page .showroom-hero::after { content: ""; position: absolute; inset: 0; z-index: -1; background: linear-gradient(0deg, #0b182aee, #0b182a44 50%, transparent 76%); }
.auto-showroom-page .showroom-hero-copy { padding: clamp(22px, 4vw, 54px); max-width: 880px; }
.auto-showroom-page h1 { margin: 0; font-size: clamp(2.2rem, 5vw, 4.25rem); line-height: 1.05; letter-spacing: -.045em; }
.auto-showroom-page .showroom-hero p { margin: 10px 0 16px; }
.auto-showroom-primary { display: inline-flex; align-items: center; min-height: 44px; padding: 9px 16px; border-radius: 9px; background: #ffcf06; color: #082653; font-weight: 800; text-decoration: none; }
.auto-showroom-contact { display: flex; align-items: center; justify-content: space-between; gap: 18px; flex-wrap: wrap; margin-top: 16px; padding: 18px 22px; background: #fff; border: 1px solid #d5e0ec; border-radius: 14px; }
.auto-showroom-contact h2 { font-size: 1.2rem; margin: 0 0 3px; }
.auto-showroom-contact p { margin: 0; }
.auto-showroom-hours, .auto-showroom-sample { color: #445e7c; font-size: .9rem; }
.auto-showroom-actions { display: flex; gap: 8px; flex-wrap: wrap; }
.auto-showroom-actions a { display: inline-flex; align-items: center; min-height: 44px; border: 1px solid #c5d6ec; border-radius: 8px; padding: 7px 12px; color: #154d9f; text-decoration: none; font-weight: 750; }
.auto-showroom-actions a:hover { background: #eef5ff; }
.auto-showroom-sample { margin: 14px 0; }
.auto-showroom-related { display: inline-block; padding: 8px 0; }
.auto-showroom-network { margin-top: 32px; padding: 20px; border-radius: 14px; border: 1px solid #d5e0ec; }
.auto-showroom-network h2 { margin: 0; }
.auto-showroom-network ul { display: grid; grid-template-columns: repeat(auto-fit,minmax(min(100%, 220px),1fr)); gap: 12px; list-style: none; padding: 0; margin: 15px 0 0; }
.auto-showroom-network li { display: grid; align-content: start; gap: 3px; padding: 12px; background: #f3f7fc; border-radius: 8px; }
@media (max-width: 560px) {
  .auto-showroom-page { padding-inline: 5px; }
  .auto-showroom-page .showroom-hero { min-height: 340px; border-radius: 14px; }
  .auto-showroom-page .showroom-hero > img { object-position: 55% center; }
  .auto-showroom-contact, .auto-showroom-network { padding: 14px; }
}

.auto-showroom-directory { display: grid; grid-template-columns: repeat(auto-fit,minmax(min(100%, 290px),1fr)); gap: 16px; margin-top: 20px; }
.auto-showroom-directory-card { overflow: hidden; color: #082653; text-decoration: none; border: 1px solid #d5e0ec; border-radius: 14px; background: #fff; }
.auto-showroom-directory-card:hover { border-color: #154d9f; box-shadow: 0 4px 18px #08265314; }
.auto-showroom-directory-card img { display: block; width: 100%; height: auto; aspect-ratio: 2; object-fit: cover; }
.auto-showroom-directory-card div { padding: 14px 16px; }
.auto-showroom-directory-card h2 { margin: 0; font-size: 1.25rem; line-height: 1.25; }
.auto-showroom-directory-card p { margin: 5px 0 0; color: #154d9f; font-size: .95rem; }
.auto-showroom-directory-card span { float: right; }

/* Coordonnées et actions principales, lisibles sur PC et mobile. */
.auto-showroom-page .showroom-hero p { font-size: clamp(18px,2.1vw,23px); font-weight: 750; }
.auto-showroom-primary { min-height: 56px; padding: 14px 24px; font-size: 19px; font-weight: 850; }
.auto-showroom-contact { display: grid; grid-template-columns: minmax(0,1fr); gap: 20px; padding: 24px 28px; border-top: 4px solid #ffcf06; box-shadow: 0 4px 16px #0826530c; }
.auto-showroom-contact h2 { font-size: clamp(25px,3vw,34px); font-weight: 850; line-height: 1.2; margin-bottom: 10px; }
.auto-showroom-contact p { font-size: 19px; font-weight: 700; line-height: 1.55; }
.auto-showroom-contact .auto-showroom-hours { font-size: 17px; font-weight: 650; margin-top: 7px; }
.auto-showroom-actions { display: grid; grid-template-columns: repeat(auto-fit,minmax(min(100%,230px),1fr)); gap: 12px; }
.auto-showroom-actions a { justify-content: center; gap: 10px; min-height: 60px; padding: 13px 16px; font-size: 19px; font-weight: 850; text-align:center; border-radius: 12px; background: #09285a; color: white; border: 2px solid #09285a; }
.auto-showroom-actions a[href="#vehicules"] { background: #ffcf06; border-color: #ffcf06; color: #09285a; }
.auto-showroom-actions a:hover { background:#174c89; color:white; }
.auto-showroom-actions a[href="#vehicules"]:hover { background:#ffe16b;color:#09285a; }
.auto-showroom-related { font-size: 19px; font-weight: 800; padding: 14px 0; }
.auto-showroom-network h2 { font-size: 27px; font-weight: 850; }
.auto-showroom-network li strong { font-size: 19px; font-weight: 800; }
.auto-showroom-network li span,.auto-showroom-network li a { font-size: 17px; }
@media(max-width:560px){.auto-showroom-contact{padding:18px 14px}.auto-showroom-contact p{font-size:17px}.auto-showroom-actions{grid-template-columns:1fr}.auto-showroom-actions a{font-size:18px;min-height:56px}.auto-showroom-primary{font-size:18px}}
`;
