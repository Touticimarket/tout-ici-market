import GlobalSearch from "./components/GlobalSearch";
import HomeDiscovery from "./components/HomeDiscovery";
export const dynamic="force-dynamic";
const naturalHomeAsset="/accueil-valide/accueil-reference-17dec.webp";
const naturalHomeTiles=[["Immobilier","/immobilier",18,491,311,163,311],["Véhicules","/automobile",338,491,305,163,305],["Emploi","/emploi",654,491,297,163,297],["Matériel pro","/materiel-pro",961,491,294,163,294],["Voyage & Séjour","/vacances-loisirs",1264,491,312,163,312],["Maison, Bricolage & Jardin","/maison-jardin",12,664,272,114,272],["High-Tech & Électro","/telephones",292,664,265,114,265],["Loisirs & Culture","/loisirs-culture",565,664,235,114,235],["Mode & Famille","/mode-famille",810,664,239,114,239],["Autres et bons plans","/autres",1322,664,255,114,255]] as const;

export default async function HomePage(){

  return <main className="tim-home">
    <style>{`
      body:has(.tim-home){background:#ffdb00!important}
      body:has(.tim-home) .tim-header{min-height:122px;box-sizing:border-box;padding:13px clamp(15px,2.7vw,46px);gap:clamp(12px,2vw,32px);background:linear-gradient(105deg,#031b54 0%,#00296c 50%,#061444 100%);border-bottom:1px solid #7c9fd2}
      body:has(.tim-home) .tim-logo{width:clamp(220px,23vw,355px)}
      body:has(.tim-home) .tim-logo img{max-height:110px}
      body:has(.tim-home) .tim-logo-caption{display:none}
      body:has(.tim-home) .tim-home-search{display:flex;align-items:center;flex:1;max-width:580px;min-width:160px;height:48px;border:2px solid #dce6ff;border-radius:15px;background:white;box-shadow:0 1px 3px #00143444;overflow:hidden}
      body:has(.tim-home) .tim-home-search .search-symbol{color:#051c45;font-size:24px;margin:0 12px 0 17px}
      body:has(.tim-home) .tim-home-search input{font-size:17px;font-weight:700;color:#09215e;min-width:0;flex:1;width:0;outline:none;border:0;background:transparent}
      body:has(.tim-home) .tim-home-search input::placeholder{color:#09215e;opacity:1}
      body:has(.tim-home) .tim-home-search button{background:#ffdb00;color:#071c40;font-weight:800;border:0;border-radius:11px;padding:12px 23px;margin-right:4px;cursor:pointer;font-size:15px}
      body:has(.tim-home) .tim-header-links{gap:17px}
      body:has(.tim-home) .tim-header-links a{font-size:14px}
      body:has(.tim-home) .tim-header-links .tim-post{border-radius:12px;padding:15px 17px}
      body:has(.tim-home) .tim-navbar{min-height:62px;align-items:stretch;gap:0;background:linear-gradient(180deg,#062a70,#041b4c);border-bottom:4px solid #ffdb00;padding:0 clamp(12px,2.4vw,42px)}
      body:has(.tim-home) .tim-navbar a{display:flex;align-items:center;justify-content:center;font-size:13px;padding:12px 10px}
      body:has(.tim-home) .tim-navbar a:first-child{font-size:0}
      body:has(.tim-home) .tim-navbar a:first-child::before{content:'⌂';font-size:32px;line-height:1}
      body:has(.tim-home) .tim-shell{grid-template-columns:minmax(220px,260px) minmax(0,1fr);max-width:1800px;gap:12px;padding:13px 6px 32px}
      body:has(.tim-home) .tim-sidebar{border-radius:16px;border:1px solid #d6e0ee;background:linear-gradient(180deg,#fff,#f5f8fe);padding:7px 9px;box-shadow:0 2px 5px #153b6a12}
      body:has(.tim-home) .tim-sidebar-title{background:transparent;font-size:17px;font-weight:900;padding:12px 5px 16px;margin:0;color:#0a1946}
      body:has(.tim-home) .tim-sidebar a,body:has(.tim-home) .tim-sidebar a:first-of-type{background:transparent;color:#111c35;border-radius:0;border-bottom:1px solid #dde4f0;padding:7px 3px;gap:9px;font-size:12px;min-height:46px}
      body:has(.tim-home) .tim-sidebar a:last-child{border-bottom:0}
      body:has(.tim-home) .tim-sidebar-icon{display:none}
      body:has(.tim-home) .tim-sidebar-image{display:block;width:49px;height:37px;object-fit:cover;object-position:top center;border-radius:8px;flex-shrink:0}
      body:has(.tim-home) .tim-sidebar-chevron{font-size:20px;color:#05183e}
      .tim-home{background:#fff;color:#051b55;font-family:Arial,Helvetica,sans-serif;min-width:0;padding:0 0 28px}
      .tim-home *{box-sizing:border-box}
      .tim-home .hero{border-radius:15px;overflow:hidden;background:#b4e5fb}
      .tim-home .hero img{display:block;width:100%;height:auto}
      .tim-home .heading{display:flex;justify-content:center;align-items:center;gap:14px;margin:11px 0 11px;color:#09155b;font-size:clamp(22px,2.2vw,29px);font-weight:900;line-height:1.15}
      .tim-home .heading::before,.tim-home .heading::after{content:'';display:block;background:#ffdb00;width:50px;height:5px;border-radius:5px}
      .tim-home .category-grid{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:10px;padding:0 8px;max-width:1280px;margin:0 auto}
      .tim-home .category-card{display:block;overflow:hidden;border:1px solid #d9e2ee;border-radius:14px;background:#fff;text-decoration:none;box-shadow:0 1px 2px #0b346b13;transition:transform .15s,box-shadow .15s}
      .tim-home .category-card:hover,.tim-home .category-card:focus-visible{transform:translateY(-2px);box-shadow:0 6px 17px #0b346b24;outline:2px solid #ffdb00}
      .tim-home .category-photo{display:block;position:relative;width:100%;aspect-ratio:261/119;overflow:hidden;background:#fff}
      .tim-home .category-photo img{display:block;width:100%;height:100%;max-width:100%;aspect-ratio:auto;object-fit:contain;object-position:center center}
      .tim-home .category-title{display:flex;align-items:center;justify-content:center;text-align:center;padding:6px 5px;min-height:35px;background:#fff;color:#09285c;font-size:clamp(12px,.95vw,16px);font-weight:850;line-height:1.2}
      .tim-home .category-card{height:100%;display:flex;flex-direction:column}
      .tim-home .popular{padding:0 8px}
      .tim-home .popular-head{display:flex;align-items:center;justify-content:space-between;gap:16px;margin:14px 0 10px}
      .tim-home .popular h2{font-size:clamp(19px,1.8vw,25px);color:#08185a;margin:0;font-weight:900}
      .tim-home .popular h2::after{content:'';display:inline-block;width:48px;height:5px;border-radius:4px;background:#ffdb00;margin:0 0 5px 11px}
      .tim-home .popular-head a{font-size:14px;color:#0030be;text-decoration:none;font-weight:800}
      .tim-home .popular-grid{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:15px}
      .tim-home .popular-item{min-width:0;border:1px solid #d6e0ee;border-radius:12px;overflow:hidden;background:white;box-shadow:0 1px 2px #15294c19}
      .tim-home .popular-photo{width:100%;height:98px;object-fit:cover;display:block;background:#edf3fb}
      .tim-home .popular-content{padding:7px 10px 10px;font-size:12px;display:flex;flex-direction:column;gap:4px}
      .tim-home .popular-content a{text-decoration:none;color:#101e48}
      .tim-home .popular-price{color:#003fc2;font-weight:900;font-size:17px}
      .tim-home .popular-title{font-weight:800}
      .tim-home .popular-favorite{position:absolute;top:5px;right:5px}
      .tim-home .popular-favorite button{font-size:0!important;border-radius:50%!important;padding:8px!important;box-shadow:0 1px 4px #021b4d55}
      .tim-home .popular-favorite button::before{content:"♡";font-size:22px}
      .tim-home .empty-popular{border:1px solid #e1e8f1;border-radius:12px;padding:22px 16px;color:#425477;background:#fafcff;font-size:14px}
      @media(max-width:1230px){.tim-home .popular-grid{grid-template-columns:repeat(3,minmax(0,1fr))}body:has(.tim-home) .tim-header{flex-wrap:wrap}body:has(.tim-home) .tim-header-links{margin-left:auto}.tim-home .category-grid{grid-template-columns:repeat(4,minmax(0,1fr));max-width:1040px}}
      @media(max-width:760px){.tim-home .popular-grid{grid-template-columns:repeat(2,minmax(0,1fr))}body:has(.tim-home) .tim-shell{display:flex;flex-direction:column;padding:8px}body:has(.tim-home) .tim-sidebar{position:static;max-width:100%;white-space:nowrap;overflow:auto}body:has(.tim-home) .tim-sidebar-title{display:none}body:has(.tim-home) .tim-sidebar-image{width:34px;height:28px}body:has(.tim-home) .tim-sidebar a{min-height:35px;border-bottom:0}body:has(.tim-home) .tim-home-search{order:3;flex-basis:100%;max-width:none}body:has(.tim-home) .tim-header{min-height:auto}body:has(.tim-home) .tim-header-links{margin-left:auto}body:has(.tim-home) .tim-navbar{min-height:52px;justify-content:flex-start}.tim-home .category-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;max-width:520px}.tim-home .popular-head{flex-wrap:wrap}}
      @media(max-width:390px){.tim-home .category-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.tim-home .category-title{font-size:12px;min-height:38px}}
      .tim-home .tim-static-home-hero{width:100%;border-radius:16px;overflow:hidden;margin:1px 0 15px;border:1px solid #e0e8f3;box-shadow:0 3px 13px #071d4614;background:#edf6ff}
      .tim-home .tim-static-home-hero img{width:100%;height:100%;display:block;aspect-ratio:auto;object-fit:contain}
      html body .tim-home .tim-static-home-hero.tim-uniform-banner.tim-uniform-banner.tim-uniform-banner{aspect-ratio:auto!important;height:auto!important;background:transparent!important}
      html body .tim-home .tim-static-home-hero.tim-uniform-banner.tim-uniform-banner.tim-uniform-banner>img{width:100%!important;height:auto!important;aspect-ratio:auto!important;object-fit:contain!important;object-position:center!important}
      html body .tim-home .tim-static-home-hero.tim-uniform-banner.tim-uniform-banner.tim-uniform-banner{background:transparent!important}
      /* Accueil : rubriques plus grandes, en haut comme dans la colonne gauche. */
      body:has(.tim-home) .tim-shell{grid-template-columns:minmax(258px,286px) minmax(0,1fr);gap:14px}
      body:has(.tim-home) .tim-navbar{min-height:70px;justify-content:flex-start;gap:4px}
      body:has(.tim-home) .tim-navbar a{font-size:clamp(15px,1.08vw,17px);font-weight:850;padding:16px clamp(11px,1.05vw,18px);line-height:1.3}
      body:has(.tim-home) .tim-navbar a:first-child{font-size:0}
      body:has(.tim-home) .tim-navbar a:first-child::before{font-size:35px}
      body:has(.tim-home) .tim-sidebar-title{font-size:19px;padding:14px 7px 17px}
      body:has(.tim-home) .tim-sidebar a,body:has(.tim-home) .tim-sidebar a:first-of-type{font-size:14px;line-height:1.33;min-height:58px;padding:10px 6px;gap:11px}
      body:has(.tim-home) .tim-sidebar-image{width:55px;height:42px}
      @media(max-width:760px){
        body:has(.tim-home) .tim-shell{display:flex;flex-direction:column}
        body:has(.tim-home) .tim-navbar{min-height:60px;justify-content:flex-start}
        body:has(.tim-home) .tim-navbar a{font-size:15px;padding:14px 13px}
        body:has(.tim-home) .tim-sidebar a,body:has(.tim-home) .tim-sidebar a:first-of-type{min-height:49px;font-size:14px;padding:9px 7px}
        body:has(.tim-home) .tim-sidebar-image{width:42px;height:33px}
      }

      @media(max-width:760px){.tim-home #tim-categories-title{width:100%!important;text-align:center!important;justify-content:center!important;box-sizing:border-box!important;margin-left:0!important;margin-right:0!important}}

      .tim-premium-search{background:#174e90;color:white;border-radius:20px;padding:18px 22px 22px;margin:0 0 18px}
      .tim-premium-search h2{color:white;font-size:clamp(23px,3vw,40px);font-weight:850;font-style:italic;display:flex;align-items:center;justify-content:center;gap:22px;margin:0 0 18px;text-align:center}
      .tim-premium-search h2 span{width:clamp(20px,12vw,200px);height:4px;background:#ffdb00;border-radius:4px}
      .tim-premium-search form{display:grid;grid-template-columns:1.35fr 1fr 1.15fr auto;gap:12px}
      .tim-premium-search input,.tim-premium-search select,.tim-premium-search button{min-width:0;min-height:54px;font:600 clamp(16px,1.3vw,20px) Arial,sans-serif;border:1px solid #d5e0ec;border-radius:12px;padding:12px;color:#174e90;background:#fff}
      .tim-premium-search .tim-premium-keyword{display:flex;min-width:0;background:#fff;border-radius:12px;overflow:hidden}
      .tim-premium-keyword input{flex:1;width:0;border:0!important;padding-left:4px}
      .tim-premium-keyword button{border:0!important;cursor:pointer;padding:8px 12px}
      .tim-premium-search .tim-premium-submit{background:#ffdb00;color:#174e90;font-weight:850;cursor:pointer;border:0;padding:12px 23px}
      .tim-premium-search p{color:white;margin:10px 0 0}
      html body #tim-category-shell.tim-category-shell.tim-shell>.tim-content>main.tim-home>.tim-static-home-hero.tim-uniform-banner.tim-uniform-banner{height:auto!important;min-height:0!important;max-height:none!important;aspect-ratio:auto!important;margin-bottom:12px!important}
      html body #tim-category-shell.tim-category-shell.tim-shell>.tim-content>main.tim-home>.tim-static-home-hero.tim-uniform-banner.tim-uniform-banner>img{position:static!important;height:auto!important;object-fit:contain!important}
      @media(max-width:900px){.tim-premium-search form{grid-template-columns:1fr 1fr}}
      @media(max-width:560px){.tim-premium-search{padding:14px 10px}.tim-premium-search h2{gap:8px}.tim-premium-search form{grid-template-columns:1fr}.tim-premium-search h2 span{width:20px;flex-shrink:0}}
      .tim-premium-field{display:flex;align-items:center;gap:6px;min-width:0;background:#fff;color:#174e90;border-radius:12px;padding-left:12px}
      .tim-premium-field>svg{flex-shrink:0}
      .tim-premium-field input,.tim-premium-field select{flex:1;width:0;border:0;padding-left:3px;background:transparent}
      .tim-premium-search .tim-premium-submit{display:flex;align-items:center;justify-content:center;gap:10px}
      .tim-premium-submit svg{flex-shrink:0}
    
      .tim-home-benefits{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:14px 6px;margin:6px 0 16px;background:white;color:#174e90}
      .tim-home-benefits>div{display:flex;align-items:center;justify-content:center;gap:8px;flex:1;min-width:0;font-size:clamp(12px,1vw,17px)}
      .tim-home-benefits>div+div{border-left:1px solid #cbd5e1}
      .tim-home-benefits svg{width:26px;height:26px;color:#174e90;fill:#ffdb00;flex-shrink:0}
      .tim-home .category-grid{grid-template-columns:repeat(30,minmax(0,1fr));gap:16px;max-width:none;padding:0}
      .tim-home .category-card{grid-column:span 5;border:0;box-shadow:0 2px 6px #08265319}
      .tim-home .category-card:nth-child(-n+5){grid-column:span 6}
      .tim-home .category-photo{aspect-ratio:2.5/1}
      .tim-home .category-photo img{object-fit:cover}
      .tim-home .category-title{background:#174e90;color:white;gap:9px;min-height:54px;padding:9px 5px;font-size:clamp(14px,1.3vw,20px)}
      .tim-home .category-title svg{color:#ffdb00;width:27px;height:27px;flex-shrink:0}
      .tim-premium-search{margin:16px 0 32px;padding:20px 24px 24px}
      .tim-premium-search form{gap:clamp(12px,1.6vw,26px)}
      .tim-premium-field>svg,.tim-premium-mic>svg{color:#ffdb00}
      .tim-premium-search .tim-premium-mic{background:white!important}
      .tim-premium-search .tim-premium-mic[aria-pressed=true]{background:#b91c1c!important}
      .tim-premium-search .tim-premium-mic[aria-pressed=true]>svg{color:white}
      .tim-home #tim-categories-title{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
      html body:has(.tim-home) #tim-category-shell.tim-shell{max-width:1700px!important;padding:8px clamp(8px,1.5vw,24px) 25px!important}
      html body:has(.tim-home) #tim-category-shell>.tim-content>main.tim-home{max-width:none!important}
      @media(max-width:900px){.tim-home .category-grid{grid-template-columns:repeat(3,minmax(0,1fr))}.tim-home .category-card,.tim-home .category-card:nth-child(-n+5){grid-column:auto}.tim-home-benefits{flex-wrap:wrap}.tim-home-benefits>div{flex:1 1 28%;border:0!important}}
      @media(max-width:560px){.tim-home .category-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.tim-home-benefits>div{flex:1 1 45%}.tim-home .category-title{min-height:48px;font-size:13px}.tim-home .category-title svg{width:20px;height:20px}.tim-premium-search{padding:14px 10px}}

      /* Vignettes compactes de l'accueil : 5 + 6, indépendantes des grandes bannières. */
      html body .tim-home section[aria-labelledby="tim-categories-title"] .category-grid{display:grid!important;grid-template-columns:repeat(30,minmax(0,1fr))!important;gap:12px!important;max-width:1450px!important;margin:0 auto 20px!important;padding:0!important}
      html body .tim-home section[aria-labelledby="tim-categories-title"] .category-card{grid-column:span 5!important;height:auto!important;min-height:0!important;max-height:142px!important;border-radius:12px!important;overflow:hidden!important;display:flex!important;flex-direction:column!important}
      html body .tim-home section[aria-labelledby="tim-categories-title"] .category-card:nth-child(-n+5){grid-column:span 6!important}
      html body .tim-home section[aria-labelledby="tim-categories-title"] .category-photo{height:clamp(62px,6.2vw,98px)!important;min-height:0!important;max-height:98px!important;aspect-ratio:auto!important;flex:0 0 auto!important;position:relative!important;overflow:hidden!important}
      html body .tim-home section[aria-labelledby="tim-categories-title"] .category-photo img{width:100%!important;height:100%!important;min-height:0!important;max-height:98px!important;object-fit:cover!important;object-position:center!important;display:block!important;aspect-ratio:auto!important}
      html body .tim-home section[aria-labelledby="tim-categories-title"] .category-title{min-height:40px!important;padding:5px 6px!important;font-size:clamp(12px,1.15vw,18px)!important;line-height:1.12!important;flex:1!important;gap:6px!important}
      html body .tim-home section[aria-labelledby="tim-categories-title"] .category-title svg{width:23px!important;height:23px!important}
      @media(max-width:760px){html body .tim-home section[aria-labelledby="tim-categories-title"] .category-grid{grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:9px!important}html body .tim-home section[aria-labelledby="tim-categories-title"] .category-card,html body .tim-home section[aria-labelledby="tim-categories-title"] .category-card:nth-child(-n+5){grid-column:auto!important}html body .tim-home section[aria-labelledby="tim-categories-title"] .category-photo{height:76px!important}}

      #tim-home-mini-grid .tim-mini-row{display:grid!important;grid-auto-flow:row!important;align-items:stretch!important}
      #tim-home-mini-grid .tim-mini-tile{display:flex!important;flex-direction:column!important;width:100%!important;min-width:0!important;max-width:100%!important;height:132px!important;min-height:0!important;overflow:hidden!important;border-radius:12px!important;background:#174e90!important;text-decoration:none!important;box-shadow:0 2px 6px #08265319}
      #tim-home-mini-grid .tim-mini-photo{display:block!important;position:relative!important;height:90px!important;min-height:0!important;flex:0 0 90px!important;width:100%!important;overflow:hidden!important}
      #tim-home-mini-grid .tim-mini-photo img{display:block!important;width:100%!important;height:100%!important;max-height:90px!important;object-fit:cover!important;object-position:center!important}
      #tim-home-mini-grid .tim-mini-title{display:flex!important;align-items:center!important;justify-content:center!important;gap:6px!important;padding:4px 5px!important;flex:1!important;min-height:0!important;text-align:center!important;font-size:clamp(12px,1.1vw,17px)!important;font-weight:800!important;line-height:1.15!important;color:white!important;background:#174e90!important}
      #tim-home-mini-grid .tim-mini-title svg{color:#ffdb00!important;width:22px!important;height:22px!important;flex-shrink:0!important}
      #tim-home-mini-grid .tim-mini-tile:hover,#tim-home-mini-grid .tim-mini-tile:focus-visible{outline:2px solid #ffdb00}
      @media(max-width:760px){#tim-home-mini-grid .tim-mini-row{grid-template-columns:repeat(2,minmax(0,1fr))!important}#tim-home-mini-grid .tim-mini-tile{height:116px!important}#tim-home-mini-grid .tim-mini-photo{height:74px!important;flex-basis:74px!important}}

      html body .tim-home section[aria-labelledby="tim-categories-title"]{width:100%!important;max-width:none!important;margin-inline:0!important;padding-inline:0!important;box-sizing:border-box!important}
      html body .tim-home #tim-home-mini-grid{width:100%!important;max-width:none!important;margin-inline:0!important;padding-inline:0!important}
      html body .tim-home #tim-home-mini-grid .tim-mini-row{width:100%!important;max-width:none!important;margin-inline:0!important;padding-inline:0!important;gap:14px!important}
      @media(min-width:761px){
        #tim-home-mini-grid .tim-mini-tile{height:clamp(160px,12.2vw,190px)!important;max-height:none!important}
        #tim-home-mini-grid .tim-mini-photo{height:clamp(115px,9vw,140px)!important;flex-basis:clamp(115px,9vw,140px)!important}
        #tim-home-mini-grid .tim-mini-photo img{max-height:none!important}
        #tim-home-mini-grid .tim-mini-title{font-size:clamp(14px,1.25vw,19px)!important;gap:7px!important}
      }
      @media(max-width:760px){html body .tim-home #tim-home-mini-grid .tim-mini-row{gap:9px!important}}

      .tim-premium-search input,.tim-premium-search select{font-weight:800!important;color:#174e90!important}
      .tim-premium-search input::placeholder{font-weight:800!important;color:#174e90!important;opacity:1}

      html body .tim-home .tim-home-benefits{width:100%;max-width:100%;box-sizing:border-box;margin:4px 0 10px;padding:8px 4px;gap:8px}
      html body .tim-home .tim-home-benefits>div{font-size:clamp(12px,1vw,17px);gap:6px}
      html body .tim-home .tim-home-benefits svg{width:21px;height:21px}
      body:has(.tim-home) .tim-premium-nav-center>a,body:has(.tim-home) .tim-premium-nav-center summary,body:has(.tim-home) .tim-premium-nav-right>a:not(.tim-premium-post){color:white!important;text-shadow:0 1px 2px #09285a66}
      body:has(.tim-home) .tim-premium-home-nav a>svg,body:has(.tim-home) .tim-premium-home-nav summary>svg{color:#174e90!important}

      html body:has(.tim-home) .tim-shell:has(.tim-home){background:transparent!important;max-width:1600px!important;width:100%!important;margin-inline:auto!important;box-sizing:border-box!important}
      html body:has(.tim-home) .tim-shell>.tim-content:has(.tim-home){background:white!important}
      html body:has(.tim-home) main.tim-home{background:white!important}
      /* Accueil : mêmes bords que le gabarit Véhicules, sans exception de largeur. */
      html:root body:has(.tim-home) #tim-category-shell.tim-shell{max-width:1232px!important;padding-left:16px!important;padding-right:16px!important}
      html:root body:has(.tim-home) #tim-exact-header .tim-header-inner,
      html:root body:has(.tim-home) .tim-global-benefits{width:calc(100% - 32px)!important;max-width:1200px!important;margin-inline:auto!important}
      @media(min-width:1051px){
        html:root body:has(.tim-home) #tim-category-shell.tim-shell{max-width:1596px!important}
        html:root body:has(.tim-home) #tim-exact-header .tim-header-inner,
        html:root body:has(.tim-home) .tim-global-benefits{max-width:1564px!important}
      }
      @media(max-width:760px){
        html:root body:has(.tim-home) #tim-category-shell.tim-shell{padding-left:8px!important;padding-right:8px!important}
        html:root body:has(.tim-home) .tim-global-benefits{width:calc(100% - 16px)!important}
      }

      /* Respiration entre recherche et rubriques, et lisibilité des avantages. */
      html body .tim-home section[aria-labelledby="tim-categories-title"]{padding-top:20px!important}
      html body .tim-home .tim-home-benefits{padding:10px 4px;gap:8px}
      html body .tim-home .tim-home-benefits>div{font-size:clamp(13px,1.12vw,18px);gap:7px;line-height:1.2}
      html body .tim-home .tim-home-benefits svg{width:23px;height:23px}
      @media(max-width:900px){html body .tim-home .tim-home-benefits>div{font-size:13px}}
      @media(max-width:560px){html body .tim-home section[aria-labelledby="tim-categories-title"]{padding-top:12px!important}}
      /* Accueil uniquement : menus bleus, pictogrammes blancs et rubriques jaunes. */
      html body:has(.tim-home) #tim-exact-header .tim-menu-clean-inner{color:#174e90!important;text-shadow:none!important}
      html body:has(.tim-home) #tim-exact-header .tim-menu-clean-inner svg{stroke:#fff!important;filter:drop-shadow(0 1px 1px #09285a44)}
      html body:has(.tim-home) #tim-exact-header .tim-menu-clean-inner svg path[fill="#174e90"]{fill:#fff!important;stroke:none!important}
      html body:has(.tim-home) .tim-premium-nav-center>a,html body:has(.tim-home) .tim-premium-nav-center>details>summary,html body:has(.tim-home) .tim-premium-nav-right>a:not(.tim-premium-post){color:#174e90!important;text-shadow:none!important}
      html body:has(.tim-home) .tim-premium-nav-center>a>svg,html body:has(.tim-home) .tim-premium-nav-center>details>summary>svg,html body:has(.tim-home) .tim-premium-nav-right>a:not(.tim-premium-post)>svg{color:white!important;filter:drop-shadow(0 1px 1px #09285a44)}
      html body .tim-home .tim-home-benefits svg{fill:none!important;stroke:#174e90!important;stroke-width:1.75!important;background:#ffdb00;border-radius:5px;padding:2px;box-sizing:content-box}
      /* Garder le cadrage exact et substituer seulement les bandeaux de texte. */
      #tim-exact-category-board a{position:relative;container-type:inline-size}
      #tim-exact-category-board a::after{content:attr(aria-label);position:absolute;left:0;right:0;bottom:0;height:32.7%;display:flex;align-items:center;justify-content:center;text-align:center;padding:2px 3px;background:linear-gradient(180deg,#082d66,#061c4d);color:#ffdb00;font:850 clamp(12px,8cqw,26px)/1.12 Arial,Helvetica,sans-serif;pointer-events:none;box-sizing:border-box;z-index:2}
      #tim-exact-category-board .tim-exact-row:nth-of-type(2) a::after{height:35.5%;font-size:clamp(11px,8cqw,23px)}
      #tim-exact-category-board .tim-exact-row:nth-of-type(2) a[href="/maison-jardin"]::after{font-size:clamp(9px,6.1cqw,17px);white-space:nowrap;letter-spacing:-.15px}
      #tim-exact-category-board .tim-exact-row a[href="/loisirs-culture"]::after,#tim-exact-category-board .tim-exact-row a[href="/telephones"]::after{font-size:clamp(10px,7.5cqw,21px)}
      #tim-exact-category-board a[href="/autres"]::before{content:'';position:absolute;inset:0 0 35.5%;background-image:url("data:image/webp;base64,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");background-size:100% 100%;background-repeat:no-repeat;z-index:1;pointer-events:none}
      html body #tim-home-mini-grid .tim-mini-title{color:#ffdb00!important}
      html body #tim-home-mini-grid .tim-mini-title svg{display:none!important}


      /* Logo de l’accueil : retouche nette, sans retoucher les autres éléments. */
      html body:has(.tim-home) .tim-exact-home-logo{background-image:url("/accueil-valide/logo-tout-ici-annonces-horizontal-20261222.webp");background-size:contain;background-position:center;background-repeat:no-repeat}
      html body:has(.tim-home) .tim-exact-home-logo svg{opacity:0}
      /* Photos autonomes : une seule ressource préchargée, aucun décalage de mise en page. */
      html body .tim-home section[aria-labelledby="tim-categories-title"]{padding-top:5px!important}
      #tim-exact-category-board{display:flex;flex-direction:column;gap:14px;width:100%;margin:0 0 24px}
      #tim-exact-category-board .tim-exact-row{display:flex;gap:12px;width:100%;align-items:stretch}
      #tim-exact-category-board a{display:block;min-width:0;position:relative;overflow:hidden;border-radius:12px;text-decoration:none;background:#174e90;container-type:inline-size;--tim-tile-label-height:clamp(38px,3.3vw,54px);height:clamp(150px,11.8vw,190px)}
      #tim-exact-category-board .tim-exact-row:nth-of-type(2) a{--tim-tile-label-height:clamp(32px,2.7vw,46px);height:clamp(115px,9vw,150px)}
      #tim-exact-category-board a:focus-visible{outline:3px solid #ffdb00;outline-offset:3px}
      #tim-exact-category-board a .tim-natural-photo{position:absolute;top:0;left:0;display:block;width:100%;height:calc(100% - var(--tim-tile-label-height));background:white;overflow:hidden}
      #tim-exact-category-board a::after,#tim-exact-category-board .tim-exact-row:nth-of-type(2) a::after{height:var(--tim-tile-label-height)}
      #tim-exact-category-board a[href="/autres"]::before{content:none!important}
      @media(max-width:760px){#tim-exact-category-board .tim-exact-row{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}#tim-exact-category-board .tim-exact-row a,#tim-exact-category-board .tim-exact-row:nth-of-type(2) a{width:100%;height:clamp(125px,38vw,180px);--tim-tile-label-height:40px}html body .tim-home section[aria-labelledby="tim-categories-title"]{padding-top:13px!important}}
      /* Lisibilité des titres et du pied de page, sur l'accueil uniquement. */
      html body .tim-home .home-discovery-head h2{font-size:clamp(22px,2.4vw,30px)!important}
      html body:has(.tim-home) .tim-publication-footer .tim-pf-column h2{font-size:clamp(16px,1.55vw,21px)}
      html body:has(.tim-home) .tim-publication-footer .tim-pf-column a,
      html body:has(.tim-home) .tim-publication-footer .tim-pf-index a{font-size:clamp(14px,1.25vw,17px)}
      html body:has(.tim-home) .tim-publication-footer .tim-pf-section summary{font-size:clamp(15px,1.35vw,18px)}
      .tim-home .tim-natural-hero{display:block;width:100%;height:auto;aspect-ratio:1670/293;overflow:hidden}

      /* Maquette d'accueil fournie : même image, mêmes cartes, mêmes proportions.
         Les controls et les liens restent utilisables. */
      .tim-home-reference-block{background:#fff;margin:0 0 24px;padding-bottom:clamp(8px,.75vw,12px)}
      .tim-home-reference-hero{position:relative;width:100%;margin:0;background:#fff}
      .tim-home-reference-hero>.tim-reference-desktop,.tim-home-reference-hero>.tim-reference-mobile{display:block;width:100%;height:auto;overflow:hidden}
      .tim-home-reference-hero>.tim-reference-mobile{display:none}
      .tim-home-reference-block #tim-exact-category-board{margin:0;gap:0.6cqw}
      .tim-home-reference-block #tim-exact-category-board .tim-exact-row{width:97.86%;margin:0 auto;gap:.6cqw}
      .tim-home-reference-block #tim-exact-category-board .tim-exact-row:nth-of-type(2){width:98.3%;gap:.5cqw}
      .tim-home-reference-block #tim-exact-category-board .tim-exact-row a{border:0;border-radius:1.05cqw;height:10.24cqw;background:#fff}
      .tim-home-reference-block #tim-exact-category-board .tim-exact-row:nth-of-type(2) a{height:7.16cqw}
      .tim-home-reference-block #tim-exact-category-board a .tim-reference-card{display:block;width:100%;height:100%;overflow:hidden}
      .tim-home-reference-block #tim-exact-category-board a .tim-natural-photo{display:none}
      .tim-home-reference-block #tim-exact-category-board a::after{display:none}
      html body .tim-home .tim-home-reference-block section[aria-labelledby="tim-categories-title"]{padding:1.32cqw 0 0!important;margin:0!important;background:white}
      .tim-home-reference-block .tim-premium-search{background:#174e90;color:white;box-sizing:border-box}
      .tim-home-reference-block .tim-premium-search h2{font-style:normal}
      @media(min-width:901px){
        html body #tim-category-shell main.tim-home .tim-home-reference-hero>.tim-premium-search{position:absolute;z-index:3;inset:68.1% 2.7% .15% 3.28%;width:auto;max-width:none;min-height:0;margin:0;padding:.48cqw 2.2cqw 1.05cqw;border:1px solid #d5e0ec;border-radius:1.55cqw;display:flex;flex-direction:column;justify-content:space-between}
        .tim-home-reference-hero .tim-premium-search h2{margin:0;font-size:2.2cqw;line-height:1.13;gap:1.7cqw;font-weight:850;font-style:normal;white-space:nowrap}
        .tim-home-reference-hero .tim-premium-search h2 span{width:13.6cqw;height:.4cqw;border-radius:8px;flex-shrink:0}
        .tim-home-reference-hero .tim-premium-search h2 span:last-child{width:9.6cqw}
        .tim-home-reference-hero .tim-premium-search form{grid-template-columns:356fr 301fr 346fr 260fr;gap:1.05cqw;height:3.66cqw;min-height:0;flex-shrink:0}
        html body #tim-category-shell main.tim-home .tim-home-reference-hero .tim-premium-search form :is(input,select,button){font-size:clamp(13px,1.56cqw,26px)!important;box-sizing:border-box;min-height:0;height:100%;line-height:1.15;padding:.3cqw .6cqw}
        .tim-home-reference-hero .tim-premium-keyword,.tim-home-reference-hero .tim-premium-field,.tim-home-reference-hero .tim-premium-submit{border-radius:1cqw}
        .tim-home-reference-hero .tim-premium-field{padding-left:1cqw;gap:.55cqw}
        .tim-home-reference-hero .tim-premium-search form svg{width:2.25cqw;height:2.25cqw;flex-shrink:0}
        .tim-home-reference-hero .tim-premium-search .tim-premium-mic{width:3.5cqw!important;min-width:3.5cqw!important;min-height:0!important;height:100%!important;margin:0!important}
        .tim-home-reference-hero .tim-premium-search .tim-premium-submit{gap:.65cqw}
        .tim-home-reference-hero .tim-premium-search p[role=status]{position:absolute;top:100%;left:0;right:0;margin:0;padding:8px 12px;background:#174e90;border-radius:0 0 10px 10px}
      }
      @media(max-width:900px){
        .tim-home-reference-hero>.tim-reference-desktop{display:none}
        .tim-home-reference-hero>.tim-reference-mobile{display:block}
        .tim-home-reference-hero>.tim-premium-search{position:relative;margin:-10px auto 0;width:94%;padding:14px 10px;border-radius:13px}
        .tim-home-reference-hero .tim-premium-search h2{font-size:clamp(20px,4vw,32px);line-height:1.2;gap:10px}
        .tim-home-reference-hero .tim-premium-search h2 span{width:clamp(14px,8vw,60px)}
        html body .tim-home .tim-home-reference-block section[aria-labelledby="tim-categories-title"]{padding:12px 0!important}
        .tim-home-reference-block #tim-exact-category-board{gap:10px;padding:0 8px}
        .tim-home-reference-block #tim-exact-category-board .tim-exact-row,.tim-home-reference-block #tim-exact-category-board .tim-exact-row:nth-of-type(2){display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;width:100%}
        .tim-home-reference-block #tim-exact-category-board .tim-exact-row a,.tim-home-reference-block #tim-exact-category-board .tim-exact-row:nth-of-type(2) a{width:100%;height:clamp(125px,25vw,166px);border-radius:12px;--tim-tile-label-height:40px;background:#174e90}
        .tim-home-reference-block #tim-exact-category-board a .tim-reference-card{display:none}
        .tim-home-reference-block #tim-exact-category-board a .tim-natural-photo{display:block}
        .tim-home-reference-block #tim-exact-category-board a::after{display:flex}
      }


html body .tim-home-reference-block #tim-exact-category-board .tim-exact-row{display:grid!important;grid-template-columns:repeat(5,minmax(0,1fr))!important;width:100%!important;gap:10px!important}
html body .tim-home-reference-block #tim-exact-category-board .tim-exact-row a{height:auto!important;aspect-ratio:1.55!important;width:100%!important;position:relative!important;--tim-tile-label-height:38px;overflow:hidden!important;border-radius:10px!important;background:#174e90!important}
html body .tim-home-reference-block #tim-exact-category-board a .tim-reference-card{display:none!important}
html body .tim-home-reference-block #tim-exact-category-board a .tim-natural-photo{display:block!important}
html body .tim-home-reference-block #tim-exact-category-board a::after{display:none!important}
.tim-unified-tile-label{position:absolute;bottom:0;left:0;right:0;height:38px;display:grid;place-items:center;background:#174e90;color:#ffdb00;text-align:center;font-size:clamp(11px,1.2vw,17px);font-weight:750;padding:2px}
@media(max-width:760px){html body .tim-home-reference-block #tim-exact-category-board .tim-exact-row{grid-template-columns:repeat(2,minmax(0,1fr))!important}}

.tim-mobile-home-benefits{display:none}
@media(max-width:760px){
html:root body:has(main.tim-home) .tim-global-benefits.tim-home-benefits{display:none!important}
html:root body #tim-category-shell.tim-category-shell main.tim-home .tim-home-reference-hero>.tim-reference-mobile{display:block!important;width:100%!important;height:auto!important;min-height:0!important;max-height:none!important;aspect-ratio:1592/250!important}
html:root body #tim-category-shell.tim-category-shell main.tim-home .tim-home-reference-hero>.tim-premium-search{position:relative!important;inset:auto!important;margin:0!important}
html:root body #tim-category-shell main.tim-home .tim-mobile-home-benefits{display:flex!important;flex-wrap:wrap;justify-content:center;gap:4px 10px;padding:7px 4px;margin:4px 0;background:white;color:#174e90;font-size:10px;line-height:1.3;text-align:center}
}

html:root body #tim-category-shell main.tim-home .tim-home-reference-hero>svg.tim-home-photo-only{display:block!important;width:100%!important;height:auto!important;min-height:0!important;max-height:none!important;aspect-ratio:1592/250!important}
html:root body #tim-category-shell main.tim-home .tim-home-reference-hero>.tim-premium-search{position:relative!important;inset:auto!important;width:94%!important;max-width:none!important;margin:0 auto 10px!important;padding:8px 12px!important;box-sizing:border-box!important;min-height:0!important}
html:root body #tim-category-shell main.tim-home .tim-home-reference-hero .tim-premium-search h2{font-size:clamp(14px,2vw,26px)!important;margin:0 0 6px!important}
/* Accueil uniquement : léger espace entre le titre de recherche et les champs. */
html:root body #tim-category-shell#tim-category-shell.tim-category-shell main.tim-home .tim-home-reference-hero>.tim-premium-search.tim-premium-search[aria-label='Recherche des annonces'] h2{margin-bottom:8px!important}

@media(max-width:760px){
html:root body #tim-category-shell main.tim-home .tim-home-reference-hero>svg.tim-home-photo-only{height:clamp(125px,36vw,270px)!important;aspect-ratio:auto!important;background:#fff}
}

html:root body #tim-category-shell main.tim-home .tim-home-reference-hero{background:#e5e0d7;padding-bottom:8px;overflow:hidden}
html:root body #tim-category-shell main.tim-home .tim-home-reference-hero>svg.tim-home-photo-only{height:auto!important;aspect-ratio:1728/648!important;width:100%!important}
html:root body #tim-category-shell main.tim-home .tim-home-reference-hero>.tim-premium-search{position:relative!important;inset:auto!important;width:94%!important;margin:0 auto!important;background:#174e90!important;border-radius:12px!important;padding:8px!important}
@media(max-width:760px){
html:root body #tim-category-shell main.tim-home .tim-home-reference-hero{background:#e5e0d7;padding-bottom:8px}
html:root body #tim-category-shell main.tim-home .tim-home-reference-hero .tim-premium-search form{display:grid!important;grid-template-columns:minmax(0,1fr) minmax(0,1fr)!important;gap:6px!important;height:auto!important}
html:root body #tim-category-shell main.tim-home .tim-home-reference-hero .tim-premium-search form :is(input,select,button){font-size:12px!important;min-width:0!important;max-width:100%!important}
html:root body #tim-category-shell main.tim-home .tim-home-reference-hero .tim-premium-search form>*{min-width:0!important;grid-column:auto!important}
}
`}</style>
    <link rel="preload" as="image" href={naturalHomeAsset}/>
    <div className="tim-home-reference-block">
    <div className="tim-home-reference-hero" aria-label="Tout vendre, tout trouver, tout ici">
      <svg className="tim-reference-desktop tim-home-photo-only" viewBox="0 0 1728 648" width="1728" height="648" role="img" aria-label="Tout vendre, tout trouver, tout ici"><image href="/bandeaux-epures/accueil.webp" width="1728" height="864"/></svg>
      <GlobalSearch home/>
    </div>

    <section aria-labelledby="tim-categories-title">
      <h1 className="heading" id="tim-categories-title">Toutes les catégories</h1>
      <div id="tim-exact-category-board">{[naturalHomeTiles].map((group,i)=><div className="tim-exact-row" key={i}>{group.map(([label,href,x,y,w,h,weight])=><a href={href} key={href} aria-label={label} style={{flex:weight+" 1 0"}}><svg className="tim-reference-card" viewBox={`${x} ${y} ${w} ${h}`} preserveAspectRatio="none" aria-hidden="true"><image href={naturalHomeAsset} width="1592" height="780"/></svg><svg className="tim-natural-photo" viewBox={`${x} ${y} ${w} ${y===491?126:81}`} preserveAspectRatio="xMidYMid slice" aria-hidden="true"><image href={naturalHomeAsset} width="1592" height="780"/></svg><span className="tim-unified-tile-label">{label}</span></a>)}</div>)}</div>

    </section>
    </div>
    <HomeDiscovery/>
    <section style={{margin:"16px 0",padding:"14px 18px",border:"1px solid #d5e0ec",borderRadius:12,background:"#fff",display:"flex",alignItems:"center",justifyContent:"space-between",gap:12,flexWrap:"wrap"}} aria-label="Annuaire des professionnels"><div><strong style={{fontSize:24,color:"#082b60"}}>Annuaire des professionnels</strong><p style={{fontSize:14,margin:"4px 0",color:"#526781"}}>Trouvez les entreprises par rubrique, catégorie et localisation.</p></div><a href="/annuaire-professionnels" style={{background:"#ffdb00",color:"#082b60",fontWeight:800,padding:"11px 16px",borderRadius:8,textDecoration:"none"}}>Consulter l’annuaire →</a></section>
  </main>
}
