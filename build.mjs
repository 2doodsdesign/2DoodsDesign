import { cp, mkdir, writeFile, rm } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { people } from './people.mjs';
import { projects } from './projects.mjs';

const domain = 'https://2doodsdesign.netlify.app';
const output = new URL('./dist/', import.meta.url);
const escape = (text) => String(text).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;');
const external = (url, label, className = 'text-link') => `<a class="${className}" href="${escape(url)}" target="_blank" rel="noopener noreferrer">${label}<span class="sr-only"> (nova aba)</span></a>`;

function photo(person, prefix, loading = 'lazy') {
  const max = person.id === 'eduardo' ? 480 : 720;
  return `<img src="${prefix}assets/team/${person.id}-${max}.webp" srcset="${prefix}assets/team/${person.id}-360.webp 360w, ${prefix}assets/team/${person.id}-${max}.webp ${max}w" sizes="(max-width: 600px) 85vw, (max-width: 900px) 45vw, 380px" width="${max}" height="${max * 4 / 3}" alt="${escape(person.name)}" loading="${loading}" decoding="async">`;
}

function header(prefix, active = '') {
  return `<header class="site-header">
    <div class="shell header-inner">
      <a class="home-link" href="${prefix}#inicio" aria-label="2Doods Design, início"><img class="header-logo" src="${prefix}assets/brand/logo-dark.svg" width="1660" height="470" alt=""><img class="header-symbol" src="${prefix}assets/brand/simbolo.svg" width="420" height="460" alt=""></a>
      <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="menu-principal" hidden>Menu<span class="menu-lines" aria-hidden="true"></span></button>
      <nav id="menu-principal" aria-label="Menu principal">
        <ul>${[['projetos', 'Projetos'], ['o-que-fazemos', 'O que fazemos'], ['quem-somos', 'Quem somos'], ['contato', 'Contato']].map(([id, label]) => `<li><a href="${prefix}#${id}"${active === id ? ' aria-current="location"' : ''}>${label}</a></li>`).join('')}</ul>
      </nav>
    </div>
  </header>`;
}

function contact(prefix, title = 'Vamos dar direção ao seu projeto?') {
  return `<section class="contact section-pad" id="contato" aria-labelledby="titulo-contato">
    <div class="shell contact-layout" data-reveal>
      <div><p class="eyebrow">Comece por uma conversa</p><h2 id="titulo-contato">${title}</h2><p class="contact-intro">Conte o que você precisa comunicar, para quem e em que momento está o projeto. Se já tiver referências, materiais ou uma data em vista, traga também.</p></div>
      <address class="contact-options">
        <div>${external('https://wa.me/5521992271414', 'Conversar pelo WhatsApp', 'button button-light')}<a class="contact-detail" href="tel:+5521992271414">+55 21 99227-1414</a></div>
        <div><a class="button button-outline" href="mailto:2Doodscontato@gmail.com">Enviar e-mail</a><a class="contact-detail" href="mailto:2Doodscontato@gmail.com">2Doodscontato@gmail.com</a></div>
      </address>
    </div>
  </section>`;
}

function footer(prefix) {
  return `<footer class="site-footer"><div class="shell footer-inner"><a class="footer-brand" href="${prefix}#inicio"><img src="${prefix}assets/brand/logo-dark.svg" width="1660" height="470" alt="2Doods Design"></a><p>Direção criativa, conteúdo e experiências digitais.</p><a href="${prefix}#inicio">Voltar ao início</a></div></footer>`;
}

