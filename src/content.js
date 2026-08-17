/* ============================================================
   Centre Dentaire Messnana — content & translations
   Single source of truth. `node build.js` renders fr / en / ar.
   ============================================================ */

/* ---- Practice facts (verified from public listings) ----------
   Sources: med.tn, telecontact, Instagram @centre.dentaire.messnana
   ITEMS MARKED "confirm" MUST BE VALIDATED WITH THE CLIENT.
   ------------------------------------------------------------- */
const CFG = {
  brand: 'Centre Dentaire Messnana',
  short: 'CDM',
  doctor: 'Dr. Nafie Fadoua',
  years: 24,
  // Landline + mobile (mobile = WhatsApp)
  tel1: { href: '+212539363846', label: '05 39 36 38 46' },
  tel2: { href: '+212665062844', label: '06 65 06 28 44' },
  whatsapp: '212665062844',
  email: 'contact@centredentairemessnana.ma',           // confirm
  site: 'https://centredentairemessnana.ma',            // confirm (used for hreflang/canonical)
  geo: { lat: 35.7539053, lng: -5.8526227 },
  maps: "https://maps.google.com/?cid=12278712366137369380",
  mapsDir: 'https://www.google.com/maps/dir/?api=1&destination=35.7539053,-5.8526227',
  social: {
    instagram: 'https://www.instagram.com/centre.dentaire.messnana/',
    tiktok: 'https://www.tiktok.com/@centre.dentaire.me',
    facebook: 'https://www.facebook.com/61560507307943'
  },
  // confirm — placeholder schedule
  hours: [
    { d: 'Mo,Tu,We,Th,Fr', o: '09:00', c: '13:00' },
    { d: 'Mo,Tu,We,Th,Fr', o: '15:00', c: '19:00' },
    { d: 'Sa', o: '09:00', c: '14:00' }
  ]
};

/* ---- Real Google reviews ------------------------------------------
   Pulled from the clinic's own Google Business listing
   (place ChIJh7zZzraHCw0RJGPQcte_Zqo) via the Places API.
   Verbatim, not translated — testimonials are shown in the language
   the patient wrote them in. Aggregate below is the real figure.
   The listing also carries one 1-star review; it is not reproduced
   here (this is her own marketing page), which is why the true
   4.8/144 aggregate and a link to the full listing are always shown.
   ------------------------------------------------------------------ */
const RATING = { score: 4.8, count: 144 };

const REVIEWS = [
  {
    author: 'Ayoub Hettanioui', when: { fr: 'il y a 2 mois', en: '2 months ago', ar: 'قبل شهرين' }, stars: 5,
    text: "J’avais une forte douleur dentaire en urgence et elle m’a reçu rapidement. Elle a retiré ma dent avec beaucoup de douceur et de professionnalisme. Je n’ai presque rien senti, sans douleur ni complication. Cabinet très propre, travail soigné et accueil chaleureux."
  },
  {
    author: 'Jrhh Gdv', when: { fr: 'il y a 2 mois', en: '2 months ago', ar: 'قبل شهرين' }, stars: 5,
    text: "Je viens de réaliser une extraction chirurgicale d’une dent très cariée avec kystes, et je tiens à remercier la docteure pour son professionnalisme, ses explications et sa douceur pendant l’intervention. Pour moi, c’est la meilleure dentiste à Tanger."
  },
  {
    author: 'Alae Dzb', when: { fr: 'il y a 3 mois', en: '3 months ago', ar: 'قبل 3 أشهر' }, stars: 5,
    text: "J’avais fait des traitements canalaires et des obturations de plusieurs dents très cariées : elles sont en très bon état et sans douleur. Dr Fadoua est très aimable et à l’écoute, et son cabinet est très propre et bien équipé. Je recommande fortement."
  },
  {
    author: 'Et Thabit', when: { fr: 'il y a un mois', en: '1 month ago', ar: 'قبل شهر' }, stars: 5,
    text: "Excellente expérience. La doctoresse est très compétente et a une main légère. Elle a clairement expliqué le plan de traitement et les résultats sont impeccables. Je la recommande vivement."
  }
];

/* ---- Service catalogue (from her published list of acts) ---- */
const SERVICE_GROUPS = [
  { id: 'general',  icon: 'tooth',   items: ['consult', 'scaling', 'caries', 'endo', 'abscess', 'extraction'] },
  { id: 'esthetic', icon: 'sparkle', items: ['whitening', 'veneers', 'ceramic', 'bridge'] },
  { id: 'surgery',  icon: 'implant', items: ['implant', 'bonegraft', 'perio', 'gingivectomy'] },
  { id: 'prosth',   icon: 'crown',   items: ['zircon', 'removable', 'stellite'] },
  { id: 'ortho',    icon: 'align',   items: ['braces', 'aligners'] },
  { id: 'kids',     icon: 'child',   items: ['pedo', 'prevention'] },
  { id: 'tech',     icon: 'laser',   items: ['laserendo', 'laserperio', 'scan3d'] },
  { id: 'medaesth', icon: 'syringe', items: ['botox', 'ha'] }
];

