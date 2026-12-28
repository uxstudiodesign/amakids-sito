import type { Dictionary } from './index'

// English dictionary — translation of the official presentation document
// and site copy. Draft sections (story, neurodivergence)
// mirror the Italian drafts pending validation by the association.

export const en: Dictionary = {
  nav: {
    home: 'Home',
    chiSiamo: 'About us',
    manifesto: 'The Manifesto',
    sostieni: 'Support Ama Kids',
    contatti: 'Contact',
    privacy: 'Privacy policy',
    contattaci: 'Contact us',
    apriMenu: 'Open menu',
    chiudiMenu: 'Close menu',
    saltaContenuto: 'Skip to content',
    navPrincipale: 'Main navigation',
    logoLabel: 'Ama Kids APS — go to homepage',
    lingua: 'Language',
  },
  footer: {
    esplora: 'Explore',
    contatti: 'Contact',
    statuto: 'Statute (PDF in Italian)',
    pagineSito: 'Site pages',
    aps: 'Social Promotion Association (APS)',
    codFisc: 'Tax code',
    claim: 'For every child, for every family',
  },
  home: {
    metaTitle: 'Ama Kids APS — Families, disability and neurodivergence in Messina',
    metaDesc:
      'Ama Kids APS supports families of children who have disabilities or are neurodivergent in Messina. We offer a listening ear, guidance and support for inclusion.',
    heroClaim: 'For every child, for every family',
    heroIntro: 'Ama Kids APS is a non-profit association that supports',
    heroSottotitolo:
      'families of children who have disabilities or are neurodivergent. We listen, offer guidance and work with the local community to help every child grow and feel included.',
    logoAlt: 'Ama Kids APS logo',
    ctaContatti: 'Contact us',
    ctaManifesto: 'Read the Manifesto',
    missioneTag: 'Our mission',
    missioneTitolo: 'What we do, every day',
    cards: [
      {
        titolo: 'Listening',
        testo:
          'Welcoming spaces and activities that respect the individual profile of each neurodivergence, plus peer-support spaces for parents.',
      },
      {
        titolo: 'Guidance',
        testo:
          'Guidance through the assessment and diagnostic journey, with clear information on rights, resources and opportunities.',
      },
      {
        titolo: 'Inclusion',
        testo:
          'Promoting real, meaningful inclusion — not merely formal — in everyday, school and social life.',
      },
      {
        titolo: 'Community collaboration',
        testo:
          'Networking and coordination among everyone involved: schools, health services, local authorities and the community.',
      },
    ],
    citazioneLabel: 'Our vision',
    citazione:
      'We believe every child has the right to grow up respected in their neurodivergent identity, and that diagnosis, support and adequate educational opportunities are rights — not privileges.',
    storiaTag: 'Our story',
    storiaTitolo: 'How Ama Kids was born',
    storiaTeaser:
      'Ama Kids is that feeling of hope that arises when a family stops feeling alone. It was born from the journey of a family in Messina and the desire to turn that experience into concrete help for all the others.',
    storiaLink: 'Learn more about us →',
    aiutoTitolo: 'How to help us',
    sostieniTesto: 'A donation of any amount helps us offer families a listening ear and guidance.',
    sostieniCta: 'How to donate',
    contattoTitolo: 'Contact us',
    contattoTesto:
      'Have a question or want to collaborate? Write to us: we reply within 2-3 working days.',
    contattoCta: 'Go to contact page',
  },
  chiSiamo: {
    metaTitle: 'About us — Ama Kids APS',
    metaDesc:
      'The story and mission of Ama Kids APS: how the idea was born, what the association wants to be, and our approach to neurodivergence.',
    tag: 'About us',
    titolo: 'A family, then a community',
    ideaTitolo: 'How the Ama Kids idea was born',
    storia: [
      'Ama Kids is that feeling of hope that arises when a family stops feeling alone. It was born from the journey of a family in Messina that, faced with a diagnosis, chose not to close in on itself but to search, study and build.',
      'From that journey — made of questions, waiting, and small and great victories — came the awareness that no family should have to go through all of this without a community by its side.',
      'That is why Ama Kids APS was born: to turn a personal experience into a shared space of welcome, knowledge and concrete action, in Messina, for every child and for every family.',
    ],
    miracoli: 'Miracles must be protected',
    cosaTitolo: 'What Ama Kids APS wants to be',
    missione: [
      'Our goal is to place the child at the centre of the educational, relational and social project, fostering dialogue among family, school, health services and institutions.',
      'Ama Kids APS acts as a link between all the actors revolving around the child: the family, the school, health and social-educational services, local authorities and institutions.',
      'We are available to build shared pathways, training moments, discussion tables and coordination initiatives, to foster mutual understanding, continuity of interventions and coordinated responses.',
    ],
    neuroTitolo: 'Ama Kids and neurodivergence',
    neuro: [
      'Neurodiversity is the natural variability of the human brain: different ways of perceiving, learning, communicating and being in the world. Autism, ADHD, specific learning disorders and other forms of neurodivergence are not errors to be corrected, but ways of functioning to be understood and respected.',
      '“Neurodiversity may be every bit as crucial for the human race as biodiversity is for life in general” (Harmon, 2004). Just as biodiversity makes an ecosystem strong, the variety of ways of thinking makes a community rich.',
      'That is why every Ama Kids intervention starts from the child and their specific functioning profile: it is the environment that must adapt to the child, never the other way around.',
    ],
    ctaManifesto: 'Read the Manifesto',
    ctaContatti: 'Contact us',
  },
  manifesto: {
    metaTitle: 'The Manifesto — Ama Kids APS',
    metaDesc:
      'The Ama Kids APS presentation document: the child at the centre, the five operating principles, the need we respond to and our goals.',
    tag: 'Presentation document',
    titoloPre: 'For every child, ',
    titoloEm: 'for every family.',
    intro:
      'Ama Kids APS is a non-profit association that supports families of children who have disabilities or are neurodivergent. We listen, offer guidance and work with the local community to help every child grow and feel included.',
    chiSiamoTag: 'Who we are',
    centroTitolo: 'The child at the centre',
    centro: [
      'Our goal is to place the child at the centre of the educational, relational and social project, fostering dialogue among family, school, health services and institutions.',
      'We believe every child has the right to grow up respected in their neurodivergent identity, and that diagnosis, support and adequate educational opportunities are rights — not privileges.',
    ],
    citazioneAlleanza:
      'Collaboration among family, school and services is essential for the child’s wellbeing. Institutions can become concrete allies of families — when there is listening, coordination and shared responsibility.',
    approccioTag: 'Our approach',
    principiTitolo: 'Five operating principles',
    principioLabel: 'Principle',
    principi: [
      {
        numero: 'I',
        titolo: 'The child first',
        testo: 'Every intervention starts from the child and their specific functioning profile.',
      },
      {
        numero: 'II',
        titolo: 'Family as protagonist',
        testo:
          'Active involvement of the family at every stage of the journey, as a partner rather than a recipient.',
      },
      {
        numero: 'III',
        titolo: 'Networking',
        testo:
          'Coordination among everyone involved: schools, health services, local authorities and the community.',
      },
      {
        numero: 'IV',
        titolo: 'Contexts and accessibility',
        testo: 'Attention to the child’s living environments and their real accessibility.',
      },
      {
        numero: 'V',
        titolo: 'Real inclusion',
        testo: 'Promoting concrete, meaningful inclusion — not merely formal.',
      },
    ],
    bisognoTag: 'The need we respond to',
    bisognoTitolo: 'Complex, fragmented journeys',
    ostacoliIntro: 'Every day, many families face obstacles that slow them down and isolate them:',
    ostacoli: [
      'Long waiting times for assessment and care.',
      'Difficult dialogue with schools.',
      'Complex procedures for certifications and support.',
      'Little continuity among health, educational and social services.',
      'A sense of disorientation and isolation.',
    ],
    citazioneRischio:
      'In this scenario, the risk is that the child remains at the centre of the difficulties, but not at the centre of the answers.',
    funzioneTag: 'Our role',
    ponteTitolo: 'A communication and operational bridge',
    ponteIntro: 'Ama Kids APS acts as a link between all the actors revolving around the child:',
    attori: [
      'Child and family',
      'School',
      'Health and social-educational services',
      'Local authorities and institutions',
    ],
    ponteTesto:
      'We are available to build shared pathways, training moments, discussion tables and coordination initiatives, to foster mutual understanding, continuity of interventions and coordinated responses.',
    obiettiviTitolo: 'Our goals',
    obiettivi: [
      'Welcoming spaces and activities that respect the individual profile of each neurodivergence.',
      'Pathways that value skills, interests and forms of expression.',
      'Guidance through the assessment and diagnostic journey.',
      'Support in the dialogue with schools and services.',
      'Peer-support and discussion spaces for parents.',
      'Continuous training of our staff.',
      'Support for participation in everyday, school and social life.',
      'Help in understanding the child’s needs.',
      'Clear information on rights, resources and opportunities.',
    ],
    claimFinale: 'For every child, for every family.',
    downloadHeading: 'Download the document',
    downloadTitolo: 'The full document',
    downloadDesc:
      'The complete Ama Kids APS presentation document (in Italian), laid out and ready to read or print.',
    downloadEtichetta: 'Download the PDF',
  },
  sostieni: {
    metaTitle: 'Support Ama Kids APS — Make a donation',
    metaDesc: 'Support the work of Ama Kids APS in Messina with a donation of any amount. Find the IBAN and payment reference for your bank transfer.',
    tag: 'Make a donation',
    titolo: 'Support Ama Kids',
    intro: 'Your donation helps us listen to families, guide them through local services and bring families and schools together.',
    comeTitolo: 'Donate by bank transfer',
    istruzioni: 'Choose any amount and make a bank transfer to Ama Kids APS. There’s no need to sign up or fill in any forms.',
    causaleLabel: 'Payment reference',
    copia: 'Copy IBAN',
    copiato: 'IBAN copied',
    erroreCopia: 'Select the IBAN and copy it manually.',
  },
  contatti: {
    metaTitle: 'Contact — Ama Kids APS',
    metaDesc:
      'Contact Ama Kids APS: contact form, email, phone and the address of our office at Via Pisa 7, Messina.',
    tag: 'Contact',
    titolo: 'We are here for you',
    sottotitolo:
      'Write to us using the form below or use the direct contacts: we reply within 2-3 working days.',
    formTitolo: 'Send us a message',
    riferimentiTitolo: 'Direct contacts',
    mappaTitolo: 'Open the map',
    mappaTesto: 'opens in Google Maps, in a new tab.',
    datiTitolo: 'Legal details',
    sedeLabel: 'Registered office:',
  },
  form: {
    nome: 'Full name',
    email: 'Email',
    telefono: 'Phone',
    telefonoNota: '(optional)',
    oggetto: 'Subject',
    oggettoPlaceholder: 'Choose a subject…',
    oggetti: [
      'General information',
      'Donations',
      'Collaboration and volunteering',
      'Other',
    ],
    messaggio: 'Message',
    privacyPre: 'I have read the',
    privacyLink: 'privacy policy',
    privacyPost: 'and I consent to the processing of my data in order to answer my request.',
    honeypot: 'Do not fill in this field:',
    invia: 'Send message',
    invio: 'Sending…',
    successoTitolo: 'Thank you! Your message has arrived.',
    successoTesto: 'We will reply within 2-3 working days.',
    errorePre: 'Something went wrong. You can write to us directly at',
    errori: {
      nome: 'Enter your full name (at least 2 characters).',
      email: 'Enter a valid email address, e.g. name@example.com.',
      telefono: 'The phone number can only contain digits, spaces and the + sign.',
      oggetto: 'Choose the subject of your message from the list.',
      messaggioMin: 'Write a message of at least 10 characters.',
      messaggioMax: 'The message can contain at most 2000 characters.',
      privacy: 'To send the message you need to accept the privacy policy.',
    },
  },
  privacy: {
    metaTitle: 'Privacy policy — Ama Kids APS',
    metaDesc:
      'Privacy notice on the processing of personal data for the Ama Kids APS website, under Regulation (EU) 2016/679 (GDPR).',
    tag: 'Privacy policy',
    titolo: 'Privacy notice on the processing of personal data',
    contattoPre: 'For any request concerning your data you can write to',
    sezioni: [
      {
        titolo: 'Data controller',
        paragrafi: [
          'The data controller is Ama Kids — Associazione di Promozione Sociale, with registered office at Via Pisa 7 — 98122 Messina, Italy, tax code 97148240837.',
        ],
      },
      {
        titolo: 'What data we process and why',
        paragrafi: [
          'Contact form. If you write to us through the form, we process the data you enter (full name, email, optional phone number, subject and content of the message) for the sole purpose of answering your request. The legal basis is your consent, given by ticking the dedicated box before sending.',
          'Browsing data. This is a static website and it does not use profiling cookies. Any visit statistics are collected in aggregate, anonymous form, without cookies and without identifying visitors.',
        ],
      },
      {
        titolo: 'Retention and recipients',
        paragrafi: [
          'Messages received through the form are delivered to amministrazione@amakidsaps.it and kept for the time needed to handle the request. We do not share your data with third parties for commercial purposes. The technical form-forwarding service acts as a supplier of the website and processes the data exclusively to deliver the message to us.',
        ],
      },
      {
        titolo: 'Your rights',
        paragrafi: [
          'Under articles 15-22 of Regulation (EU) 2016/679 (GDPR) you can at any time request access to, rectification, erasure or restriction of the processing of your data, or object to the processing, by writing to amministrazione@amakidsaps.it. You also have the right to lodge a complaint with the Italian Data Protection Authority (Garante per la protezione dei dati personali).',
        ],
      },
      {
        titolo: 'Updates',
        paragrafi: [
          'This notice may be updated: the version published on this page is the one in force. Last updated: July 2026.',
        ],
      },
    ],
  },
  notFound: {
    metaTitle: 'Page not found — Ama Kids APS',
    metaDesc: 'The page you are looking for does not exist or has been moved.',
    titolo: 'Page not found',
    testo: 'The page you are looking for does not exist or has been moved. Go back to the homepage to keep browsing.',
    cta: 'Back to homepage',
  },
}