function document(route, title, description, content, active = '', image = 'assets/share/2doods-design.jpg') {
  const depth = route.split('/').filter(Boolean).length;
  const prefix = depth ? '../'.repeat(depth) : './';
  const canonical = `${domain}/${route}`;
  return `<!doctype html>
<html lang="pt-BR"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="theme-color" content="#19242F">
<title>${escape(title)} | 2Doods Design</title><meta name="description" content="${escape(description)}">
<link rel="canonical" href="${canonical}"><meta property="og:type" content="website"><meta property="og:locale" content="pt_BR"><meta property="og:site_name" content="2Doods Design"><meta property="og:title" content="${escape(title)}"><meta property="og:description" content="${escape(description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${domain}/${image}"><meta property="og:image:alt" content="2Doods Design, marcas, conteúdo e experiências digitais"><meta name="twitter:card" content="summary_large_image">
<link rel="icon" type="image/svg+xml" href="${prefix}assets/brand/simbolo.svg"><link rel="preload" as="font" type="font/woff2" crossorigin href="${prefix}assets/brand/BricolageGrotesque-Variable.woff2"><link rel="preload" as="font" type="font/woff2" crossorigin href="${prefix}assets/brand/Inter-Regular.woff2">
<link rel="stylesheet" href="${prefix}site.css"><link rel="stylesheet" href="${prefix}intro.css"><script src="${prefix}site.js" defer></script>${route ? '' : `<script src="${prefix}intro.js"></script>`}
<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@type': 'Organization', name: '2Doods Design', url: domain, logo: `${domain}/assets/brand/logo-dark.svg`, email: '2Doodscontato@gmail.com', telephone: '+55 21 99227-1414' })}</script>
</head><body${route ? '' : ' class="page-home"'}><a class="skip-link atalho-conteudo" href="#conteudo">Ir direto ao conteúdo</a><div id="abertura" class="abertura"></div><div id="site">${header(prefix, active)}<main id="conteudo" tabindex="-1">${content}</main>${footer(prefix)}</div></body></html>`;
}

function assetImage(file, width, height, alt, prefix, eager = false, className = '') {
  const base = file.replace(/\.webp$/, '');
  const candidates = [640, 960].filter(size => existsSync(new URL(`./assets/portfolio/${base}-${size}.webp`, import.meta.url)));
  const srcset = [...candidates.map(size => `${prefix}assets/portfolio/${base}-${size}.webp ${size}w`), `${prefix}assets/portfolio/${file} ${width}w`].join(', ');
  return `<img class="${className}" src="${prefix}assets/portfolio/${file}" srcset="${srcset}" sizes="(max-width: 576px) 90vw, (max-width: 800px) 80vw, 60vw" width="${width}" height="${height}" alt="${escape(alt)}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
}
function image(project, prefix, className = '', eager = false) {
  if (project.mediaDirectory) return `<img class="${className}" src="${prefix}assets/${project.mediaDirectory}/${project.image}" width="${project.imageWidth}" height="${project.imageHeight}" alt="${escape(project.alt)}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
  return assetImage(project.image, project.imageWidth, project.imageHeight, project.alt, prefix, eager, className);
}

function workLink(project, prefix = './', primary = false) {
  return `<article class="project project-${project.id}${primary ? ' project-lead' : ''}" id="${project.id}" data-reveal>
    <a class="project-link" href="${prefix}projetos/${project.id}/">
      <div class="project-media">${image(project, prefix)}</div>
      <div class="project-copy"><p class="project-category">${project.category}</p><h3>${project.name}</h3><p class="project-description">${project.description}</p><p class="project-credit">${project.credit}</p><span class="project-cta">Conhecer o projeto</span></div>
    </a>
  </article>`;
}