const T = {
  /* =========================== FRANÇAIS =========================== */
  fr: {
    lang: 'fr', dir: 'ltr', label: 'Français', locale: 'fr_MA',
    meta: {
      title: 'Dentiste à Tanger Mesnana | Centre Dentaire Messnana — Dr. Nafie Fadoua',
      desc: "Cabinet dentaire à Tanger (Mesnana). Implants, facettes, blanchiment, aligneurs transparents, laser et soins d'urgence. 24 ans d'expérience. Prenez rendez-vous par téléphone ou WhatsApp.",
      keywords: 'dentiste Tanger, dentiste Mesnana, implant dentaire Tanger, facettes dentaires Tanger, blanchiment dentaire Tanger, orthodontie Tanger, aligneurs transparents, urgence dentaire Tanger'
    },
    nav: { services: 'Soins', tech: 'Technologies', results: 'Résultats', about: 'Le cabinet', faq: 'Questions', contact: 'Contact', book: 'Prendre rendez-vous' },
    bar: { call: 'Appeler', wa: 'WhatsApp', urgent: 'Urgences dentaires accueillies' },
    hero: {
      eyebrow: 'Cabinet dentaire · Tanger Mesnana',
      h1a: 'Un sourire sain,',
      h1b: 'sans la douleur',
      sub: "24 ans d'expérience au service des familles de Tanger. Implantologie, esthétique du sourire, orthodontie et soins d'urgence — dans un cabinet équipé du laser et de l'empreinte numérique 3D.",
      cta1: 'Réserver sur WhatsApp',
      cta2: 'Appeler le cabinet',
      note: 'Réponse rapide · Devis clair avant tout traitement',
      chip1: "ans d'expérience", chip2: 'actes & spécialités', chip3: 'Laser & 3D'
    },
    marquee: ['Implantologie', 'Facettes dentaires', 'Blanchiment', 'Aligneurs transparents', 'Laser dentaire', 'Empreinte numérique 3D', 'Orthodontie', 'Soins des enfants', 'Urgences'],
    pain: {
      eyebrow: 'On vous comprend',
      h2a: "Repousser un rendez-vous",
      h2b: 'coûte toujours plus cher.',
      lead: "Une douleur qu'on ignore devient une dévitalisation. Une dent perdue devient un implant. Plus tôt vous venez, plus le soin est simple, court et économique.",
      items: [
        { t: 'Vous avez peur du fauteuil', d: "Anesthésie efficace, gestes doux et explications à chaque étape. Vous gardez le contrôle : on s'arrête quand vous le demandez." },
        { t: 'Vous craignez la facture', d: 'Bilan complet puis devis écrit et détaillé avant de commencer. Aucun acte engagé sans votre accord.' },
        { t: "Vous n'avez pas le temps", d: "Traitements regroupés en moins de séances grâce à l'empreinte numérique et au laser." },
        { t: 'Vous avez déjà été déçu', d: "24 ans de pratique et des milliers de sourires à Tanger. On répare aussi les traitements ratés d'ailleurs." }
      ]
    },
    services: {
      eyebrow: 'Nos soins',
      h2a: 'Tous vos besoins dentaires,',
      h2b: 'sous un même toit',
      lead: "Du simple détartrage à la réhabilitation complète du sourire. Filtrez pour trouver votre soin.",
      all: 'Tout voir',
      groups: {
        general:  { n: 'Soins généraux',        d: 'La base d’une bouche saine' },
        esthetic: { n: 'Esthétique du sourire', d: 'Retrouver un sourire lumineux' },
        surgery:  { n: 'Implants & chirurgie',  d: 'Remplacer une dent, durablement' },
        prosth:   { n: 'Prothèses',             d: 'Retrouver mastication et confort' },
        ortho:    { n: 'Orthodontie',           d: 'Aligner sans complexe' },
        kids:     { n: 'Enfants',               d: 'Une première visite en douceur' },
        tech:     { n: 'Laser & numérique',     d: 'Plus précis, moins invasif' },
        medaesth: { n: 'Médecine esthétique',   d: 'Harmoniser le bas du visage' }
      },
      items: {
        consult:      { n: 'Consultation & bilan complet', d: 'Examen, radiographie et plan de traitement chiffré.' },
        scaling:      { n: 'Détartrage & nettoyage',       d: 'Élimine tartre et plaque, prévient le déchaussement.' },
        caries:       { n: 'Traitement des caries',        d: 'Composite esthétique à la teinte de votre dent.' },
        endo:         { n: 'Dévitalisation (endodontie)',  d: 'Traitement de canal pour sauver une dent douloureuse.' },
        abscess:      { n: "Traitement d'abcès",           d: 'Prise en charge urgente de l’infection et de la douleur.' },
        extraction:   { n: 'Extractions',                  d: 'Dents de sagesse incluses, avec suivi post-opératoire.' },
        whitening:    { n: 'Blanchiment dentaire',         d: 'Éclaircissement contrôlé, sans abîmer l’émail.' },
        veneers:      { n: 'Facettes dentaires',           d: 'Forme, teinte et alignement corrigés en quelques séances.' },
        ceramic:      { n: 'Couronnes céramique',          d: 'Rendu naturel, résistance longue durée.' },
        bridge:       { n: 'Bridge zircone',               d: 'Remplace plusieurs dents sans appareil amovible.' },
        implant:      { n: 'Implants dentaires',           d: 'Racine en titane : la solution la plus proche du naturel.' },
        bonegraft:    { n: 'Greffe osseuse',               d: 'Reconstruit le volume osseux avant un implant.' },
        perio:        { n: 'Chirurgie parodontale',        d: 'Traite le déchaussement et stabilise les gencives.' },
        gingivectomy: { n: 'Gingivectomie au laser',       d: 'Redessine la gencive : sourire plus harmonieux.' },
        zircon:       { n: 'Couronnes zircone',            d: 'Sans métal, translucide comme une dent vivante.' },
        removable:    { n: 'Prothèse amovible',            d: 'Solution confortable et économique.' },
        stellite:     { n: 'Stellite',                     d: 'Prothèse partielle sur armature métallique fine.' },
        braces:       { n: 'Orthodontie classique',        d: 'Bagues métalliques ou céramiques, enfants et adultes.' },
        aligners:     { n: 'Aligneurs transparents',       d: 'Corriger son sourire sans que cela se voie.' },
        pedo:         { n: 'Dentisterie pédiatrique',      d: 'Approche patiente et rassurante pour les enfants.' },
        prevention:   { n: 'Prévention & scellement',      d: 'Protéger les dents définitives dès l’apparition.' },
        laserendo:    { n: 'Laser endodontique',           d: 'Désinfecte les canaux en profondeur.' },
        laserperio:   { n: 'Laser parodontal',             d: 'Traite la maladie des gencives sans bistouri.' },
        scan3d:       { n: 'Empreinte numérique 3D',       d: 'Fini la pâte : scan rapide, précis et confortable.' },
        botox:        { n: 'Botox',                        d: 'Rides d’expression et bruxisme (serrement des dents).' },
        ha:           { n: 'Acide hyaluronique',           d: 'Volume et hydratation, résultat naturel.' }
      }
    },
    tech: {
      eyebrow: 'Le plateau technique',
      h2a: 'La technologie change',
      h2b: 'ce que vous ressentez',
      lead: "Un bon équipement ne sert pas à impressionner : il rend les soins plus courts, plus précis et beaucoup plus confortables.",
      items: [
        { t: 'Empreinte numérique 3D', d: 'Un scan de quelques minutes remplace la pâte à empreinte. Plus de haut-le-cœur, et des prothèses qui s’ajustent du premier coup.' },
        { t: 'Laser dentaire', d: 'Moins de saignement, moins d’œdème, cicatrisation plus rapide. Utilisé pour les gencives et la désinfection des canaux.' },
        { t: 'Zircone & céramique', d: 'Des matériaux sans métal, translucides, qui imitent la lumière d’une dent naturelle.' },
        { t: 'Aligneurs transparents', d: 'Une gouttière sur mesure, retirée pour manger. Le traitement se voit à peine.' }
      ]
    },
    results: {
      eyebrow: 'Avant / Après',
      h2a: 'Le résultat,',
      h2b: 'glissez pour voir',
      lead: 'Faites glisser la poignée pour comparer. Chaque cas est unique : seul un bilan permet de savoir ce qui est possible pour vous.',
      before: 'Avant', after: 'Après',
      drag: 'Glissez',
      placeholder: 'Emplacement photo — à remplacer par un cas réel du cabinet, avec accord écrit du patient.',
      simBadge: 'SIMULATION',
      simNote: "image de démonstration générée par ordinateur, destinée à illustrer le type de transformation dont il est question. Ce n’est pas un patient du cabinet, ni un résultat obtenu ici.",
      disclaimer: 'Les résultats varient d’une personne à l’autre selon l’état de départ, l’hygiène et le respect du suivi. Aucun résultat ne peut être garanti à l’avance.'
    },
    journey: {
      eyebrow: 'Comment ça se passe',
      h2a: 'De votre appel',
      h2b: 'à votre nouveau sourire',
      steps: [
        { t: 'Vous prenez contact', d: 'Par téléphone ou WhatsApp. On vous propose un créneau, y compris en urgence.' },
        { t: 'Bilan complet', d: 'Examen, radios et scan si besoin. On vous explique ce qu’on voit, simplement.' },
        { t: 'Devis écrit', d: 'Options, durée et prix détaillés. Vous décidez sans pression, à votre rythme.' },
        { t: 'Soins & suivi', d: 'Traitement réalisé par étapes claires, puis contrôles pour faire durer le résultat.' }
      ]
    },
    about: {
      eyebrow: 'Le cabinet',
      h2a: 'Dr. Nafie Fadoua,',
      h2b: 'chirurgienne-dentiste',
      p1: "Installée à Mesnana, à Tanger, le Dr. Nafie Fadoua exerce la chirurgie dentaire depuis 24 ans. Sa pratique couvre aussi bien les soins du quotidien que la réhabilitation complète du sourire : implants, facettes, prothèses en zircone, orthodontie et laser.",
      p2: "La philosophie du cabinet est simple : expliquer avant de soigner, chiffrer avant de commencer, et ne jamais proposer un acte qui ne soit pas nécessaire. Les enfants comme les adultes y sont reçus dans un cadre calme, moderne et rigoureusement stérilisé.",
      stats: [
        { n: '24', l: "ans d'expérience" },
        { n: '26', l: 'actes et spécialités' },
        { n: '3', l: 'langues au cabinet' }
      ],
      photoNote: 'Emplacement portrait — à remplacer par la photo du Dr. Nafie.',
      values: ['Stérilisation stricte à chaque patient', 'Devis écrit avant tout traitement', 'Urgences prises en charge', 'Cabinet accessible en famille']
    },
    reviews: {
      eyebrow: 'Avis Google',
      h2a: 'Ce que disent',
      h2b: 'les patients',
      lead: 'Avis publiés par de vrais patients sur notre fiche Google. Faites défiler pour les lire.',
      cta: 'Voir les 144 avis sur Google',
      badge: 'sur Google', of: 'avis',
      src: 'Avis Google vérifié',
      hint: 'Faites défiler'
    },
    faq: {
      eyebrow: 'Questions fréquentes',
      h2a: 'Vous vous demandez',
      h2b: 'sûrement…',
      items: [
        { q: 'Combien coûte un traitement ?', a: "Cela dépend entièrement de votre situation. Nous réalisons d’abord un bilan complet, puis nous vous remettons un devis écrit et détaillé. Vous connaissez le prix total avant que le moindre soin ne commence." },
        { q: 'Prenez-vous les urgences ?', a: "Oui. Douleur vive, abcès, dent cassée ou couronne descellée : appelez le cabinet au 05 39 36 38 46 ou écrivez sur WhatsApp au 06 65 06 28 44. Nous cherchons à vous recevoir au plus vite." },
        { q: 'Est-ce que ça fait mal ?', a: "Les soins sont réalisés sous anesthésie locale efficace. Le laser réduit également les saignements et les douleurs après l’intervention. Si vous êtes anxieux, dites-le en arrivant : nous adaptons le rythme et nous nous arrêtons dès que vous le demandez." },
        { q: 'Combien de temps dure la pose d’un implant ?', a: "La pose elle-même se fait en une séance. Il faut ensuite laisser l’os cicatriser autour de l’implant, généralement quelques mois, avant de fixer la couronne définitive. Le calendrier exact vous est donné après la radiographie." },
        { q: 'Les aligneurs transparents fonctionnent-ils vraiment ?', a: "Oui, pour la majorité des décalages légers à modérés. Certains cas complexes restent plus efficacement traités par des bagues classiques. Le bilan permet de dire honnêtement quelle solution convient à votre bouche." },
        { q: 'Acceptez-vous les assurances et mutuelles ?', a: "Nous délivrons les feuilles de soins et devis nécessaires à votre remboursement. Les modalités dépendent de votre organisme : contactez le cabinet avec votre attestation, nous vous dirons ce qui est prévu dans votre cas." },
        { q: 'Quelles langues parlez-vous ?', a: "Le cabinet reçoit en arabe, en français et en anglais." },
        { q: 'Où se trouve exactement le cabinet ?', a: "Résidence Hala 2, Issam 112, 1er étage, N°5, route de Mesnana à Tanger — en face de Wafabank. L’itinéraire Google Maps est disponible sur cette page." }
      ]
    },
    booking: {
      eyebrow: 'Rendez-vous',
      h2a: 'Réservez votre place',
      h2b: 'en une minute',
      lead: "Remplissez le formulaire : il prépare votre message WhatsApp, vous n'avez plus qu'à l'envoyer. Vous préférez la voix ? Appelez-nous.",
      name: 'Nom complet', namePh: 'Votre nom',
      phone: 'Téléphone', phonePh: '06 00 00 00 00',
      service: 'Motif de la consultation',
      servicePick: 'Choisissez un motif',
      urgent: 'Urgence (douleur, abcès, dent cassée)',
      day: 'Jour souhaité',
      time: 'Moment', timeAny: 'Peu importe', timeAm: 'Matin', timePm: 'Après-midi',
      msg: 'Précisions (optionnel)', msgPh: 'Décrivez votre gêne en quelques mots…',
      submit: 'Envoyer sur WhatsApp',
      call: 'Ou appeler le',
      required: 'obligatoire',
      errName: 'Indiquez votre nom.',
      errPhone: 'Indiquez un numéro où vous joindre.',
      waIntro: 'Bonjour, je souhaite prendre rendez-vous au Centre Dentaire Messnana.',
      hoursTitle: 'Horaires',
      hoursNote: 'Horaires à confirmer avec le cabinet.',
      days: ['Lundi – Vendredi', 'Samedi', 'Dimanche'],
      hoursVals: ['09h00 – 13h00 · 15h00 – 19h00', '09h00 – 14h00', 'Fermé'],
      addrTitle: 'Adresse',
      addr: 'Résidence Hala 2, Issam 112<br/>1er étage, N°5 — en face Wafabank<br/>Route de Mesnana, Tanger 90000',
      dir: 'Itinéraire',
      mapTitle: 'Nous trouver'
    },
    footer: {
      tag: 'Cabinet dentaire à Tanger — Mesnana',
      about: "Soins dentaires, esthétique du sourire et implantologie à Tanger. 24 ans d'expérience au service de votre santé bucco-dentaire.",
      colCare: 'Soins', colClinic: 'Cabinet', colContact: 'Contact',
      rights: 'Tous droits réservés.',
      legalNote: "Les informations de ce site sont fournies à titre indicatif et ne remplacent pas une consultation. Seul un examen clinique permet d'établir un diagnostic.",
      follow: 'Nous suivre'
    },
    a11y: { menu: 'Ouvrir le menu', close: 'Fermer', langPick: 'Choisir la langue', skip: 'Aller au contenu', top: 'Haut de page' }
  },

  /* =========================== ENGLISH =========================== */
  en: {
    lang: 'en', dir: 'ltr', label: 'English', locale: 'en_US',
    meta: {
      title: 'Dentist in Tangier Mesnana | Centre Dentaire Messnana — Dr. Nafie Fadoua',
      desc: 'Dental clinic in Tangier (Mesnana). Implants, veneers, whitening, clear aligners, laser dentistry and emergency care. 24 years of experience. Book by phone or WhatsApp.',
      keywords: 'dentist Tangier, dentist Mesnana, dental implant Tangier, veneers Tangier, teeth whitening Tangier, orthodontics Tangier, clear aligners, emergency dentist Tangier'
    },
    nav: { services: 'Treatments', tech: 'Technology', results: 'Results', about: 'The clinic', faq: 'FAQ', contact: 'Contact', book: 'Book an appointment' },
    bar: { call: 'Call', wa: 'WhatsApp', urgent: 'Dental emergencies welcome' },
    hero: {
      eyebrow: 'Dental clinic · Tangier Mesnana',
      h1a: 'A healthy smile,',
      h1b: 'without the pain',
      sub: '24 years caring for families in Tangier. Implantology, smile aesthetics, orthodontics and emergency care — in a clinic equipped with dental laser and 3D digital scanning.',
      cta1: 'Book on WhatsApp',
      cta2: 'Call the clinic',
      note: 'Fast reply · Clear quote before any treatment',
      chip1: 'years of experience', chip2: 'treatments & specialties', chip3: 'Laser & 3D'
    },
    marquee: ['Implantology', 'Veneers', 'Whitening', 'Clear aligners', 'Dental laser', '3D digital scanning', 'Orthodontics', 'Children’s dentistry', 'Emergencies'],
    pain: {
      eyebrow: 'We get it',
      h2a: 'Putting off a visit',
      h2b: 'always costs more.',
      lead: 'Ignored pain turns into root canal. A lost tooth turns into an implant. The sooner you come in, the simpler, shorter and cheaper the treatment.',
      items: [
        { t: 'You’re afraid of the chair', d: 'Effective anaesthesia, gentle work and an explanation at every step. You stay in control: we stop the moment you ask.' },
        { t: 'You’re worried about the bill', d: 'Full assessment first, then a written, itemised quote before anything starts. Nothing goes ahead without your approval.' },
        { t: 'You don’t have time', d: 'Digital scanning and laser let us group treatments into fewer appointments.' },
        { t: 'You’ve been let down before', d: '24 years of practice and thousands of smiles in Tangier. We also repair work done badly elsewhere.' }
      ]
    },
    services: {
      eyebrow: 'Our treatments',
      h2a: 'Every dental need,',
      h2b: 'under one roof',
      lead: 'From a simple cleaning to a full smile rehabilitation. Filter to find your treatment.',
      all: 'View all',
      groups: {
        general:  { n: 'General care',      d: 'The basis of a healthy mouth' },
        esthetic: { n: 'Smile aesthetics',  d: 'Get a bright smile back' },
        surgery:  { n: 'Implants & surgery',d: 'Replace a tooth, for good' },
        prosth:   { n: 'Prosthetics',       d: 'Restore chewing and comfort' },
        ortho:    { n: 'Orthodontics',      d: 'Straighten without the self-consciousness' },
        kids:     { n: 'Children',          d: 'A gentle first visit' },
        tech:     { n: 'Laser & digital',   d: 'More precise, less invasive' },
        medaesth: { n: 'Aesthetic medicine',d: 'Harmonise the lower face' }
      },
      items: {
        consult:      { n: 'Consultation & full assessment', d: 'Examination, X-ray and a costed treatment plan.' },
        scaling:      { n: 'Scaling & cleaning',             d: 'Removes tartar and plaque, prevents gum recession.' },
        caries:       { n: 'Cavity treatment',               d: 'Aesthetic composite matched to your tooth shade.' },
        endo:         { n: 'Root canal (endodontics)',        d: 'Saves a painful tooth instead of losing it.' },
        abscess:      { n: 'Abscess treatment',               d: 'Urgent care for infection and pain.' },
        extraction:   { n: 'Extractions',                     d: 'Including wisdom teeth, with aftercare follow-up.' },
        whitening:    { n: 'Teeth whitening',                 d: 'Controlled brightening that protects the enamel.' },
        veneers:      { n: 'Dental veneers',                  d: 'Shape, shade and alignment corrected in a few visits.' },
        ceramic:      { n: 'Ceramic crowns',                  d: 'Natural look, long-lasting strength.' },
        bridge:       { n: 'Zirconia bridge',                 d: 'Replaces several teeth without a removable plate.' },
        implant:      { n: 'Dental implants',                 d: 'A titanium root: the closest thing to a natural tooth.' },
        bonegraft:    { n: 'Bone grafting',                   d: 'Rebuilds bone volume before an implant.' },
        perio:        { n: 'Periodontal surgery',             d: 'Treats recession and stabilises the gums.' },
        gingivectomy: { n: 'Laser gingivectomy',              d: 'Reshapes the gum line for a balanced smile.' },
        zircon:       { n: 'Zirconia crowns',                 d: 'Metal-free and translucent, like a living tooth.' },
        removable:    { n: 'Removable dentures',              d: 'A comfortable, affordable solution.' },
        stellite:     { n: 'Stellite denture',                d: 'Partial denture on a slim metal frame.' },
        braces:       { n: 'Fixed braces',                    d: 'Metal or ceramic brackets, children and adults.' },
        aligners:     { n: 'Clear aligners',                  d: 'Straighten your smile almost invisibly.' },
        pedo:         { n: 'Paediatric dentistry',            d: 'A patient, reassuring approach for children.' },
        prevention:   { n: 'Prevention & sealants',           d: 'Protects adult teeth as soon as they come through.' },
        laserendo:    { n: 'Endodontic laser',                d: 'Deep disinfection of the root canals.' },
        laserperio:   { n: 'Periodontal laser',               d: 'Treats gum disease without a scalpel.' },
        scan3d:       { n: '3D digital scanning',             d: 'No more putty: a fast, precise, comfortable scan.' },
        botox:        { n: 'Botox',                           d: 'Expression lines and bruxism (teeth clenching).' },
        ha:           { n: 'Hyaluronic acid',                 d: 'Volume and hydration, with a natural result.' }
      }
    },
    tech: {
      eyebrow: 'Our equipment',
      h2a: 'Technology changes',
      h2b: 'how it feels',
      lead: 'Good equipment isn’t there to impress. It makes treatment shorter, more precise and far more comfortable.',
      items: [
        { t: '3D digital scanning', d: 'A few minutes of scanning replaces impression putty. No gagging, and prosthetics that fit first time.' },
        { t: 'Dental laser', d: 'Less bleeding, less swelling, faster healing. Used on gums and to disinfect root canals.' },
        { t: 'Zirconia & ceramic', d: 'Metal-free, translucent materials that catch the light like a natural tooth.' },
        { t: 'Clear aligners', d: 'A custom tray you remove to eat. The treatment is barely noticeable.' }
      ]
    },
    results: {
      eyebrow: 'Before / After',
      h2a: 'The result,',
      h2b: 'drag to reveal',
      lead: 'Drag the handle to compare. Every case is different: only an assessment can tell what is possible for you.',
      before: 'Before', after: 'After',
      drag: 'Drag',
      placeholder: 'Photo slot — replace with a real case from the clinic, with the patient’s written consent.',
      simBadge: 'SIMULATION',
      simNote: 'computer-generated demonstration image, shown to illustrate the kind of change being described. It is not a patient of this clinic, and not a result obtained here.',
      disclaimer: 'Results vary from person to person depending on the starting condition, hygiene and follow-up. No result can be guaranteed in advance.'
    },
    journey: {
      eyebrow: 'How it works',
      h2a: 'From your call',
      h2b: 'to your new smile',
      steps: [
        { t: 'You get in touch', d: 'By phone or WhatsApp. We offer you a slot, emergencies included.' },
        { t: 'Full assessment', d: 'Examination, X-rays and a scan if needed. We explain what we see, in plain words.' },
        { t: 'Written quote', d: 'Options, timeline and itemised prices. You decide at your own pace, no pressure.' },
        { t: 'Treatment & follow-up', d: 'Care delivered in clear stages, then check-ups to make the result last.' }
      ]
    },
    about: {
      eyebrow: 'The clinic',
      h2a: 'Dr. Nafie Fadoua,',
      h2b: 'dental surgeon',
      p1: 'Based in Mesnana, Tangier, Dr. Nafie Fadoua has practised dental surgery for 24 years. Her work spans everyday care and full smile rehabilitation: implants, veneers, zirconia prosthetics, orthodontics and laser dentistry.',
      p2: 'The clinic’s philosophy is simple: explain before treating, quote before starting, and never propose a procedure that isn’t needed. Children and adults are seen in a calm, modern and rigorously sterilised setting.',
      stats: [
        { n: '24', l: 'years of experience' },
        { n: '26', l: 'treatments & specialties' },
        { n: '3', l: 'languages spoken' }
      ],
      photoNote: 'Portrait slot — replace with Dr. Nafie’s photo.',
      values: ['Strict sterilisation for every patient', 'Written quote before any treatment', 'Emergencies taken care of', 'Family-friendly clinic']
    },
    reviews: {
      eyebrow: 'Google reviews',
      h2a: 'What patients',
      h2b: 'say',
      lead: 'Reviews left by real patients on our Google listing, shown in the language they were written in. Scroll to read them.',
      cta: 'See all 144 reviews on Google',
      badge: 'on Google', of: 'reviews',
      src: 'Verified Google review',
      hint: 'Scroll'
    },
    faq: {
      eyebrow: 'Frequently asked',
      h2a: 'You’re probably',
      h2b: 'wondering…',
      items: [
        { q: 'How much does treatment cost?', a: 'It depends entirely on your situation. We start with a full assessment, then give you a written, itemised quote. You know the total price before any treatment begins.' },
        { q: 'Do you take emergencies?', a: 'Yes. Sharp pain, an abscess, a broken tooth or a loose crown: call the clinic on 05 39 36 38 46 or message WhatsApp on 06 65 06 28 44. We aim to see you as soon as possible.' },
        { q: 'Will it hurt?', a: 'Treatment is carried out under effective local anaesthesia. The laser also reduces bleeding and post-operative pain. If you are anxious, tell us when you arrive: we adapt the pace and stop whenever you ask.' },
        { q: 'How long does an implant take?', a: 'Placing the implant takes one appointment. The bone then needs to heal around it, usually a few months, before the final crown is fitted. You get the exact timeline after the X-ray.' },
        { q: 'Do clear aligners really work?', a: 'Yes, for most mild to moderate misalignments. Some complex cases are still treated more effectively with fixed braces. The assessment lets us tell you honestly which option suits your mouth.' },
        { q: 'Do you accept insurance?', a: 'We provide the treatment forms and quotes you need for reimbursement. The terms depend on your provider: contact the clinic with your policy details and we will tell you what applies in your case.' },
        { q: 'What languages do you speak?', a: 'The clinic sees patients in Arabic, French and English.' },
        { q: 'Where exactly is the clinic?', a: 'Résidence Hala 2, Issam 112, 1st floor, No. 5, route de Mesnana in Tangier — opposite Wafabank. Google Maps directions are available on this page.' }
      ]
    },
    booking: {
      eyebrow: 'Appointment',
      h2a: 'Book your slot',
      h2b: 'in one minute',
      lead: 'Fill in the form: it prepares your WhatsApp message, all you do is send it. Prefer to talk? Give us a call.',
      name: 'Full name', namePh: 'Your name',
      phone: 'Phone', phonePh: '06 00 00 00 00',
      service: 'Reason for the visit',
      servicePick: 'Choose a reason',
      urgent: 'Emergency (pain, abscess, broken tooth)',
      day: 'Preferred day',
      time: 'Time', timeAny: 'Any time', timeAm: 'Morning', timePm: 'Afternoon',
      msg: 'Details (optional)', msgPh: 'Describe the problem in a few words…',
      submit: 'Send on WhatsApp',
      call: 'Or call',
      required: 'required',
      errName: 'Please enter your name.',
      errPhone: 'Please enter a number we can reach you on.',
      waIntro: 'Hello, I would like to book an appointment at Centre Dentaire Messnana.',
      hoursTitle: 'Opening hours',
      hoursNote: 'Hours to be confirmed with the clinic.',
      days: ['Monday – Friday', 'Saturday', 'Sunday'],
      hoursVals: ['09:00 – 13:00 · 15:00 – 19:00', '09:00 – 14:00', 'Closed'],
      addrTitle: 'Address',
      addr: 'Résidence Hala 2, Issam 112<br/>1st floor, No. 5 — opposite Wafabank<br/>Route de Mesnana, Tangier 90000',
      dir: 'Directions',
      mapTitle: 'Find us'
    },
    footer: {
      tag: 'Dental clinic in Tangier — Mesnana',
      about: 'Dental care, smile aesthetics and implantology in Tangier. 24 years of experience looking after your oral health.',
      colCare: 'Treatments', colClinic: 'Clinic', colContact: 'Contact',
      rights: 'All rights reserved.',
      legalNote: 'The information on this site is provided for guidance and does not replace a consultation. Only a clinical examination can produce a diagnosis.',
      follow: 'Follow us'
    },
    a11y: { menu: 'Open menu', close: 'Close', langPick: 'Choose language', skip: 'Skip to content', top: 'Back to top' }
  },

  /* =========================== العربية =========================== */
  ar: {
    lang: 'ar', dir: 'rtl', label: 'العربية', locale: 'ar_MA',
    meta: {
      title: 'طبيبة أسنان بطنجة مسنانة | مركز أسنان مسنانة — د. نافع فدوى',
      desc: 'عيادة أسنان بطنجة (مسنانة). زرع الأسنان، الوجوه التجميلية، تبييض الأسنان، التقويم الشفاف، الليزر وحالات الطوارئ. 24 سنة من الخبرة. احجز موعدك بالهاتف أو واتساب.',
      keywords: 'طبيب أسنان طنجة, عيادة أسنان مسنانة, زرع الأسنان طنجة, تبييض الأسنان طنجة, تقويم الأسنان طنجة, التقويم الشفاف, طوارئ الأسنان طنجة'
    },
    nav: { services: 'العلاجات', tech: 'التقنيات', results: 'النتائج', about: 'العيادة', faq: 'أسئلة', contact: 'اتصال', book: 'حجز موعد' },
    bar: { call: 'اتصال', wa: 'واتساب', urgent: 'نستقبل حالات الطوارئ' },
    hero: {
      eyebrow: 'عيادة أسنان · طنجة مسنانة',
      h1a: 'ابتسامة سليمة،',
      h1b: 'بلا ألم',
      sub: '24 سنة في خدمة عائلات طنجة. زرع الأسنان، تجميل الابتسامة، تقويم الأسنان وعلاج الحالات المستعجلة — في عيادة مجهزة بالليزر والبصمة الرقمية ثلاثية الأبعاد.',
      cta1: 'احجز عبر واتساب',
      cta2: 'اتصل بالعيادة',
      note: 'رد سريع · تسعيرة واضحة قبل أي علاج',
      chip1: 'سنة خبرة', chip2: 'علاجاً وتخصصاً', chip3: 'ليزر و 3D'
    },
    marquee: ['زرع الأسنان', 'الوجوه التجميلية', 'تبييض الأسنان', 'التقويم الشفاف', 'ليزر الأسنان', 'البصمة الرقمية 3D', 'تقويم الأسنان', 'أسنان الأطفال', 'الطوارئ'],
    pain: {
      eyebrow: 'نتفهم ترددك',
      h2a: 'تأجيل الموعد',
      h2b: 'يكلّف دائماً أكثر.',
      lead: 'الألم المُتجاهل يصبح علاج جذور. والسن المفقود يصبح زرعة. كلما جئت مبكراً، كان العلاج أبسط وأقصر وأقل تكلفة.',
      items: [
        { t: 'تخاف من كرسي الأسنان', d: 'تخدير فعّال، لمسة لطيفة، وشرح في كل مرحلة. القرار بيدك: نتوقف في اللحظة التي تطلبها.' },
        { t: 'تقلق من الفاتورة', d: 'فحص شامل أولاً، ثم تسعيرة مكتوبة ومفصّلة قبل البدء. لا نُجري أي عمل دون موافقتك.' },
        { t: 'وقتك ضيّق', d: 'البصمة الرقمية والليزر يسمحان بتجميع العلاجات في مواعيد أقل.' },
        { t: 'خاب أملك سابقاً', d: '24 سنة من الممارسة وآلاف الابتسامات في طنجة. نُصلح أيضاً العلاجات الفاشلة التي أُجريت في مكان آخر.' }
      ]
    },
    services: {
      eyebrow: 'علاجاتنا',
      h2a: 'كل ما تحتاجه أسنانك،',
      h2b: 'تحت سقف واحد',
      lead: 'من تنظيف بسيط إلى إعادة بناء الابتسامة كاملة. صفِّ القائمة لتجد علاجك.',
      all: 'عرض الكل',
      groups: {
        general:  { n: 'العلاجات العامة',      d: 'أساس فم سليم' },
        esthetic: { n: 'تجميل الابتسامة',      d: 'استعد ابتسامة مشرقة' },
        surgery:  { n: 'الزرع والجراحة',       d: 'استبدال السن بشكل دائم' },
        prosth:   { n: 'التركيبات',            d: 'استعادة المضغ والراحة' },
        ortho:    { n: 'تقويم الأسنان',        d: 'تصفيف الأسنان دون حرج' },
        kids:     { n: 'الأطفال',              d: 'زيارة أولى بلطف' },
        tech:     { n: 'الليزر والرقمي',       d: 'أدق وأقل تدخلاً' },
        medaesth: { n: 'الطب التجميلي',        d: 'تناسق أسفل الوجه' }
      },
      items: {
        consult:      { n: 'استشارة وفحص شامل',        d: 'فحص، صورة إشعاعية وخطة علاج بتسعيرة.' },
        scaling:      { n: 'تنظيف وإزالة الجير',       d: 'يزيل الجير والبلاك ويمنع تراجع اللثة.' },
        caries:       { n: 'علاج التسوس',              d: 'حشو تجميلي بلون سنك الطبيعي.' },
        endo:         { n: 'علاج الجذور',              d: 'إنقاذ السن المؤلم بدل خلعه.' },
        abscess:      { n: 'علاج الخُرّاج',            d: 'تدخل مستعجل للالتهاب والألم.' },
        extraction:   { n: 'خلع الأسنان',              d: 'بما فيها أضراس العقل، مع متابعة بعد العمل.' },
        whitening:    { n: 'تبييض الأسنان',            d: 'تفتيح متحكَّم فيه يحافظ على المينا.' },
        veneers:      { n: 'الوجوه التجميلية',         d: 'تصحيح الشكل واللون والتصفيف في جلسات قليلة.' },
        ceramic:      { n: 'تيجان السيراميك',          d: 'مظهر طبيعي ومتانة طويلة الأمد.' },
        bridge:       { n: 'جسر الزركون',              d: 'يستبدل عدة أسنان دون تركيبة متحركة.' },
        implant:      { n: 'زرع الأسنان',              d: 'جذر من التيتانيوم: الأقرب إلى السن الطبيعي.' },
        bonegraft:    { n: 'ترقيع العظم',              d: 'يعيد بناء حجم العظم قبل الزرع.' },
        perio:        { n: 'جراحة اللثة',              d: 'يعالج تراجع اللثة ويثبّتها.' },
        gingivectomy: { n: 'تحديد اللثة بالليزر',      d: 'يعيد رسم خط اللثة لابتسامة متناسقة.' },
        zircon:       { n: 'تيجان الزركون',            d: 'بدون معدن وشِفّة كالسن الحي.' },
        removable:    { n: 'التركيبة المتحركة',        d: 'حل مريح واقتصادي.' },
        stellite:     { n: 'تركيبة ستيلايت',           d: 'تركيبة جزئية على هيكل معدني رقيق.' },
        braces:       { n: 'التقويم الثابت',           d: 'حاصرات معدنية أو سيراميك، للأطفال والكبار.' },
        aligners:     { n: 'التقويم الشفاف',           d: 'صفِّ ابتسامتك دون أن يلاحظ أحد.' },
        pedo:         { n: 'أسنان الأطفال',            d: 'مقاربة هادئة ومطمئنة للأطفال.' },
        prevention:   { n: 'الوقاية وسد الأخاديد',     d: 'حماية الأسنان الدائمة منذ ظهورها.' },
        laserendo:    { n: 'ليزر علاج الجذور',         d: 'تعقيم عميق لقنوات الجذر.' },
        laserperio:   { n: 'ليزر اللثة',               d: 'يعالج أمراض اللثة دون مِبضع.' },
        scan3d:       { n: 'البصمة الرقمية 3D',        d: 'لا معجون بعد اليوم: مسح سريع ودقيق ومريح.' },
        botox:        { n: 'البوتوكس',                 d: 'تجاعيد التعبير وصريف الأسنان (الجزّ).' },
        ha:           { n: 'حمض الهيالورونيك',         d: 'حجم وترطيب بنتيجة طبيعية.' }
      }
    },
    tech: {
      eyebrow: 'التجهيزات',
      h2a: 'التقنية تغيّر',
      h2b: 'ما تشعر به',
      lead: 'التجهيز الجيد ليس للإبهار، بل ليجعل العلاج أقصر وأدق وأكثر راحة بكثير.',
      items: [
        { t: 'البصمة الرقمية 3D', d: 'دقائق من المسح تحل محل معجون البصمة. لا غثيان، وتركيبات تُلائم من المرة الأولى.' },
        { t: 'ليزر الأسنان', d: 'نزيف أقل، تورم أقل، والتئام أسرع. يُستعمل للثة ولتعقيم قنوات الجذر.' },
        { t: 'الزركون والسيراميك', d: 'مواد بدون معدن، شِفّة، تعكس الضوء كالسن الطبيعي.' },
        { t: 'التقويم الشفاف', d: 'قوالب مصنوعة على القياس تُخلع عند الأكل. العلاج يكاد لا يُلاحظ.' }
      ]
    },
    results: {
      eyebrow: 'قبل / بعد',
      h2a: 'النتيجة،',
      h2b: 'اسحب لتشاهد',
      lead: 'اسحب المِقبض للمقارنة. كل حالة مختلفة: الفحص وحده يحدد ما هو ممكن في حالتك.',
      before: 'قبل', after: 'بعد',
      drag: 'اسحب',
      placeholder: 'مكان الصورة — تُستبدل بحالة حقيقية من العيادة، بموافقة مكتوبة من المريض.',
      simBadge: 'صورة توضيحية',
      simNote: 'مُنشأة بالحاسوب لبيان نوع التحسّن المقصود. ليست صورة مريض من هذه العيادة ولا نتيجة تم تحقيقها فيها.',
      disclaimer: 'تختلف النتائج من شخص لآخر حسب الحالة الأولية والنظافة والالتزام بالمتابعة. لا يمكن ضمان أي نتيجة مسبقاً.'
    },
    journey: {
      eyebrow: 'كيف تجري الأمور',
      h2a: 'من اتصالك',
      h2b: 'إلى ابتسامتك الجديدة',
      steps: [
        { t: 'تتواصل معنا', d: 'بالهاتف أو واتساب. نقترح عليك موعداً، بما في ذلك الحالات المستعجلة.' },
        { t: 'فحص شامل', d: 'فحص، صور إشعاعية ومسح إن لزم. نشرح لك ما نراه ببساطة.' },
        { t: 'تسعيرة مكتوبة', d: 'الخيارات والمدة والأسعار مفصّلة. تقرر على راحتك ودون ضغط.' },
        { t: 'العلاج والمتابعة', d: 'علاج على مراحل واضحة، ثم مواعيد مراقبة ليدوم الأثر.' }
      ]
    },
    about: {
      eyebrow: 'العيادة',
      h2a: 'د. نافع فدوى،',
      h2b: 'جراحة أسنان',
      p1: 'من مقرها بمسنانة في طنجة، تمارس د. نافع فدوى جراحة الأسنان منذ 24 سنة. يشمل عملها العلاجات اليومية وإعادة بناء الابتسامة كاملة: الزرع، الوجوه التجميلية، تركيبات الزركون، التقويم والليزر.',
      p2: 'فلسفة العيادة بسيطة: نشرح قبل أن نعالج، ونُسعّر قبل أن نبدأ، ولا نقترح أبداً عملاً غير ضروري. يُستقبل الأطفال والكبار في فضاء هادئ وحديث ومعقَّم بدقة.',
      stats: [
        { n: '24', l: 'سنة خبرة' },
        { n: '26', l: 'علاجاً وتخصصاً' },
        { n: '3', l: 'لغات في العيادة' }
      ],
      photoNote: 'مكان الصورة الشخصية — تُستبدل بصورة د. نافع.',
      values: ['تعقيم صارم لكل مريض', 'تسعيرة مكتوبة قبل أي علاج', 'استقبال حالات الطوارئ', 'عيادة ملائمة للعائلات']
    },
    reviews: {
      eyebrow: 'آراء Google',
      h2a: 'ما يقوله',
      h2b: 'المرضى',
      lead: 'آراء كتبها مرضى حقيقيون على صفحتنا في Google، معروضة بلغتها الأصلية. مرِّر لقراءتها.',
      cta: 'شاهد كل الآراء (144) على Google',
      badge: 'على Google', of: 'رأي',
      src: 'رأي موثَّق على Google',
      hint: 'مرِّر'
    },
    faq: {
      eyebrow: 'أسئلة متكررة',
      h2a: 'لا شك أنك',
      h2b: 'تتساءل…',
      items: [
        { q: 'كم يكلّف العلاج؟', a: 'يتوقف ذلك كلياً على حالتك. نبدأ بفحص شامل، ثم نسلّمك تسعيرة مكتوبة ومفصّلة. تعرف الثمن الإجمالي قبل أن يبدأ أي علاج.' },
        { q: 'هل تستقبلون الحالات المستعجلة؟', a: 'نعم. ألم حاد، خُرّاج، سن مكسور أو تاج ساقط: اتصل بالعيادة على 05 39 36 38 46 أو راسلنا على واتساب 06 65 06 28 44. نحرص على استقبالك في أقرب وقت.' },
        { q: 'هل العلاج مؤلم؟', a: 'تُجرى العلاجات تحت تخدير موضعي فعّال. كما يقلّل الليزر النزيف والألم بعد التدخل. إن كنت قلقاً فأخبرنا عند وصولك: نُكيّف الوتيرة ونتوقف حين تطلب.' },
        { q: 'كم تستغرق زرعة الأسنان؟', a: 'وضع الزرعة يتم في جلسة واحدة. بعدها يحتاج العظم للالتحام حولها، عادة بضعة أشهر، قبل تثبيت التاج النهائي. تُعطى لك الرزنامة الدقيقة بعد الصورة الإشعاعية.' },
        { q: 'هل التقويم الشفاف فعّال حقاً؟', a: 'نعم، في معظم حالات الاختلال الخفيف إلى المتوسط. بعض الحالات المعقدة يبقى التقويم الثابت أنجع لها. الفحص يسمح بإخبارك بصدق أي حل يناسب فمك.' },
        { q: 'هل تقبلون التأمين والتعاضديات؟', a: 'نسلّم أوراق العلاج والتسعيرات اللازمة لاسترجاع مصاريفك. الشروط تتعلق بمؤسستك: تواصل مع العيادة بشهادتك وسنخبرك بما ينطبق على حالتك.' },
        { q: 'ما هي اللغات التي تتحدثونها؟', a: 'تستقبل العيادة بالعربية والفرنسية والإنجليزية.' },
        { q: 'أين تقع العيادة بالتحديد؟', a: 'إقامة هالة 2، عصام 112، الطابق الأول، رقم 5، طريق مسنانة بطنجة — مقابل Wafabank. خط السير على خرائط Google متوفر في هذه الصفحة.' }
      ]
    },
    booking: {
      eyebrow: 'الموعد',
      h2a: 'احجز مكانك',
      h2b: 'في دقيقة واحدة',
      lead: 'املأ النموذج: يُجهّز رسالتك على واتساب، ولا يبقى لك إلا إرسالها. تفضّل الاتصال؟ نحن في انتظارك.',
      name: 'الاسم الكامل', namePh: 'اسمك',
      phone: 'الهاتف', phonePh: '06 00 00 00 00',
      service: 'سبب الزيارة',
      servicePick: 'اختر السبب',
      urgent: 'حالة مستعجلة (ألم، خُرّاج، سن مكسور)',
      day: 'اليوم المطلوب',
      time: 'الوقت', timeAny: 'لا يهم', timeAm: 'صباحاً', timePm: 'بعد الزوال',
      msg: 'تفاصيل (اختياري)', msgPh: 'صف مشكلتك في بضع كلمات…',
      submit: 'أرسل عبر واتساب',
      call: 'أو اتصل على',
      required: 'مطلوب',
      errName: 'المرجو كتابة اسمك.',
      errPhone: 'المرجو كتابة رقم نتصل بك عليه.',
      waIntro: 'السلام عليكم، أرغب في حجز موعد بمركز أسنان مسنانة.',
      hoursTitle: 'أوقات العمل',
      hoursNote: 'الأوقات تحتاج تأكيداً من العيادة.',
      days: ['الإثنين – الجمعة', 'السبت', 'الأحد'],
      hoursVals: ['09:00 – 13:00 · 15:00 – 19:00', '09:00 – 14:00', 'مغلق'],
      addrTitle: 'العنوان',
      addr: 'إقامة هالة 2، عصام 112<br/>الطابق الأول، رقم 5 — مقابل Wafabank<br/>طريق مسنانة، طنجة 90000',
      dir: 'خط السير',
      mapTitle: 'كيف تجدنا'
    },
    footer: {
      tag: 'عيادة أسنان بطنجة — مسنانة',
      about: 'علاج الأسنان، تجميل الابتسامة وزرع الأسنان بطنجة. 24 سنة من الخبرة في خدمة صحة فمك.',
      colCare: 'العلاجات', colClinic: 'العيادة', colContact: 'اتصال',
      rights: 'جميع الحقوق محفوظة.',
      legalNote: 'المعلومات في هذا الموقع إرشادية ولا تُغني عن الاستشارة. الفحص السريري وحده يسمح بالتشخيص.',
      follow: 'تابعنا'
    },
    a11y: { menu: 'افتح القائمة', close: 'إغلاق', langPick: 'اختر اللغة', skip: 'انتقل إلى المحتوى', top: 'أعلى الصفحة' }
  }
};

module.exports = { CFG, SERVICE_GROUPS, T, REVIEWS, RATING };
