// Broadsheet title-block injector — masthead, edition line, seal, byline,
// speaker notes, and floating pull-quote. Customize the marked sections
// for each talk; leave the structural scaffolding intact.

(function () {
  // ============================================================
  // CUSTOMIZE PER TALK — title-block content
  // ============================================================
  var ARXIV_URL = 'https://arxiv.org/abs/2605.04046';

  // Eyebrow/kicker shown above the (long, registered) title — the human hook.
  // Empty string disables it.
  var KICKER = '';

  var GAZETTE = {
    volume:   'Vol. I',
    issue:    'No. IV',
    name:     'The Topology Gazette',
    edition:  'ICERM Edition',
  };

  var COAUTHORS = [
    'Pramita Bagchi',
    'Atish Mitra',
    'Žiga Virk',
  ];

  var EDITION_LINE = {
    field:    'Topological Data Analysis · Persistence · Metric Embeddings',
    venue:    { text: 'ICERM · Rigidity meets Geometric Data Science',
                href: 'https://icerm.brown.edu/program/topical_workshop/tw-26-rtg' },
  };

  var PULLQUOTE = {
    body:    'Stability keeps near things near. Telling molecules apart needs the other half — a usable lower bound on distortion. That is expressiveness.',
    attrib:  'a dispatch on distortion',
  };

  // Speaker notes for the title slide (HTML; presenter-only).
  // Inline `::: {.notes}` at the top of the .qmd would create a phantom
  // empty slide, so we inject the title's notes here instead.
  var TITLE_NOTES_HTML =
    '<p>Thanks — and thanks to the organizers. The talk is <strong>PALACE: Closed-Form, Isometry-Invariant Certificates for Geometric Classification via Adaptive-Landmark Persistence Kernels</strong> — joint work with Pramita Bagchi, Atish Mitra, and Žiga Virk. ' +
    'The abstract spans three parts — geometry, statistics, and expressiveness — but today I want to spend the time on <em>one</em> of them, the expressiveness half. So the frame for the talk is the simpler question: <em>same or different?</em></p>' +
    '<p>The workshop\'s question is exactly ours: when are two structures the same, and how much different? For molecules and materials — isomers, conformers, polymorphs, fold states — a useful descriptor must tell genuinely different shapes apart while ignoring rigid motion and atom labeling. ' +
    'Topological descriptors are coordinate-free and stable, but stability alone is blind to the fine geometric variation that matters. The load-bearing property is <em>expressiveness</em>: a usable lower bound on distortion.</p>' +
    '<p>Four parts: the expressiveness question; persistence diagrams and coarse embeddings; PALACE\'s lower distortion bound; and the H₀ surprise on multi-cluster point clouds. The certificate and the kernel rate stay as pointers — leaving room for definitions, pictures, and discussion.</p>';

  // ============================================================
  // STRUCTURAL SCAFFOLDING — usually no edits needed below
  // ============================================================

  function makePlate(cls, label, svg, href) {
    var el = href ? document.createElement('a') : document.createElement('figure');
    el.className = cls;
    el.setAttribute('aria-hidden', 'true');
    el.setAttribute('data-plate', label);
    if (href) { el.href = href; el.target = '_blank'; el.rel = 'noopener'; }
    el.innerHTML = svg;
    return el;
  }

  function makeEdition(items) {
    var line = document.createElement('div');
    line.className = 'edition-line';
    items.forEach(function (item) {
      if (!item) return;
      var s = document.createElement('span');
      if (typeof item === 'string') {
        s.textContent = item;
      } else {
        var a = document.createElement('a');
        a.href = item.href; a.target = '_blank'; a.rel = 'noopener';
        a.textContent = item.text;
        s.appendChild(a);
      }
      line.appendChild(s);
    });
    return line;
  }

  // Decorative placeholder SVGs for the left/right title-block "landmark plates".
  // Replace with talk-relevant figures (a thumbnail diagram, QR code, etc.)
  // when you want them; the broadsheet aesthetic also works without them.
  var LEFT_PLATE_SVG  = '<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Adaptive persistence-landmark lattice"><g stroke="#2b211a" fill="none" stroke-width="0.45" opacity="0.28" stroke-linecap="round"><line x1="60" y1="490" x2="110" y2="490"/><line x1="60" y1="440" x2="160" y2="440"/><line x1="60" y1="390" x2="210" y2="390"/><line x1="60" y1="340" x2="260" y2="340"/><line x1="60" y1="290" x2="310" y2="290"/><line x1="60" y1="240" x2="360" y2="240"/><line x1="60" y1="190" x2="410" y2="190"/><line x1="60" y1="140" x2="460" y2="140"/><line x1="60" y1="90" x2="510" y2="90"/><line x1="60" y1="40" x2="560" y2="40"/></g><g stroke="#2b211a" fill="none" stroke-width="0.9" opacity="0.75" stroke-linecap="round"><line x1="60" y1="540" x2="560" y2="540"/><line x1="60" y1="540" x2="60" y2="40"/><path d="M 553 536 L 560 540 L 553 544"/><path d="M 56 47 L 60 40 L 64 47"/></g><g fill="#2b211a" stroke="none" font-family="EB Garamond, Georgia, serif" font-style="italic" font-size="22" opacity="0.75"><text x="566" y="546" text-anchor="start">b</text><text x="54" y="36" text-anchor="end">d</text></g><line x1="60" y1="540" x2="560" y2="40" fill="none" stroke="#2b211a" stroke-width="0.7" stroke-dasharray="6 4" opacity="0.6"/><g fill="#2b211a" stroke="none" opacity="0.5"><circle cx="60" cy="490" r="3.0"/><circle cx="60" cy="440" r="3.0"/><circle cx="60" cy="390" r="3.0"/><circle cx="60" cy="340" r="3.0"/><circle cx="60" cy="290" r="3.0"/><circle cx="60" cy="240" r="3.0"/><circle cx="60" cy="190" r="3.0"/><circle cx="60" cy="140" r="3.0"/><circle cx="60" cy="90" r="3.0"/><circle cx="60" cy="40" r="3.0"/><circle cx="110" cy="440" r="3.0"/><circle cx="110" cy="340" r="3.0"/><circle cx="110" cy="290" r="3.0"/><circle cx="110" cy="240" r="3.0"/><circle cx="110" cy="190" r="3.0"/><circle cx="110" cy="140" r="3.0"/><circle cx="110" cy="90" r="3.0"/><circle cx="110" cy="40" r="3.0"/><circle cx="160" cy="390" r="3.0"/><circle cx="160" cy="340" r="3.0"/><circle cx="160" cy="290" r="3.0"/><circle cx="160" cy="240" r="3.0"/><circle cx="160" cy="190" r="3.0"/><circle cx="160" cy="140" r="3.0"/><circle cx="160" cy="90" r="3.0"/><circle cx="160" cy="40" r="3.0"/><circle cx="210" cy="340" r="3.0"/><circle cx="210" cy="290" r="3.0"/><circle cx="210" cy="190" r="3.0"/><circle cx="210" cy="140" r="3.0"/><circle cx="210" cy="90" r="3.0"/><circle cx="210" cy="40" r="3.0"/><circle cx="260" cy="290" r="3.0"/><circle cx="260" cy="240" r="3.0"/><circle cx="260" cy="190" r="3.0"/><circle cx="260" cy="140" r="3.0"/><circle cx="260" cy="90" r="3.0"/><circle cx="260" cy="40" r="3.0"/><circle cx="310" cy="240" r="3.0"/><circle cx="310" cy="190" r="3.0"/><circle cx="310" cy="90" r="3.0"/><circle cx="310" cy="40" r="3.0"/><circle cx="360" cy="190" r="3.0"/><circle cx="360" cy="140" r="3.0"/><circle cx="360" cy="90" r="3.0"/><circle cx="360" cy="40" r="3.0"/><circle cx="410" cy="140" r="3.0"/><circle cx="410" cy="90" r="3.0"/><circle cx="410" cy="40" r="3.0"/><circle cx="460" cy="90" r="3.0"/><circle cx="460" cy="40" r="3.0"/><circle cx="510" cy="40" r="3.0"/></g><g fill="none" stroke="#6c1d1a" stroke-width="1.6" opacity="0.9"><rect x="80" y="360" width="60" height="60"/><rect x="180" y="210" width="60" height="60"/><rect x="280" y="110" width="60" height="60"/></g><g fill="#6c1d1a" stroke="none"><circle cx="110" cy="390" r="6.2"/><circle cx="210" cy="240" r="6.2"/><circle cx="310" cy="140" r="6.2"/></g><g stroke="#6c1d1a" stroke-width="1.1" stroke-dasharray="2.5 3.5" opacity="0.85" fill="none"><line x1="150" y1="300" x2="110" y2="390"/><line x1="360" y1="175" x2="310" y2="140"/></g><g stroke="#2b211a" stroke-width="1.6" opacity="0.85" stroke-linecap="round"><line x1="144" y1="294" x2="156" y2="306"/><line x1="144" y1="306" x2="156" y2="294"/><line x1="354" y1="169" x2="366" y2="181"/><line x1="354" y1="181" x2="366" y2="169"/></g></svg>';
  var RIGHT_PLATE_SVG = '<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600" class="qr-code" role="img" aria-label="arXiv QR code"><rect x="0" y="0" width="600" height="600" fill="none"/><g transform="translate(64.865,64.865) scale(16.21622)"><path d="M0 0h7v1h-7zM8 0h1v1h-1zM20 0h1v1h-1zM22 0h7v1h-7zM0 1h1v1h-1zM6 1h1v1h-1zM10 1h1v1h-1zM12 1h1v1h-1zM16 1h4v1h-4zM22 1h1v1h-1zM28 1h1v1h-1zM0 2h1v1h-1zM2 2h3v1h-3zM6 2h1v1h-1zM9 2h1v1h-1zM13 2h1v1h-1zM15 2h3v1h-3zM19 2h2v1h-2zM22 2h1v1h-1zM24 2h3v1h-3zM28 2h1v1h-1zM0 3h1v1h-1zM2 3h3v1h-3zM6 3h1v1h-1zM8 3h4v1h-4zM14 3h3v1h-3zM19 3h1v1h-1zM22 3h1v1h-1zM24 3h3v1h-3zM28 3h1v1h-1zM0 4h1v1h-1zM2 4h3v1h-3zM6 4h1v1h-1zM8 4h1v1h-1zM11 4h1v1h-1zM13 4h2v1h-2zM16 4h1v1h-1zM20 4h1v1h-1zM22 4h1v1h-1zM24 4h3v1h-3zM28 4h1v1h-1zM0 5h1v1h-1zM6 5h1v1h-1zM8 5h1v1h-1zM13 5h3v1h-3zM17 5h1v1h-1zM19 5h1v1h-1zM22 5h1v1h-1zM28 5h1v1h-1zM0 6h7v1h-7zM8 6h1v1h-1zM10 6h1v1h-1zM12 6h1v1h-1zM14 6h1v1h-1zM16 6h1v1h-1zM18 6h1v1h-1zM20 6h1v1h-1zM22 6h7v1h-7zM8 7h1v1h-1zM11 7h1v1h-1zM14 7h1v1h-1zM17 7h1v1h-1zM19 7h1v1h-1zM0 8h1v1h-1zM4 8h1v1h-1zM6 8h3v1h-3zM10 8h2v1h-2zM13 8h7v1h-7zM21 8h5v1h-5zM28 8h1v1h-1zM1 9h1v1h-1zM3 9h1v1h-1zM5 9h1v1h-1zM8 9h1v1h-1zM11 9h1v1h-1zM21 9h8v1h-8zM0 10h1v1h-1zM2 10h1v1h-1zM5 10h2v1h-2zM9 10h1v1h-1zM13 10h3v1h-3zM17 10h1v1h-1zM22 10h1v1h-1zM28 10h1v1h-1zM0 11h3v1h-3zM8 11h2v1h-2zM12 11h2v1h-2zM15 11h3v1h-3zM19 11h1v1h-1zM21 11h1v1h-1zM23 11h3v1h-3zM27 11h2v1h-2zM2 12h1v1h-1zM6 12h3v1h-3zM11 12h1v1h-1zM13 12h1v1h-1zM17 12h4v1h-4zM27 12h1v1h-1zM0 13h1v1h-1zM3 13h2v1h-2zM8 13h2v1h-2zM11 13h1v1h-1zM13 13h2v1h-2zM16 13h1v1h-1zM22 13h7v1h-7zM0 14h1v1h-1zM2 14h1v1h-1zM4 14h5v1h-5zM10 14h1v1h-1zM12 14h1v1h-1zM16 14h3v1h-3zM20 14h1v1h-1zM23 14h1v1h-1zM25 14h2v1h-2zM28 14h1v1h-1zM0 15h1v1h-1zM2 15h1v1h-1zM7 15h4v1h-4zM14 15h1v1h-1zM17 15h2v1h-2zM21 15h1v1h-1zM23 15h2v1h-2zM27 15h2v1h-2zM0 16h5v1h-5zM6 16h2v1h-2zM12 16h4v1h-4zM17 16h5v1h-5zM23 16h1v1h-1zM27 16h1v1h-1zM0 17h1v1h-1zM2 17h1v1h-1zM4 17h2v1h-2zM7 17h2v1h-2zM10 17h2v1h-2zM17 17h2v1h-2zM22 17h4v1h-4zM27 17h2v1h-2zM2 18h2v1h-2zM5 18h2v1h-2zM8 18h1v1h-1zM12 18h5v1h-5zM18 18h1v1h-1zM20 18h1v1h-1zM23 18h2v1h-2zM26 18h1v1h-1zM28 18h1v1h-1zM2 19h2v1h-2zM9 19h3v1h-3zM13 19h1v1h-1zM17 19h1v1h-1zM19 19h2v1h-2zM23 19h1v1h-1zM27 19h2v1h-2zM0 20h3v1h-3zM4 20h1v1h-1zM6 20h1v1h-1zM10 20h1v1h-1zM13 20h1v1h-1zM16 20h3v1h-3zM20 20h6v1h-6zM28 20h1v1h-1zM8 21h1v1h-1zM11 21h1v1h-1zM13 21h3v1h-3zM19 21h2v1h-2zM24 21h1v1h-1zM28 21h1v1h-1zM0 22h7v1h-7zM8 22h1v1h-1zM10 22h1v1h-1zM12 22h1v1h-1zM15 22h3v1h-3zM19 22h2v1h-2zM22 22h1v1h-1zM24 22h3v1h-3zM28 22h1v1h-1zM0 23h1v1h-1zM6 23h1v1h-1zM12 23h1v1h-1zM14 23h2v1h-2zM17 23h1v1h-1zM20 23h1v1h-1zM24 23h1v1h-1zM27 23h2v1h-2zM0 24h1v1h-1zM2 24h3v1h-3zM6 24h1v1h-1zM8 24h7v1h-7zM16 24h10v1h-10zM0 25h1v1h-1zM2 25h3v1h-3zM6 25h1v1h-1zM10 25h1v1h-1zM12 25h1v1h-1zM15 25h1v1h-1zM21 25h1v1h-1zM23 25h1v1h-1zM28 25h1v1h-1zM0 26h1v1h-1zM2 26h3v1h-3zM6 26h1v1h-1zM14 26h6v1h-6zM25 26h4v1h-4zM0 27h1v1h-1zM6 27h1v1h-1zM12 27h1v1h-1zM15 27h3v1h-3zM20 27h3v1h-3zM25 27h1v1h-1zM27 27h2v1h-2zM0 28h7v1h-7zM8 28h5v1h-5zM14 28h1v1h-1zM16 28h3v1h-3zM20 28h1v1h-1zM22 28h1v1h-1zM24 28h2v1h-2zM27 28h1v1h-1z" fill="currentColor" shape-rendering="crispEdges"/></g></svg>';

  // Wax seal — initials inside a serif circle. Customize the textPaths
  // (top/bottom band) and inner monogram for your name.
  var SEAL_SVG =
    '<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" class="wax-seal" viewBox="0 0 80 80" role="img" aria-label="Author seal">' +
      '<defs>' +
        '<style>' +
          '.seal-ring { stroke: currentColor; fill: none; stroke-width: 1.3; }' +
          '.seal-inner { stroke: currentColor; fill: none; stroke-width: 0.45; }' +
          '.seal-mark { fill: currentColor; stroke: none; }' +
          '.seal-mono { font-family: "EB Garamond", Georgia, serif; font-weight: 700; font-size: 14px; fill: currentColor; }' +
          '.seal-band { font-family: "Alegreya SC", "EB Garamond", Georgia, serif; font-size: 4.6px; letter-spacing: 0.22em; fill: currentColor; }' +
        '</style>' +
        '<path id="seal-top" d="M 11 40 A 29 29 0 0 1 69 40" />' +
        '<path id="seal-bottom" d="M 11 40 A 29 29 0 0 0 69 40" />' +
      '</defs>' +
      '<circle class="seal-ring" cx="40" cy="40" r="36" />' +
      '<circle class="seal-inner" cx="40" cy="40" r="33" />' +
      '<circle class="seal-inner" cx="40" cy="40" r="22" />' +
      '<text class="seal-band"><textPath href="#seal-top" startOffset="50%" text-anchor="middle">SVSHOVAN MAJHI</textPath></text>' +
      '<text class="seal-band"><textPath href="#seal-bottom" startOffset="50%" text-anchor="middle">· ANNO MMXXVI ·</textPath></text>' +
      // tetrahedral monogram mark (a nod to simplices) + Bengali signature
      '<g>' +
        '<polygon class="seal-mark" opacity="0.16" points="35,33 40,24 40,41" />' +
        '<polygon class="seal-mark" opacity="0.16" points="40,24 45,33 40,41" />' +
        '<g stroke="currentColor" fill="none" stroke-width="0.55">' +
          '<line x1="35" y1="33" x2="40" y2="24" /><line x1="40" y1="24" x2="45" y2="33" />' +
          '<line x1="35" y1="33" x2="40" y2="41" /><line x1="45" y1="33" x2="40" y2="41" />' +
          '<line x1="40" y1="24" x2="40" y2="41" /><line x1="35" y1="33" x2="45" y2="33" />' +
        '</g>' +
      '</g>' +
      '<text class="seal-mono" x="40" y="51" text-anchor="middle" style="font-family: \'Noto Serif Bengali\', \'Bengali Sangam MN\', \'Kalpurush\', serif; font-size: 12px;">সুশোভন</text>' +
    '</svg>';

  function inject() {
    var tb = document.querySelector('.quarto-title-block');
    if (!tb || tb.querySelector('.masthead')) return;

    var titleEl    = tb.querySelector('h1.title');
    var subtitleEl = tb.querySelector('.subtitle');
    var authorEl   = tb.querySelector('.quarto-title-author-name, .author');
    var dateEl     = tb.querySelector('p.date, .date');

    var author = authorEl ? authorEl.textContent.trim() : '';
    var date   = dateEl   ? dateEl.textContent.trim()   : '';

    var volBadge = document.createElement('div');
    volBadge.className = 'edition-badge title-volume';
    volBadge.innerHTML =
      '<span>' + GAZETTE.volume  + '</span>' +
      '<span>' + GAZETTE.issue   + '</span>' +
      '<span>' + GAZETTE.name    + '</span>' +
      '<span>' + GAZETTE.edition + '</span>';

    var seal = document.createElement('div');
    seal.className = 'title-seal';
    seal.setAttribute('aria-hidden', 'true');
    seal.innerHTML = SEAL_SVG;

    var masthead = document.createElement('header');
    masthead.className = 'masthead';

    var row = document.createElement('div');
    row.className = 'masthead-row';

    var left  = makePlate('landmark-plate left',  'I',   LEFT_PLATE_SVG);
    var right = makePlate('landmark-plate right qr-plate', 'III', RIGHT_PLATE_SVG, ARXIV_URL);

    var text = document.createElement('div');
    text.className = 'masthead-text';
    if (KICKER) {
      var kicker = document.createElement('p');
      kicker.className = 'masthead-kicker';
      kicker.textContent = KICKER;
      text.appendChild(kicker);
    }
    if (titleEl)    text.appendChild(titleEl);
    if (subtitleEl) text.appendChild(subtitleEl);

    if (COAUTHORS.length > 0) {
      var byline = document.createElement('p');
      byline.className = 'masthead-byline';
      var names = COAUTHORS.map(function (n) {
        return '<span class="byline-name">' + n + '</span>';
      }).join(' · ');
      byline.innerHTML = '<span class="byline-label">with</span> ' + names;
      text.appendChild(byline);
    }

    row.appendChild(left);
    row.appendChild(text);
    row.appendChild(right);
    masthead.appendChild(row);

    masthead.appendChild(makeEdition([
      author,
      EDITION_LINE.field,
      EDITION_LINE.venue,
      date,
    ]));

    var auths = tb.querySelector('.quarto-title-authors');
    if (auths)  auths.style.display  = 'none';
    if (dateEl) dateEl.style.display = 'none';

    tb.insertBefore(masthead, tb.firstChild);
    tb.insertBefore(volBadge, masthead);
    tb.appendChild(seal);

    var notes = document.createElement('aside');
    notes.className = 'notes';
    notes.innerHTML = TITLE_NOTES_HTML;
    tb.appendChild(notes);

    var quote = document.createElement('aside');
    quote.className = 'title-pullquote';
    quote.innerHTML =
      '<blockquote>' + PULLQUOTE.body + '</blockquote>' +
      '<div class="attribution">' + PULLQUOTE.attrib + '</div>';
    tb.appendChild(quote);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', inject);
  } else {
    inject();
  }
})();

// Toggle a "finis" class on .reveal while the colophon slide is showing, so the
// theme can drop the running footer and page number on the back page. Quarto
// strips data-state from headings, so we drive it from Reveal's slide events.
// (Quarto also keeps only the first line of include-after-body `text:`, so extra
// deck JS like this lives appended here rather than as a second <script>.)
(function () {
  function hook() {
    if (typeof Reveal === 'undefined' || !Reveal.on) { setTimeout(hook, 100); return; }
    function update() {
      var cur = Reveal.getCurrentSlide();
      var isColophon = !!(cur && cur.classList && cur.classList.contains('colophon'));
      var r = document.querySelector('.reveal');
      if (r) r.classList.toggle('finis', isColophon);
    }
    Reveal.on('slidechanged', update);
    Reveal.on('ready', update);
    update();
  }
  hook();
})();