function home() {
  const patricia = projects[0];
  const sandra = projects[1];
  const services = [
    ['Posicionamento e branding', 'Quando a marca precisa encontrar uma forma clara de se apresentar.', 'Posicionamento, identidade visual e diretrizes de uso.', 'patricia-conti', 'Ver Patrícia Conti'],
    ['Direção de conteúdo e audiovisual', 'Quando a mensagem precisa ganhar uma linguagem própria.', 'Pesquisa, pauta, roteiro, produção, locução e edição, conforme o projeto.', 'conteudo-audiovisual', 'Ver as produções da 2Doods'],
    ['Marketing e presença digital', 'Quando é preciso conectar a oferta ao público e aos canais.', 'Planejamento de presença digital, peças de campanha e gestão de mídia.', 'underblock-achadinhos', 'Ver a experiência de Eduardo'],
    ['Design e desenvolvimento web', 'Quando a pessoa precisa encontrar informação e dar o próximo passo.', 'Sites institucionais, interfaces e páginas responsivas.', 'tempero-da-sandra', 'Ver Tempero da Sandra'],
  ];
  return `<section class="hero" id="inicio" aria-labelledby="titulo">
    <div class="shell hero-layout">
      <div class="hero-copy"><p class="eyebrow">Estúdio de criação e comunicação</p><h1 id="titulo">Direção para marcas, conteúdo e experiências digitais.</h1><p class="hero-description">A 2Doods conecta estratégia, design e produção para dar forma ao que sua empresa precisa comunicar. Da primeira conversa à peça no ar.</p><div class="actions"><a class="button button-dark" href="#projetos">Conheça os projetos</a><a class="text-link" href="#contato">Converse com a 2Doods</a></div></div>
      <div class="hero-stage">
        <a class="hero-piece hero-piece-patricia" href="projetos/patricia-conti/"><span class="hero-piece-label">Patrícia Conti</span>${assetImage('patricia-interface-desktop.webp',1440,1350,'Interface real do site de Patrícia Conti','./',true)}<span class="hero-piece-caption">Identidade e presença digital</span></a>
        <a class="hero-piece hero-piece-sandra" href="projetos/tempero-da-sandra/">${image(sandra,'./','',true)}<span class="hero-piece-caption">Tempero da Sandra</span></a>
        <div class="brand-signature" aria-hidden="true"><img src="assets/brand/simbolo.svg" width="420" height="460" alt=""></div>
      </div>
    </div>
    <div class="shell hero-foot"><p>Estratégia, criação e produção na mesma conversa.</p><a href="#projetos">Explore os trabalhos</a></div>
  </section>
  <section class="work section-pad" id="projetos" aria-labelledby="titulo-projetos"><div class="shell">
    <div class="section-heading" data-reveal><div><p class="eyebrow">O que colocamos no mundo</p><h2 id="titulo-projetos">Projeto por projeto.</h2></div><p>Marcas, interfaces e campanhas com decisões que você pode ver de perto. Os trabalhos da equipe mantêm seus contextos e créditos.</p></div>
    <div class="featured-work">${workLink(patricia, './', true)}${workLink(sandra, './', true)}</div>
    <article class="editorial-case" id="conteudo-audiovisual" data-reveal><a class="editorial-image" href="projetos/conteudo-audiovisual/"><img src="assets/video/video-03.webp" width="640" height="360" loading="lazy" alt="Playing Memories, um dos três vídeos da seleção de repertório"></a><div><p class="eyebrow">Games e narrativa digital</p><h3>Três formas de contar uma ideia.</h3><p>Dirty Dirty Beards, Downtown Beasts e Playing Memories em uma seleção de repertório, com o contexto de cada material.</p><a class="text-link" href="projetos/conteudo-audiovisual/">Conhecer a seleção audiovisual</a></div></article>
    <div class="work-context" data-reveal><h3>Outros repertórios da equipe.</h3><p>Eventos, comunicação audiovisual e mídia digital, em projetos coletivos e experiências profissionais dos integrantes.</p></div>
    <div class="work-grid">${projects.slice(2).filter(project => project.id !== 'conteudo-audiovisual').map(project => workLink(project)).join('')}</div>
  </div></section>
  <section class="services section-pad" id="o-que-fazemos" aria-labelledby="titulo-servicos"><div class="shell">
    <div class="section-heading" data-reveal><div><p class="eyebrow">O que fazemos</p><h2 id="titulo-servicos">O que seu projeto precisa?</h2></div><p>Você pode contratar uma frente ou combinar as competências que o seu projeto pede.</p></div>
    <div class="services-list">${services.map(([name, challenge, delivery, caseId, label]) => `<article class="service" data-reveal><h3>${name}</h3><div><p>${challenge}</p><p class="muted">${delivery}</p><a class="text-link" href="projetos/${caseId}/">${label}</a></div></article>`).join('')}</div>
    <div class="method" data-reveal><div><p class="eyebrow">Como trabalhamos</p><h3>Do primeiro encontro à peça no ar.</h3></div><ol><li><strong>Entendimento</strong><span>O problema, o público e o que já existe.</span></li><li><strong>Direção</strong><span>Mensagem, linguagem e prioridades do projeto.</span></li><li><strong>Produção</strong><span>Criação e desenvolvimento com os pontos de revisão combinados.</span></li><li><strong>Entrega e avaliação</strong><span>Materiais e acompanhamento de acordo com o escopo.</span></li></ol></div>
  </div></section>
  <section class="team section-pad" id="quem-somos" aria-labelledby="titulo-equipe"><div class="shell">
    <div class="section-heading" data-reveal><div><p class="eyebrow">Quem somos</p><h2 id="titulo-equipe">Quem pensa e faz<br>com você.</h2></div><p>Reine está à frente da direção criativa e de conteúdo. Eduardo e Diogo somam produção, mídia e experiência de operação. A cultura digital e os games fazem parte do nosso repertório.</p></div>
    <div class="home-profiles">${people.map(person => `<article class="home-person" id="${person.id}" data-reveal><div class="home-person-heading"><div class="portrait-link">${photo(person, './')}</div><h3>${person.name}</h3><p class="person-role">${person.role}</p><a class="text-link" href="equipe/${person.id}/">Perfil e trabalhos</a></div><div class="biography">${person.bio.map(paragraph => `<p>${paragraph}</p>`).join('')}</div></article>`).join('')}</div>
  </div></section>
  ${contact('./')}`;
}

