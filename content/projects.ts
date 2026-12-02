import type { Project } from './types'

/**
 * Proiectele, în ordinea afișării. Ca să adaugi unul: copiază un bloc, schimbă slug-ul
 * și pune imaginile în public/work/<slug>/. Ordinea din listă = ordinea de pe site.
 * Când modifici un proiect, schimbă-i și `updated` (data apare în sitemap).
 *
 * Toate proiectele sunt demonstrative (de prezentare), nu lucrări pentru clienți. Cifrele de mai jos
 * sunt măsurători tehnice din codul proiectelor. Nu adăuga cifre de business (vânzări, trafic, cereri).
 */
const demo = { kind: 'demo', kindLabel: { ro: 'Proiect demonstrativ', en: 'Demo project' } } as const
const personal = { kind: 'product', kindLabel: { ro: 'Proiect personal', en: 'Personal project' } } as const

export const projects: Project[] = [
  {
    slug: 'truck-wash',
    name: { ro: 'Spălătorie de camioane', en: 'Truck & fleet wash' },
    ...demo,
    year: '2026',
    updated: '2026-11-15',
    category: { ro: 'Website de prezentare', en: 'Business website' },
    services: {
      ro: ['Web design', 'Dezvoltare', 'Formulare și e-mail'],
      en: ['Web design', 'Development', 'Forms & email'],
    },
    tags: ['Next.js', 'TypeScript', 'Resend'],
    summary: {
      ro: 'Site pentru o spălătorie de camioane: serviciile, programul și o cerere de programare, toate ușor de folosit pe telefon.',
      en: 'A website for a truck wash: services, opening hours and a booking request, all easy to use on a phone.',
    },
    problem: {
      ro: 'Transportatorii caută de pe telefon, între două curse. Site-ul trebuia să arate repede serviciile și programul și să ducă la o programare sau la un apel.',
      en: 'Hauliers search on a phone, between runs. The site had to show the services and hours fast and lead to a booking or a call.',
    },
    highlights: {
      ro: [
        'Servicii explicate pe limba transportatorilor, de la spălare la contracte pentru firme',
        'Cerere de programare în câțiva pași, confirmată apoi telefonic',
        'Bară fixă cu „Sună acum” și WhatsApp pe orice telefon',
        'Video în prima pagină, redus de la 5,2 MB la 1,2 MB',
      ],
      en: [
        'Services explained in hauliers’ terms, from washing to company contracts',
        'A booking request in a few steps, then confirmed by phone',
        'A sticky “Call now” and WhatsApp bar on every phone',
        'A home page video cut from 5.2 MB to 1.2 MB',
      ],
    },
    accent: '#3B6FF0',
    cover: {
      src: '/work/truck-wash/desktop.jpg',
      width: 2160,
      height: 1350,
      frame: 'browser',
      alt: {
        ro: 'Prima pagină a site-ului: titlul „Spălătorie profesională pentru camioane și flote, în Pitești” peste un cadru video cu un camion în spălătorie.',
        en: 'Home page: the headline “Professional truck and fleet wash in Pitești” over a video frame of a truck inside the wash bay.',
      },
    },
    secondary: {
      src: '/work/truck-wash/mobile.png',
      width: 780,
      height: 1688,
      frame: 'phone',
      alt: {
        ro: 'Același site pe telefon, cu bara fixă „Sună acum” și „WhatsApp” în partea de jos.',
        en: 'The same site on a phone, with the sticky “Call now” and “WhatsApp” bar at the bottom.',
      },
    },
    // Site-ul nu e publicat, deci nu poate fi încorporat: capturi ale paginii principale, din build-ul de producție.
    preview: {
      mode: 'static',
      desktop: { src: '/work/truck-wash/page-desktop.jpg', width: 2160, height: 2420 },
      mobile: { src: '/work/truck-wash/page-mobile.jpg', width: 780, height: 4200 },
      alt: {
        ro: 'Pagina principală, de sus până jos: titlul „Spălătorie profesională pentru camioane și flote, în Pitești” peste un cadru video, apoi trei carduri (Servicii, Despre noi, Contact și program) și butoanele de programare și telefon.',
        en: 'The home page from top to bottom: the headline “Professional truck and fleet wash in Pitești” over a video frame, then three cards (Services, About us, Contact and hours) and the booking and phone buttons.',
      },
      note: {
        ro: 'Captură a paginii principale, fără subsol și fără butoanele fixe de pe ecran.',
        en: 'A capture of the home page, without the footer and the fixed on-screen buttons.',
      },
    },
    links: { live: null, repo: null },
    caseStudy: {
      context: {
        ro: 'Proiect demonstrativ: site-ul unei spălătorii pentru camioane și semiremorci, pentru transportatori din țară și din străinătate. Scopul: să explice serviciile și să primească cereri de programare. Datele de contact sunt de exemplu.',
        en: 'A demo project: the website of a wash for trucks and semi-trailers, for hauliers from Romania and abroad. The goal: explain the services and take booking requests. Contact details are sample data.',
      },
      challenge: {
        ro: 'Clienții caută în grabă, de obicei de pe telefon: ce servicii sunt, care e programul, cum fac o programare. Site-ul trebuia să răspundă repede, să meargă pe orice telefon și să nu piardă nicio cerere.',
        en: 'Customers search in a hurry, usually on a phone: which services there are, what the hours are, how to book. The site had to answer fast, work on any phone and never lose a request.',
      },
      objectives: {
        ro: [
          'Cerere de programare în câțiva pași, confirmată apoi telefonic',
          'Telefonul și WhatsApp la un deget distanță, pe orice ecran de mobil',
          'Video de fundal fără să încetinească pagina',
          'Formulare care ajung sigur în e-mailul firmei',
          'Accesibilitate după standardul WCAG 2.1 AA și formulare protejate',
        ],
        en: [
          'A booking request in a few steps, then confirmed by phone',
          'Phone and WhatsApp one tap away on every mobile screen',
          'A background video that does not slow the page down',
          'Forms that reliably reach the business inbox',
          'WCAG 2.1 AA accessibility and protected forms',
        ],
      },
      role: {
        ro: ['Structura paginilor și textele de interfață', 'Design vizual și componente', 'Dezvoltare Next.js + TypeScript', 'Rute API, validare, e-mail prin Resend', 'Teste automate și verificare în browser', 'Documentație de predare'],
        en: ['Page structure and interface copy', 'Visual design and components', 'Next.js + TypeScript development', 'API routes, validation, email via Resend', 'Automated tests and browser checks', 'Handover documentation'],
      },
      direction: {
        ro: 'Industrial și curat: alb, grafit și un singur albastru pentru butoane. Peste videoul din partea de sus stă un strat închis, ca textul să rămână ușor de citit (contrast de cel puțin 7,59:1).',
        en: 'Industrial and clean: white, graphite and a single blue for buttons. A dark layer over the top video keeps the text easy to read (contrast of 7.59:1 or better).',
      },
      process: [
        {
          title: { ro: 'Structură', en: 'Structure' },
          body: {
            ro: 'Cinci pagini și toate datele firmei într-un singur fișier. Programul sau telefonul se schimbă într-un singur loc.',
            en: 'Five pages, with every business detail in a single file. Hours or phone number change in one place.',
          },
        },
        {
          title: { ro: 'Design', en: 'Design' },
          body: {
            ro: 'Butoane ușor de apăsat cu degetul (minimum 44 px) și contrast verificat pentru fiecare pereche de culori.',
            en: 'Buttons easy to tap with a finger (44 px minimum) and contrast checked for every colour pair.',
          },
        },
        {
          title: { ro: 'Dezvoltare', en: 'Development' },
          body: {
            ro: 'Pagini generate dinainte, ca să se încarce repede; formularele au rute API pe server. Doar trei dependențe de producție: next, react și react-dom.',
            en: 'Pages generated ahead of time so they load fast; the forms have server-side API routes. Only three production dependencies: next, react and react-dom.',
          },
        },
        {
          title: { ro: 'Verificare', en: 'Verification' },
          body: {
            ro: 'Teste automate, inclusiv unul care trimite formularul către un server de e-mail fals. Plus o verificare în Chrome de la 320 la 1440 px: scroll orizontal, tastatură, consolă, LCP și CLS.',
            en: 'Automated tests, including one that sends the form to a fake email server. Plus a Chrome check from 320 to 1440 px: horizontal scroll, keyboard, console, LCP and CLS.',
          },
        },
      ],
      decisions: [
        {
          title: { ro: 'Videoul optimizat, nu eliminat', en: 'Optimise the video, don’t drop it' },
          body: {
            ro: 'Videoul sursă avea 5,2 MB. Acum are 1,2 MB pe desktop și 0,6 MB pe mobil și se încarcă după restul paginii. Nu pornește pentru cine economisește date sau a cerut mișcare redusă și are buton de pauză.',
            en: 'The source video was 5.2 MB. It now weighs 1.2 MB on desktop and 0.6 MB on mobile and loads after the rest of the page. It stays still on data saver or reduced motion, and has a pause button.',
          },
        },
        {
          title: { ro: 'Formulare protejate, fără biblioteci', en: 'Protected forms, no libraries' },
          body: {
            ro: 'Spamul e oprit fără CAPTCHA: un câmp ascuns prinde roboții, iar o limită de 5 trimiteri în 10 minute și verificarea originii opresc abuzurile. Aceeași validare rulează în browser și pe server, iar e-mailul pleacă prin Resend.',
            en: 'Spam is stopped without a CAPTCHA: a hidden field catches bots, and a 5-per-10-minutes limit plus an origin check stop abuse. The same validation runs in the browser and on the server, and email goes out through Resend.',
          },
        },
        {
          title: { ro: 'Mesaje sincere', en: 'Honest messages' },
          body: {
            ro: 'Dacă trimiterea pe e-mail nu e configurată, formularul spune asta și dă numărul de telefon. Nu scrie niciodată „Mesaj trimis” dacă cererea nu a plecat.',
            en: 'When email delivery is not configured, the form says so and gives the phone number. It never shows “Message sent” for a request that did not leave.',
          },
        },
        {
          title: { ro: 'Harta Google, doar la cerere', en: 'Google Maps on request only' },
          body: {
            ro: 'Pagina de contact nu face nicio cerere către Google până când vizitatorul apasă „Încarcă harta”. Site-ul nu folosește cookie-uri proprii sau pixeli de urmărire.',
            en: 'The contact page makes no request to Google until the visitor presses “Load map”. The site uses no first-party cookies or tracking pixels.',
          },
        },
      ],
      gallery: [
        {
          src: '/work/truck-wash/services.png',
          width: 2160,
          height: 1350,
          frame: 'browser',
          alt: { ro: 'Pagina Servicii: șase carduri, de la spălare exterioară la contracte B2B.', en: 'Services page: six cards, from exterior wash to B2B contracts.' },
          caption: { ro: 'Serviciile, explicate în limbajul flotelor.', en: 'Services, written in the language of fleets.' },
        },
        {
          src: '/work/truck-wash/footage-brushes.webp',
          width: 1280,
          height: 720,
          frame: 'none',
          alt: { ro: 'Periile de spălare în funcțiune, cadru din videoclipul de fundal.', en: 'Wash brushes in motion, a frame from the background video.' },
          caption: { ro: 'Un cadru din videoclipul de fundal, optimizat pentru web.', en: 'A frame from the background video, optimised for the web.' },
        },
        {
          src: '/work/truck-wash/booking.png',
          width: 2160,
          height: 1350,
          frame: 'browser',
          alt: { ro: 'Formularul de programare cu tip de vehicul, număr de vehicule, dată și interval orar.', en: 'Booking form with vehicle type, number of vehicles, date and time slot.' },
          caption: { ro: 'Programarea: trei pași clari și confirmare telefonică.', en: 'Booking: three clear steps and a confirmation call.' },
        },
        {
          src: '/work/truck-wash/mobile.png',
          width: 780,
          height: 1688,
          frame: 'phone',
          alt: { ro: 'Prima pagină pe telefon, cu bara de apel și WhatsApp.', en: 'Home page on a phone, with the call and WhatsApp bar.' },
          caption: { ro: 'Pe telefon, apelul e mereu la un deget distanță.', en: 'On mobile, the call button is always one tap away.' },
        },
      ],
      stack: ['Next.js 16 (App Router)', 'React 19', 'TypeScript', 'Resend API', 'CSS custom properties', 'Node test runner', 'Chrome DevTools Protocol'],
      outcomes: {
        ro: [
          'Video de fundal: 5,2 MB → 1,2 MB pe desktop și 0,6 MB pe mobil',
          'Cea mai mare imagine din site: 76 KB',
          '3 dependențe de producție și 0 vulnerabilități la npm audit',
          'Verificat automat la lățimi între 320 și 1440 px',
        ],
        en: [
          'Background video: 5.2 MB → 1.2 MB on desktop and 0.6 MB on mobile',
          'Largest image on the site: 76 KB',
          '3 production dependencies and 0 vulnerabilities in npm audit',
          'Automatically checked at widths from 320 to 1440 px',
        ],
      },
      outcomesNote: {
        ro: 'Cifrele de mai sus sunt măsurători tehnice ale proiectului demonstrativ, nu rezultate de business.',
        en: 'The figures above are technical measurements of the demo project, not business results.',
      },
    },
  },
  {
    slug: 'barbershop',
    name: { ro: 'Briciul — Frizerie', en: 'Briciul — Barbershop' },
    ...demo,
    year: '2026',
    updated: '2026-11-15',
    category: { ro: 'Website pentru servicii locale', en: 'Local business website' },
    services: {
      ro: ['Web design', 'Front-end', 'Animație'],
      en: ['Web design', 'Front-end', 'Motion'],
    },
    tags: ['Next.js', 'React', 'Motion', 'SVG'],
    summary: {
      ro: 'Site pentru o frizerie: clientul alege serviciile, vede prețul și durata și primește mesajul de programare gata scris pentru WhatsApp.',
      en: 'A website for a barbershop: customers pick services, see the price and time, and get a booking message ready to send on WhatsApp.',
    },
    problem: {
      ro: 'Frizeria ia programări la telefon și pe WhatsApp, fără un sistem de rezervări plătit lunar. Site-ul trebuia să ducă la un mesaj complet: servicii, preț, durată, zi și oră.',
      en: 'The barbershop takes bookings by phone and WhatsApp, with no monthly-paid booking system. The site had to lead to a complete message: services, price, duration, day and time.',
    },
    highlights: {
      ro: [
        'Alegi serviciile și vezi pe loc prețul și durata',
        'Mesaj de programare pregătit automat pentru WhatsApp',
        'Programul afișat pe loc: deschis acum sau când se deschide',
        'Design personalizat, gândit întâi pentru telefon',
      ],
      en: [
        'Pick services and see the price and duration instantly',
        'A booking message prepared automatically for WhatsApp',
        'Opening hours shown live: open now, or when it opens next',
        'A custom design, built for the phone first',
      ],
    },
    accent: '#7A1F1F',
    cover: {
      src: '/work/barbershop/desktop.jpg',
      width: 2160,
      height: 1350,
      frame: 'browser',
      alt: {
        ro: 'Prima pagină a demo-ului Briciul: titlul „Tunsoare bună, fără grabă și fără coadă.” lângă un stâlp de frizerie desenat într-o vitrină arcuită.',
        en: 'Home page of the Briciul demo: the headline “A good haircut, unhurried and without the queue” next to a barber pole drawn inside an arched window.',
      },
    },
    secondary: {
      src: '/work/barbershop/mobile.jpg',
      width: 780,
      height: 1688,
      frame: 'phone',
      alt: { ro: 'Demo-ul pe telefon, cu bara fixă „Sună” și „Programează-te”.', en: 'The demo on a phone, with the sticky “Call” and “Book” bar.' },
    },
    preview: { mode: 'live', src: '/demo/frizerie' },
    links: { live: '/demo/frizerie', repo: null },
    caseStudy: {
      context: {
        ro: 'Proiect demonstrativ: site-ul unei frizerii fictive, „Briciul”. Numele, adresa, telefonul, echipa și prețurile sunt de exemplu. Demo-ul se poate deschide și folosi direct din portofoliu.',
        en: 'A demo project: the website of a fictional barbershop, “Briciul”. The name, address, phone, team and prices are sample data. The demo can be opened and used straight from the portfolio.',
      },
      challenge: {
        ro: 'O frizerie mică nu are nevoie de un sistem de rezervări cu abonament. Are nevoie ca mesajul clientului să vină complet: ce servicii, cât costă, cât durează, în ce zi și la ce oră.',
        en: 'A small barbershop doesn’t need a subscription booking system. It needs the customer’s message to arrive complete: which services, what it costs, how long it takes, which day and when.',
      },
      objectives: {
        ro: [
          'Programare fără formular: totul se alege din lista de prețuri',
          'Totalul și durata, vizibile înainte de a scrie salonului',
          'Program și „Deschis acum” corecte, în ora României',
          'O identitate puternică fără nicio fotografie',
          'Apel și programare la un deget distanță pe telefon',
        ],
        en: [
          'Booking without a form: everything is chosen from the price list',
          'Total and duration visible before contacting the salon',
          'Correct opening hours and “Open now”, in Romanian time',
          'A strong identity without a single photograph',
          'Call and booking one tap away on mobile',
        ],
      },
      role: {
        ro: ['Concept și identitate vizuală', 'Design de interfață, desktop și mobil', 'Ilustrația SVG a stâlpului de frizerie', 'Front-end Next.js + React', 'Configuratorul de programare', 'Animație și accesibilitate'],
        en: ['Concept and visual identity', 'Interface design, desktop and mobile', 'SVG barber pole illustration', 'Next.js + React front-end', 'The booking builder', 'Animation and accessibility'],
      },
      direction: {
        ro: 'Frizerie clasică, în culori calde: fildeș, espresso, vișiniu și alamă. În locul fotografiilor, un stâlp de frizerie desenat în SVG, cu dungi care urcă la nesfârșit. Fonturi: Fraunces pentru titluri și prețuri, Archivo îngustat pentru etichete.',
        en: 'A classic barbershop in warm colours: ivory, espresso, oxblood and brass. Instead of photography, an SVG barber pole with stripes rising endlessly. Type: Fraunces for headlines and prices, condensed Archivo for labels.',
      },
      process: [
        {
          title: { ro: 'Întrebările clientului', en: 'The customer’s questions' },
          body: {
            ro: 'Pagina urmează ordinea în care se gândește un client nou: cât costă, când pot veni, cine mă tunde, unde e salonul.',
            en: 'The page follows a new customer’s train of thought: what does it cost, when can I come, who cuts my hair, where is it.',
          },
        },
        {
          title: { ro: 'Identitate fără poze', en: 'Identity without photos' },
          body: {
            ro: 'Un salon nou rareori are fotografii bune. Identitatea vine din tipografie, culoare și o singură ilustrație memorabilă.',
            en: 'A new salon rarely has good photography. The identity comes from type, colour and a single memorable illustration.',
          },
        },
        {
          title: { ro: 'Configuratorul', en: 'The booking builder' },
          body: {
            ro: 'Lista de prețuri e chiar interfața de programare. Fiecare alegere actualizează totalul, durata și mesajul.',
            en: 'The price list is the booking interface. Every choice updates the total, the duration and the message.',
          },
        },
        {
          title: { ro: 'Mobil întâi', en: 'Mobile first' },
          body: {
            ro: 'Pe telefon, „Sună” și „Programează-te” stau fixe jos, deasupra barei de gesturi, iar rezumatul urmează lista.',
            en: 'On phones, “Call” and “Book” stay fixed at the bottom, above the gesture bar, and the summary follows the list.',
          },
        },
      ],
      decisions: [
        {
          title: { ro: 'Lista de prețuri scrie mesajul', en: 'The price list writes the message' },
          body: {
            ro: 'Grupurile au reguli: un singur tip de tuns, un singur serviciu de barbă, oricâte extra. Mesajul conține serviciile, totalul, durata, ziua și intervalul, gata de trimis.',
            en: 'Groups have rules: one haircut, one beard service, any number of extras. The message contains the services, total, duration, day and time slot, ready to send.',
          },
        },
        {
          title: { ro: 'Demo onest', en: 'An honest demo' },
          body: {
            ro: 'Pe un site real, butonul ar deschide WhatsApp. Aici mesajul apare într-o fereastră și se poate copia, dar nu se trimite. Banda de sus spune clar că datele sunt de exemplu.',
            en: 'On a real site, the button would open WhatsApp. Here the message appears in a dialog and can be copied, but nothing is sent. The top banner states clearly that the data is sample data.',
          },
        },
        {
          title: { ro: 'Ora României, oriunde', en: 'Romanian time, anywhere' },
          body: {
            ro: '„Deschis acum”, ziua de azi din program și zilele libere se calculează după ora României (Europe/Bucharest), direct în browser. Așa, serverul și pagina nu se contrazic.',
            en: '“Open now”, today’s row in the hours and the bookable days are calculated in Romanian time (Europe/Bucharest), in the browser. That way server and page never disagree.',
          },
        },
        {
          title: { ro: 'Mișcare cu măsură', en: 'Motion in moderation' },
          body: {
            ro: 'Titlul apare rând cu rând, dungile stâlpului urcă, iar banda de servicii curge. La setarea „mișcare redusă”, totul stă pe loc.',
            en: 'The headline rises line by line, the pole’s stripes climb and the services band scrolls. With reduced motion enabled, everything stays still.',
          },
        },
      ],
      gallery: [
        {
          src: '/work/barbershop/booking.jpg',
          width: 2160,
          height: 1350,
          frame: 'browser',
          alt: { ro: 'Configuratorul: servicii bifate, totalul de 125 lei, ziua și intervalul alese.', en: 'The booking builder: ticked services, a 125 lei total, the chosen day and time slot.' },
          caption: { ro: 'Bifezi, vezi totalul și durata, alegi când vii.', en: 'Tick, see the total and duration, choose when to come.' },
        },
        {
          src: '/work/barbershop/message.jpg',
          width: 2160,
          height: 1350,
          frame: 'browser',
          alt: { ro: 'Dialogul cu mesajul de programare generat pentru WhatsApp.', en: 'The dialog with the generated WhatsApp booking message.' },
          caption: { ro: 'Mesajul se scrie singur. În demo, doar se afișează.', en: 'The message writes itself. In the demo, it is only displayed.' },
        },
        {
          src: '/work/barbershop/mobile-booking.jpg',
          width: 780,
          height: 1688,
          frame: 'phone',
          alt: { ro: 'Rezumatul programării pe telefon.', en: 'The booking summary on a phone.' },
          caption: { ro: 'Pe telefon, rezumatul urmează lista.', en: 'On mobile, the summary follows the list.' },
        },
        {
          src: '/work/barbershop/mobile.jpg',
          width: 780,
          height: 1688,
          frame: 'phone',
          alt: { ro: 'Prima pagină pe telefon.', en: 'The home page on a phone.' },
          caption: { ro: 'Apel și programare, mereu la îndemână.', en: 'Call and book, always within reach.' },
        },
      ],
      stack: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS 4', 'Motion', 'SVG', 'Intl API'],
      outcomes: {
        ro: [
          '0 fotografii: identitatea e construită din tipografie, culoare și SVG',
          'Pagina e generată static; doar configuratorul și ora rulează în browser',
          'Program și disponibilitate calculate în fusul orar al României',
          'Variantă completă pentru „mișcare redusă” și navigare din tastatură',
        ],
        en: [
          '0 photographs: the identity is built from type, colour and SVG',
          'The page is statically generated; only the builder and the clock run in the browser',
          'Opening hours and availability calculated in Romanian time',
          'A complete reduced-motion variant and full keyboard navigation',
        ],
      },
      outcomesNote: {
        ro: 'Deschide demo-ul și încearcă programarea: nimic nu se trimite.',
        en: 'Open the demo and try booking: nothing is sent.',
      },
    },
  },
  {
    slug: 'codesprint',
    name: { ro: 'CodeSprint', en: 'CodeSprint' },
    ...personal,
    year: '2026',
    updated: '2026-11-15',
    category: { ro: 'Aplicație educațională', en: 'Educational app' },
    services: {
      ro: ['Design de produs', 'Dezvoltare', 'Backend'],
      en: ['Product design', 'Development', 'Backend'],
    },
    tags: ['React Native', 'Expo', 'Supabase'],
    summary: {
      ro: 'Aplicație pentru învățat Python: lecții de câteva minute, exerciții verificate și progres salvat în cont.',
      en: 'An app for learning Python: lessons of a few minutes, checked exercises and progress saved to an account.',
    },
    problem: {
      ro: 'O aplicație de învățat trebuie să fie corectă și să te facă să revii zilnic. Scopul: un produs complet, cu bază de date și teste, nu doar câteva ecrane.',
      en: 'A learning app has to be correct and bring you back every day. The goal: a complete product, with a database and tests, not just a few screens.',
    },
    highlights: {
      ro: [
        'Lecții de câteva minute, cu exemple de cod',
        'Exerciții cu verificarea răspunsurilor',
        'XP, serii zilnice și clasamente calculate pe server, fără trișat',
        'Mod invitat, cu progresul păstrat la crearea contului',
      ],
      en: [
        'Lessons of a few minutes, with code examples',
        'Exercises with answer checking',
        'XP, daily streaks and leaderboards calculated on the server, so no cheating',
        'Guest mode that keeps progress when an account is created',
      ],
    },
    accent: '#8B7CF6',
    cover: {
      src: '/work/codesprint/lesson.png',
      width: 1080,
      height: 2400,
      frame: 'phone',
      alt: {
        ro: 'Ecranul unei lecții: „Three more ways to do arithmetic”, cu cod Python și blocul Output.',
        en: 'A lesson screen: “Three more ways to do arithmetic”, with Python code and its Output block.',
      },
    },
    secondary: {
      src: '/work/codesprint/home.png',
      width: 1080,
      height: 2400,
      frame: 'phone',
      alt: { ro: 'Ecranul principal al aplicației.', en: 'The app’s home screen.' },
    },
    links: { live: null, repo: null },
    caseStudy: {
      context: {
        ro: 'Proiect personal: o aplicație mobilă făcută cap-coadă, de la specificație la backend și teste. „CodeSprint” este un nume de lucru.',
        en: 'A personal project: a mobile app built end to end, from specification to backend and tests. “CodeSprint” is a working name.',
      },
      challenge: {
        ro: 'O singură lecție cu un rezultat greșit strică încrederea. Aplicația trebuia să fie corectă, să motiveze zilnic fără să poată fi trișată și să respecte regulile pentru minori.',
        en: 'A single lesson with the wrong output destroys trust. The app had to be correct, motivate daily without being cheatable, and respect the rules for underage users.',
      },
      objectives: {
        ro: ['Lecții de câteva minute, gândite pentru telefon', 'Conținut corect, verificat automat', 'XP și clasamente care nu pot fi falsificate din aplicație', 'Mod invitat, cu progresul păstrat la crearea contului', 'Protecții pentru minori, impuse de baza de date'],
        en: ['Lessons of a few minutes, designed for the phone', 'Correct content, verified automatically', 'XP and leaderboards that cannot be faked from the app', 'Guest mode that keeps progress when an account is created', 'Minor protections, enforced by the database'],
      },
      role: {
        ro: ['Specificație și arhitectură', 'Design de interfață, temă light și dark', 'Aplicația React Native + Expo', 'Backend Supabase: tabele, politici, funcții', 'Pipeline de conținut', 'Teste unitare, pgTAP și E2E'],
        en: ['Specification and architecture', 'Interface design, light and dark themes', 'React Native + Expo app', 'Supabase backend: tables, policies, functions', 'Content pipeline', 'Unit, pgTAP and E2E tests'],
      },
      direction: {
        ro: 'Dark-first, în mov și indigo, cu cod monospaced și blocuri „Output” care arată exact ce afișează programul. Fiecare ecran are o singură idee.',
        en: 'Dark-first, in violet and indigo, with monospaced code and “Output” blocks that show exactly what the program prints. Every screen carries one idea.',
      },
      process: [
        {
          title: { ro: 'Specificație', en: 'Specification' },
          body: {
            ro: 'Un document unic cu scopul, fazele și regulile, iar fiecare fază se închide doar cu testele trecute.',
            en: 'A single source-of-truth document with scope, phases and rules; each phase closes only when its tests pass.',
          },
        },
        {
          title: { ro: 'Interfață', en: 'Interface' },
          body: {
            ro: 'Ecrane mici și clare: lecție, feedback, hartă de învățare, progres. Temele light și dark au fost gândite de la început.',
            en: 'Small, clear screens: lesson, feedback, learning map, progress. Light and dark themes were designed from day one.',
          },
        },
        {
          title: { ro: 'Backend', en: 'Backend' },
          body: {
            ro: 'Postgres pe Supabase, cu politici pe rânduri și funcții care sunt singurul drum prin care se scrie progresul.',
            en: 'Postgres on Supabase, with row-level policies and functions that are the only path through which progress is written.',
          },
        },
        {
          title: { ro: 'Lansare', en: 'Release' },
          body: {
            ro: 'Trei variante ale aplicației, instalabile în paralel, capturi pentru magazine generate din aplicație și actualizări OTA (fără reinstalare) pentru corecturi.',
            en: 'Three app variants installable side by side, store screenshots generated from the app itself and OTA updates (no reinstall) for fixes.',
          },
        },
      ],
      decisions: [
        {
          title: { ro: 'Lecțiile sunt cod și sunt rulate', en: 'Lessons are code, and they run' },
          body: {
            ro: 'Lecțiile sunt fișiere YAML, revizuite ca orice cod. În CI, fiecare exemplu rulează pe Python 3.12 și 3.14 și e comparat cu ce scrie în lecție. Dacă lecția spune 24 și programul afișează 25, build-ul se oprește.',
            en: 'Lessons are YAML files, reviewed like any code. In CI, every snippet runs on Python 3.12 and 3.14 and is compared with what the lesson says. If the lesson says 24 and the program prints 25, the build fails.',
          },
        },
        {
          title: { ro: 'Progresul se scrie doar pe server', en: 'Progress is written only on the server' },
          body: {
            ro: 'Aplicația nu își poate da singură puncte: XP-ul se scrie doar din funcții Postgres, într-un registru append-only. Răspunsurile corecte nu ies niciodată din baza de date.',
            en: 'The app can’t award itself points: XP is written only by Postgres functions, into an append-only ledger. Answer keys never leave the database.',
          },
        },
        {
          title: { ro: 'Invitat, fără pierderi', en: 'Guests lose nothing' },
          body: {
            ro: 'Contul de invitat se creează doar când utilizatorul alege „continuă ca invitat”, nu la pornire. Adăugarea unui e-mail păstrează același cont, cu tot progresul.',
            en: 'A guest account is created only when the user taps “continue as guest”, never on launch. Adding an email keeps the same account and all progress.',
          },
        },
        {
          title: { ro: 'Protecția minorilor, impusă de baza de date', en: 'Minor protection, enforced by the database' },
          body: {
            ro: 'Sub 13 ani, contul e șters, nu doar blocat. Sub 16 ani, baza de date dezactivează analiza, ascunde clasamentul și impune reclame nepersonalizate, orice ar trimite aplicația.',
            en: 'Under 13, the account is deleted, not just blocked. Under 16, the database turns analytics off, hides the leaderboard and forces non-personalised ads, whatever the app sends.',
          },
        },
      ],
      gallery: [
        {
          src: '/work/codesprint/home.png',
          width: 1080,
          height: 2400,
          frame: 'phone',
          alt: { ro: 'Ecranul principal.', en: 'Home screen.' },
          caption: { ro: 'Acasă: obiectivul zilei, dintr-o privire.', en: 'Home: today’s goal at a glance.' },
        },
        {
          src: '/work/codesprint/feedback.png',
          width: 1080,
          height: 2400,
          frame: 'phone',
          alt: { ro: 'Ecranul de feedback după un răspuns.', en: 'Feedback screen after an answer.' },
          caption: { ro: 'Feedback imediat, cu explicație.', en: 'Instant feedback, with an explanation.' },
        },
        {
          src: '/work/codesprint/learn.png',
          width: 1080,
          height: 2400,
          frame: 'phone',
          alt: { ro: 'Harta de învățare, cu modulele cursului.', en: 'Learning map with the course modules.' },
          caption: { ro: 'Harta de învățare.', en: 'The learning map.' },
        },
        {
          src: '/work/codesprint/progress.png',
          width: 1080,
          height: 2400,
          frame: 'phone',
          alt: { ro: 'Ecranul de progres.', en: 'Progress screen.' },
          caption: { ro: 'Progres calculat pe server.', en: 'Progress, calculated on the server.' },
        },
      ],
      stack: ['React Native', 'Expo (EAS)', 'TypeScript', 'Supabase (Postgres, Auth, Edge Functions)', 'TanStack Query', 'Zustand', 'Jest', 'pgTAP', 'Maestro'],
      outcomes: {
        ro: [
          'Construită în 22 de faze, fiecare închisă doar cu testele trecute',
          'Fiecare fragment de cod din lecții rulează în CI pe Python 3.12 și 3.14',
          'Suită E2E pe dispozitiv pentru fluxurile cheie: onboarding, plăți, export și ștergerea contului',
          'SDK-urile externe stau doar în src/services, regulă verificată de ESLint și de un test',
        ],
        en: [
          'Built in 22 phases, each closed only once its tests passed',
          'Every code snippet in the lessons runs in CI on Python 3.12 and 3.14',
          'On-device E2E suite for key flows: onboarding, purchases, data export and account deletion',
          'Third-party SDKs live only in src/services, a rule enforced by ESLint and a test',
        ],
      },
    },
  },
  {
    slug: 'studynote',
    name: { ro: 'StudyNote', en: 'StudyNote' },
    ...personal,
    year: '2026',
    updated: '2026-12-02',
    category: { ro: 'Aplicație iPad și iPhone', en: 'iPad and iPhone app' },
    services: {
      ro: ['Design de produs', 'Design de interfață', 'Dezvoltare iOS'],
      en: ['Product design', 'Interface design', 'iOS development'],
    },
    tags: ['Swift', 'SwiftUI', 'PencilKit'],
    summary: {
      ro: 'Aplicație de notițe de mână pentru studenți: caiete pe materii, scris cu Apple Pencil, PDF-uri adnotate și căutare în scrisul de mână.',
      en: 'A handwritten-notes app for students: notebooks by subject, Apple Pencil writing, annotated PDFs and search inside handwriting.',
    },
    problem: {
      ro: 'Studenții scriu de mână la curs, dar apoi nu mai găsesc nimic. Scopul: o aplicație calmă, în care scrisul e în centru, iar notițele și cursurile PDF se pot căuta.',
      en: 'Students write by hand in class, then can’t find anything again. The goal: a calm app with the writing at the centre, where notes and PDF slides are searchable.',
    },
    highlights: {
      ro: [
        'Scris cu Apple Pencil pe pagini A4, cu salvare automată',
        'Import PDF, adnotare și export, cu originalul neschimbat',
        'Căutare în titluri, text PDF și scris de mână, cu OCR pe dispozitiv',
        'Mod examen: benzi care ascund răspunsurile, pentru repetare',
      ],
      en: [
        'Apple Pencil writing on A4 pages, saved automatically',
        'PDF import, annotation and export, with the original untouched',
        'Search across titles, PDF text and handwriting, with on-device OCR',
        'Exam mode: tapes that hide the answers, for revision',
      ],
    },
    accent: '#6C63FF',
    cover: {
      src: '/work/studynote/iphone-editor.png',
      width: 1179,
      height: 2556,
      frame: 'phone',
      alt: {
        ro: 'Ecranul editorului pe iPhone (design Figma): o pagină cu liniatură, notițe scrise de mână despre limita unei funcții și un grafic.',
        en: 'The iPhone editor screen (Figma design): a ruled page with handwritten notes on the limit of a function and a graph.',
      },
    },
    secondary: {
      src: '/work/studynote/iphone-library.png',
      width: 1179,
      height: 2556,
      frame: 'phone',
      alt: {
        ro: 'Biblioteca pe iPhone (design Figma): caiete recente și materii.',
        en: 'The iPhone library (Figma design): recent notebooks and subjects.',
      },
    },
    links: { live: null, repo: null },
    caseStudy: {
      context: {
        ro: 'Proiect personal, în dezvoltare: o aplicație nativă pentru iPad și iPhone, făcută cap-coadă, de la specificație și design la cod și teste. Imaginile de aici sunt ecranele din designul Figma; aplicația rulează deja pe iPad.',
        en: 'A personal project, in development: a native iPad and iPhone app built end to end, from specification and design to code and tests. The images here are the Figma design screens; the app already runs on iPad.',
      },
      challenge: {
        ro: 'Scrisul de mână trebuie să fie instant și să nu se piardă niciodată, iar căutarea trebuie să meargă și în română, deși recunoașterea textului de pe iPhone nu are limba română.',
        en: 'Handwriting has to feel instant and never be lost, and search has to work in Romanian too, even though the iPhone’s text recognition has no Romanian.',
      },
      objectives: {
        ro: ['Scris fluid cu Apple Pencil, cu salvare automată', 'Organizare pe materii și caiete, cu Coș', 'PDF-uri importate, adnotate și exportate', 'Căutare în tot: titluri, text PDF, scris de mână', 'Design propriu, cu temă light și dark'],
        en: ['Fluid Apple Pencil writing with automatic saving', 'Organisation by subject and notebook, with a Trash', 'PDFs imported, annotated and exported', 'Search everything: titles, PDF text, handwriting', 'Its own design, with light and dark themes'],
      },
      role: {
        ro: ['Specificație și arhitectură', 'Design system și ecrane în Figma (iPad + iPhone)', 'Aplicația în SwiftUI și PencilKit', 'Formatul documentelor și salvarea sigură', 'Căutare și OCR pe dispozitiv', 'Abonament cu StoreKit 2', 'Teste și CI pe Windows și macOS'],
        en: ['Specification and architecture', 'Design system and screens in Figma (iPad + iPhone)', 'The SwiftUI and PencilKit app', 'Document format and safe saving', 'On-device search and OCR', 'Subscription with StoreKit 2', 'Tests and CI on Windows and macOS'],
      },
      direction: {
        ro: '„Studio de studiu”: calm, editorial, cu pagina și scrisul în centru. Ivory cald, navy și un indigo electric ca accent; în dark mode pagina rămâne ivory, ca hârtia.',
        en: 'A “study studio”: calm, editorial, with the page and the writing at the centre. Warm ivory, navy and an electric indigo accent; in dark mode the page stays ivory, like paper.',
      },
      process: [
        {
          title: { ro: 'Specificație', en: 'Specification' },
          body: {
            ro: 'Documente pentru produs, editor, sincronizare, căutare și monetizare, înainte de cod. Fiecare etapă are criterii clare de test.',
            en: 'Documents for the product, editor, sync, search and monetisation, before any code. Each stage has clear test criteria.',
          },
        },
        {
          title: { ro: 'Design', en: 'Design' },
          body: {
            ro: 'Design system în Figma (culori, tipografie, componente) și ecrane pentru iPad și iPhone, în light și dark, legate într-un prototip interactiv.',
            en: 'A design system in Figma (colour, type, components) and screens for iPad and iPhone, in light and dark, linked into an interactive prototype.',
          },
        },
        {
          title: { ro: 'Nucleu testat', en: 'Tested core' },
          body: {
            ro: 'Regulile aplicației stau într-un pachet Swift separat, scris și testat pe Windows: formatul documentelor, Coșul, căutarea, limitele planului gratuit.',
            en: 'The app’s rules live in a separate Swift package, written and tested on Windows: the document format, the Trash, search, the free-plan limits.',
          },
        },
        {
          title: { ro: 'Aplicația', en: 'The app' },
          body: {
            ro: 'Interfața în SwiftUI, scrisul în PencilKit, PDF-urile prin PDFKit și OCR-ul prin Vision, toate pe dispozitiv. Testată pe un iPad real.',
            en: 'The interface in SwiftUI, writing in PencilKit, PDFs through PDFKit and OCR through Vision, all on device. Tested on a real iPad.',
          },
        },
      ],
      decisions: [
        {
          title: { ro: 'Salvarea nu strică niciodată originalul', en: 'Saving never damages the original' },
          body: {
            ro: 'Un document se scrie întâi separat și înlocuiește versiunea veche doar dacă scrierea a reușit. Un fișier corupt se păstrează ca backup, nu se șterge.',
            en: 'A document is written separately first and replaces the old version only if the write succeeded. A corrupt file is kept as a backup, never deleted.',
          },
        },
        {
          title: { ro: 'Căutare în română fără OCR în română', en: 'Romanian search without Romanian OCR' },
          body: {
            ro: 'Recunoașterea textului de pe iPhone nu are română, așa că indexul păstrează și variantele alternative, iar căutarea ignoră diacriticele și acceptă potriviri aproximative doar pentru scrisul de mână.',
            en: 'The iPhone’s text recognition has no Romanian, so the index also keeps alternative readings, and search ignores diacritics and accepts fuzzy matches only for handwriting.',
          },
        },
        {
          title: { ro: 'PDF-ul original rămâne neatins', en: 'The original PDF stays untouched' },
          body: {
            ro: 'Cerneala stă într-un strat separat peste pagini. Exportul combină cele două doar în fișierul nou.',
            en: 'Ink lives in a separate layer over the pages. Export combines the two only in the new file.',
          },
        },
        {
          title: { ro: 'Plan gratuit care nu blochează notițele', en: 'A free plan that never locks your notes' },
          body: {
            ro: 'Planul gratuit are 3 caiete sau PDF-uri active. Limita se aplică doar la crearea unui document nou: ce ai deja se deschide și se editează mereu.',
            en: 'The free plan allows 3 active notebooks or PDFs. The limit applies only when creating something new: what you already have always opens and stays editable.',
          },
        },
      ],
      gallery: [
        {
          src: '/work/studynote/ipad-editor.png',
          width: 2388,
          height: 1668,
          frame: 'tablet',
          alt: { ro: 'Editorul pe iPad (design Figma), cu miniaturile paginilor și bara de instrumente.', en: 'The iPad editor (Figma design), with page thumbnails and the toolbar.' },
          caption: { ro: 'Editorul pe iPad: pagina în centru, instrumentele sus.', en: 'The iPad editor: the page in the centre, tools on top.' },
        },
        {
          src: '/work/studynote/ipad-pdf.png',
          width: 2388,
          height: 1668,
          frame: 'tablet',
          alt: { ro: 'Un curs PDF adnotat cu cerneală pe iPad (design Figma).', en: 'A PDF lecture annotated with ink on iPad (Figma design).' },
          caption: { ro: 'PDF adnotat: cerneala peste pagina originală.', en: 'Annotated PDF: ink over the original page.' },
        },
        {
          src: '/work/studynote/ipad-exam.png',
          width: 2388,
          height: 1668,
          frame: 'tablet',
          alt: { ro: 'Modul examen pe iPad (design Figma): benzi care ascund părți din notițe.', en: 'Exam mode on iPad (Figma design): tapes hiding parts of the notes.' },
          caption: { ro: 'Mod examen: atingi banda ca să vezi răspunsul.', en: 'Exam mode: tap a tape to reveal the answer.' },
        },
        {
          src: '/work/studynote/ipad-library-dark.png',
          width: 2388,
          height: 1668,
          frame: 'tablet',
          alt: { ro: 'Biblioteca pe iPad în tema întunecată (design Figma).', en: 'The iPad library in the dark theme (Figma design).' },
          caption: { ro: 'Biblioteca, în dark mode.', en: 'The library, in dark mode.' },
        },
        {
          src: '/work/studynote/iphone-search.png',
          width: 1179,
          height: 2556,
          frame: 'phone',
          alt: { ro: 'Căutarea pe iPhone (design Figma), cu rezultate din titluri, PDF și scris de mână.', en: 'Search on iPhone (Figma design), with results from titles, PDFs and handwriting.' },
          caption: { ro: 'Căutare și în scrisul de mână.', en: 'Search inside handwriting too.' },
        },
        {
          src: '/work/studynote/iphone-library.png',
          width: 1179,
          height: 2556,
          frame: 'phone',
          alt: { ro: 'Biblioteca pe iPhone (design Figma).', en: 'The library on iPhone (Figma design).' },
          caption: { ro: 'Pe iPhone: bară de file și liste grupate.', en: 'On iPhone: a tab bar and grouped lists.' },
        },
      ],
      stack: ['Swift', 'SwiftUI', 'PencilKit', 'PDFKit', 'Vision (OCR)', 'StoreKit 2', 'Swift Package Manager', 'XCTest', 'GitHub Actions', 'Figma'],
      outcomes: {
        ro: [
          '174 de teste automate pentru nucleul aplicației, rulate la fiecare modificare pe Windows și macOS',
          'Fiecare modificare compilează aplicația iOS în CI înainte să intre în cod',
          'OCR și căutare pe dispozitiv: notițele nu pleacă pe niciun server',
          'Design complet în Figma pentru iPad și iPhone, în light și dark, cu prototip interactiv',
        ],
        en: [
          '174 automated tests for the app’s core, run on every change on Windows and macOS',
          'Every change builds the iOS app in CI before it is merged',
          'On-device OCR and search: notes never leave the device',
          'A complete Figma design for iPad and iPhone, in light and dark, with an interactive prototype',
        ],
      },
      outcomesNote: {
        ro: 'Aplicația e în dezvoltare și nu e încă în App Store. Imaginile sunt ecranele din design; capturile din aplicație vin la lansare.',
        en: 'The app is in development and not yet on the App Store. The images are the design screens; app screenshots will follow at launch.',
      },
    },
  },
]

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug)
}

export function getAdjacent(slug: string) {
  const i = projects.findIndex((p) => p.slug === slug)
  const n = projects.length
  return { prev: projects[(i - 1 + n) % n], next: projects[(i + 1) % n] }
}