function casePage(project) {
  const prefix = '../../';
  const deep = ['patricia-conti', 'tempero-da-sandra'].includes(project.id);
  const screenshot = project.id === 'patricia-conti' ? 'patricia' : 'sandra';
  const desktopHeight = project.id === 'patricia-conti' ? 1350 : 1250;
  return `<section class="case-intro shell" data-reveal><a class="back-link" href="../../#projetos">Todos os projetos</a><p class="eyebrow">${project.category}</p><h1>${project.name}</h1><p class="case-deck">${project.description}</p><p class="project-credit">${project.credit}</p></section>
  <figure class="case-hero case-${project.id}">${image(project, prefix, '', true)}</figure>
  ${project.videos ? `<section class="video-selection section-pad" id="videos"><div class="shell"><div class="section-heading"><div><p class="eyebrow">Assista aos materiais</p><h2>Ideias em outras linguagens.</h2></div><p>Materiais de repertório de games e narrativa digital. Cada vídeo mantém seu contexto e os créditos que constam na produção original.</p></div><div class="video-works">${project.videos.map(video => `<article class="video-work" data-reveal><div><p class="eyebrow">${video.duration}</p><h3 id="titulo-${video.file}">${video.title}</h3><p>${video.description}</p><p class="project-credit">Material fornecido por Reine. Créditos conforme o vídeo original.</p></div><video controls playsinline preload="none" poster="../../assets/video/${video.file}.webp" width="640" height="360" aria-labelledby="titulo-${video.file}"><source src="../../assets/video/${video.file}.mp4" type="video/mp4">Seu navegador pode abrir o <a href="../../assets/video/${video.file}.mp4">arquivo de vídeo</a>.</video></article>`).join('')}</div></div></section>` : ''}
  <section class="case-context shell section-pad" data-reveal><div><p class="eyebrow">Contexto e desafio</p><h2>${deep ? 'A oferta precisava ganhar forma.' : 'O trabalho e seu contexto.'}</h2></div><div><p>${project.context}</p><p>${project.participation}</p></div></section>
  ${deep ? `<section class="case-interfaces section-pad"><div class="shell"><div class="section-heading" data-reveal><div><p class="eyebrow">A experiência publicada</p><h2>O projeto em uso.</h2>${external(project.external, project.externalLabel)}</div><p>Interface real do site, com a informação e os caminhos de contato que fazem parte da entrega.</p></div><div class="interface-pair" data-reveal><figure>${assetImage(`${screenshot}-interface-desktop.webp`,1440,desktopHeight,`Interface do site de ${project.name} no computador`,prefix)}<figcaption>Apresentação e navegação no computador</figcaption></figure><figure class="interface-phone">${assetImage(`${screenshot}-interface-mobile.webp`,824,2200,`Interface do site de ${project.name} no celular`,prefix)}<figcaption>Informação e contato no celular</figcaption></figure></div></div></section>` : ''}
  <section class="case-decisions shell section-pad"><p class="eyebrow" data-reveal>Decisões criativas</p>${project.decisions.map(([title, text]) => `<article class="decision" data-reveal><h2>${title}</h2><p>${text}</p></article>`).join('')}</section>
  <section class="case-deliveries section-pad"><div class="shell delivery-layout" data-reveal><div><p class="eyebrow">${project.id === 'conteudo-audiovisual' ? 'Materiais da seleção' : 'Entregas'}</p><h2>O que tomou forma.</h2><ul>${project.deliveries.map(item => `<li>${item}</li>`).join('')}</ul></div><div><p class="eyebrow">${project.id === 'conteudo-audiovisual' ? 'Explore os vídeos' : 'A solução entregue'}</p><p class="outcome">${project.outcome}</p>${project.extraCredit ? `<p class="muted">${project.extraCredit}</p>` : ''}${project.external ? external(project.external, project.externalLabel) : ''}${project.external?.includes('canva.com') ? '<p class="access-note">O Canva pode apresentar verificações de acesso conforme o navegador.</p>' : ''}</div></div></section>
  ${contact(prefix, project.question)}`;
}

function profilePage(person) {
  const prefix = '../../';
  return `<section class="profile shell section-pad"><a class="back-link" href="../../#quem-somos">Conhecer a equipe</a><div class="profile-layout"><div class="profile-photo" data-reveal>${photo(person, prefix, 'eager')}</div><div class="profile-body" data-reveal><p class="eyebrow">Sobre mim</p><h1>${person.name}</h1><p class="profile-role">${person.role}</p><div class="biography">${person.bio.map(paragraph => `<p>${paragraph}</p>`).join('')}</div><div class="profile-links">${external(person.external.url, person.external.label)}</div></div></div></section><section class="profile-cases section-pad"><div class="shell"><div class="section-heading"><div><p class="eyebrow">Trabalhos e participação</p><h2>Conheça os projetos.</h2></div></div><div class="work-grid">${projects.filter(project => person.cases.some(item => item.id === project.id)).map(project => workLink(project, prefix)).join('')}</div></div></section>${contact(prefix)}`;
}

const pages = [
  { route: '', title: 'Direção para marcas, conteúdo e experiências digitais', description: 'A 2Doods Design conecta estratégia, branding, conteúdo, audiovisual, marketing e desenvolvimento web. Conheça os projetos e converse com o estúdio.', content: home() },
  ...projects.map(project => ({ route: `projetos/${project.id}/`, title: project.name, description: project.description, content: casePage(project), active: 'projetos' })),
  ...people.map(person => ({ route: `equipe/${person.id}/`, title: person.name, description: person.summary, content: profilePage(person), active: 'quem-somos' })),
];

if (output.href !== new URL('./dist/', import.meta.url).href) throw new Error('Pasta de saída inválida.');
await rm(output, { recursive: true, force: true });
await mkdir(output, { recursive: true });
for (const page of pages) {
  const directory = new URL(page.route, output);
  await mkdir(directory, { recursive: true });
  await writeFile(new URL('index.html', directory), document(page.route, page.title, page.description, page.content, page.active));
}
for (const file of ['site.css', 'site.js', 'intro.css', 'intro.js']) await cp(new URL(file, import.meta.url), new URL(file, output));
await cp(new URL('./assets/', import.meta.url), new URL('./assets/', output), {
  recursive: true,
  filter: source => !/audiovisual-2doods(?:-\d+)?\.webp$/i.test(source),
});
await writeFile(new URL('sitemap.xml', output), `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${pages.map(page => `<url><loc>${domain}/${page.route}</loc></url>`).join('')}</urlset>`);
await writeFile(new URL('robots.txt', output), `User-agent: *\nAllow: /\nSitemap: ${domain}/sitemap.xml\n`);
await writeFile(new URL('.nojekyll', output), '');
await writeFile(new URL('404.html', output), document('', 'Página não encontrada', 'Volte para os projetos da 2Doods Design.', `<section class="shell section-pad"><h1>Vamos encontrar o caminho.</h1><p>Essa página pode ter mudado de endereço.</p><a class="button button-dark" href="/">Voltar para a 2Doods</a></section>`).replace('<head>', '<head><base href="/"><meta name="robots" content="noindex">'));
await cp(new URL('index.html', output), new URL('./index.html', import.meta.url));
console.log(`Site gerado em dist com ${pages.length} páginas, sitemap e robots.`);
