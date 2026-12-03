/* =========================================================
   LANGUAGES — English (default), French, Arabic.

   The pages are written in English. When another language is
   chosen, every text on the page that appears in the dictionary
   below is replaced. To fix a translation, edit the right side.
   To translate a new text, add a line:  "English text": "Translation",
   (texts that contain <em> are matched with their HTML, e.g. "Selected <em>works</em>")
   ========================================================= */

const LANGS = { en: "EN", fr: "FR", ar: "ع" };
const LANG = (() => {
  try { const l = localStorage.getItem("wm-lang"); return LANGS[l] ? l : "en"; } catch (e) { return "en"; }
})();

const DICT = {
  fr: {
    // ---------- menu, footer, buttons ----------
    "Home": "Accueil", "About": "À propos", "Services": "Services", "Work": "Projets", "Contact": "Contact",
    "Let's talk": "Parlons-en", "Graphic Designer": "Graphiste",
    "Have an idea in mind?": "Une idée en tête ?", "Let's work together": "Travaillons ensemble",
    "Pages": "Pages", "Follow": "Suivez-moi", "Témara, Morocco": "Témara, Maroc",
    "Back to top ↑": "Retour en haut ↑", "All rights reserved.": "Tous droits réservés.",
    "See": "Voir", "View": "Voir", "Explore": "Explorer", "Play": "Lire", "Zoom": "Zoom", "Open": "Ouvrir", "Enter": "Entrer", "Next": "Suivant",
    "works": "projets", "→": "→", "All work": "Tout", "All": "Tout",

    // ---------- home ----------
    "Available for freelance projects": "Disponible pour des projets freelance",
    "Creative": "Créatif ·", "Video Editor": "Monteur vidéo", "Motion Designer": "Motion designer", "Illustrator": "Illustrateur", "Photographer": "Photographe",
    "Welcome to my gallery. I craft scroll-stopping visuals, cinematic edits and illustrations that help brands build their identity and grow their audience.":
      "Bienvenue dans ma galerie. Je crée des visuels qui arrêtent le scroll, des montages cinématiques et des illustrations qui aident les marques à construire leur identité et à développer leur audience.",
    "Enter the gallery": "Entrer dans la galerie", "Who am I?": "Qui suis-je ?", "Scroll": "Défiler", "Portfolio © 2026": "Portfolio © 2026",
    "Graphic Design": "Design graphique", "Video Editing": "Montage vidéo", "Motion & Animation": "Motion & animation",
    "Social Media Visuals": "Visuels réseaux sociaux", "Illustration": "Illustration", "Photography": "Photographie", "Branding": "Branding",
    "( Hello )": "( Bonjour )",
    "I'm Mehdi — a graphic designer, video editor and artist. I design for screens, I draw on <em>paper &amp; pixels</em>, and I shoot photos and videos with nothing but a phone.":
      "Je suis Mehdi — graphiste, monteur vidéo et artiste. Je conçois pour les écrans, je dessine sur <em>papier &amp; pixels</em>, et je photographie et filme avec un simple téléphone.",
    "More about me": "En savoir plus", "( The Exhibition )": "( L'exposition )",
    "Selected <em>works</em>": "Projets <em>sélectionnés</em>",
    "Scroll to walk through the gallery →": "Faites défiler pour parcourir la galerie →",
    "See the full gallery": "Voir toute la galerie", "( What I do )": "( Ce que je fais )",
    "Four rooms, <em>one eye</em>": "Quatre salles, <em>un seul regard</em>", "All services": "Tous les services",
    "Video": "Vidéo", "Art": "Art", "Branding, posts, carousels, print…": "Branding, posts, carrousels, print…",
    "Reels, ads, motion, YouTube…": "Reels, pubs, motion, YouTube…", "On paper & digital": "Sur papier & en digital", "Shot by me": "Photographié par moi",
    "Years at Think Group": "Années chez Think Group", "Creative tools mastered": "Outils créatifs maîtrisés", "Creative services": "Services créatifs",

    // ---------- categories ----------
    "Logos & Branding": "Logos & branding", "Social Media Posts": "Posts réseaux sociaux", "Carousels": "Carrousels",
    "Ad Creatives": "Créas publicitaires", "Photo Manipulation": "Photomontage", "Print": "Print", "Posters": "Affiches",
    "Flyers": "Flyers", "Roll-ups": "Roll-ups", "Banners": "Banderoles", "Books & Magazines": "Livres & magazines", "Cups": "Tasses",
    "T-shirts": "T-shirts", "Truck Printing": "Habillage de camions", "Landing Pages": "Landing pages", "Ebooks": "E-books",
    "Illustrated Stories": "Histoires illustrées", "Reels": "Reels", "Video Ads": "Pubs vidéo", "Promotions": "Promotions",
    "Motion Graphics": "Motion graphics", "Intros": "Intros", "YouTube Videos": "Vidéos YouTube", "Animated Films": "Films d'animation",
    "Podcasts": "Podcasts", "On Paper": "Sur papier", "Digital Art": "Art digital",
    "Business": "Business", "Cars & Tires": "Auto & pneus", "Education": "Éducation", "Food": "Alimentation",
    "Forums & Seminars": "Forums & séminaires", "Industrial": "Industrie", "Insurance": "Assurance", "Islamic": "Islamique",
    "Marketing": "Marketing", "Medical": "Médical", "Personal Branding": "Personal branding", "Phones": "Téléphones",

    // ---------- about ----------
    "( 01 ) — About me": "( 01 ) — À propos", "The artist": "L'artiste", "behind the work": "derrière l'œuvre",
    "3+ years at Think Group": "3+ ans chez Think Group",
    "A creative designer &amp; video editor obsessed with <em>visual impact</em>.": "Un designer créatif &amp; monteur vidéo obsédé par <em>l'impact visuel</em>.",
    "I'm Mehdi Wahbi, a Graphic Designer & Video Editor based in Témara, Morocco, with more than 3 years of experience at Think Group. I specialize in visual content for social media, video editing, adapting digital assets across formats and staying true to every brand's guidelines.":
      "Je suis Mehdi Wahbi, graphiste & monteur vidéo basé à Témara, au Maroc, avec plus de 3 ans d'expérience chez Think Group. Je suis spécialisé dans les contenus visuels pour les réseaux sociaux, le montage vidéo, l'adaptation des supports digitaux en multi-formats et le respect des chartes graphiques de chaque marque.",
    "Creative, rigorous and detail-oriented, I enjoy working with marketing and project teams and juggling several projects at once. Beyond the screen, I draw on paper and digitally, and I shoot photos and professional videos with nothing more than a phone.":
      "Créatif, rigoureux et attentif aux détails, j'aime travailler avec les équipes marketing et projet et gérer plusieurs projets à la fois. Au-delà de l'écran, je dessine sur papier et en digital, et je réalise des photos et des vidéos professionnelles avec un simple téléphone.",
    "My background is a bit different: I graduated as a specialized technician in software development, so I also speak HTML, CSS and JavaScript — which means I understand how design lives on the web.":
      "Mon parcours est un peu différent : je suis diplômé technicien spécialisé en développement informatique, je parle donc aussi HTML, CSS et JavaScript — je comprends comment le design vit sur le web.",
    "Years of experience": "Années d'expérience", "Creative tools": "Outils créatifs", "Languages spoken": "Langues parlées", "See my Behance": "Voir mon Behance",
    "( 02 ) — What I do daily": "( 02 ) — Mon quotidien", "Highly <em>skilled</em> in": "Mes <em>compétences</em> clés",
    "Social media & ads": "Réseaux sociaux & pubs", "Visual content for social networks and advertising campaigns.": "Contenus visuels pour les réseaux sociaux et les campagnes publicitaires.",
    "Reels & promo videos": "Reels & vidéos promo", "Editing Reels, promotional videos and corporate content.": "Montage de Reels, vidéos promotionnelles et contenus corporate.",
    "Brand guidelines": "Chartes graphiques", "Adapting brand guidelines and declining visuals across every format.": "Adaptation des chartes graphiques et déclinaison des visuels sur tous les formats.",
    "Retouch & motion": "Retouche & motion", "Photo retouching, mockups, animations and subtitling.": "Retouche photo, mockups, animations et sous-titrage.",
    "Design & video": "Design & vidéo", "Complementary": "Compétences complémentaires", "Soft skills": "Savoir-être", "Languages": "Langues",
    "Creativity": "Créativité", "Attention to detail": "Sens du détail", "Organization": "Organisation", "Teamwork": "Travail en équipe",
    "Arabic — native": "Arabe — langue maternelle", "French — intermediate": "Français — intermédiaire", "English — intermediate": "Anglais — intermédiaire",
    "( 03 ) — Journey": "( 03 ) — Parcours", "Professional <em>experience</em>": "Expérience <em>professionnelle</em>",
    "May 2023 — Present": "Mai 2023 — Aujourd'hui", "Graphic Designer & Video Editor": "Graphiste & monteur vidéo",
    "Visual content for social media and advertising campaigns.": "Création de contenus visuels pour les réseaux sociaux et les campagnes publicitaires.",
    "Adapting brand guidelines and multi-format declinations.": "Adaptation des chartes graphiques et déclinaisons multi-formats.",
    "Collaborating with marketing and project teams.": "Collaboration avec les équipes marketing et projet.",
    "May 2021 — Jun 2021": "Mai 2021 — Juin 2021", "Final-year project": "Projet de fin d'études",
    "Built a leave-management web application.": "Réalisation d'une application web de gestion des congés.",
    "Mar 2021 — Apr 2021": "Mars 2021 — Avril 2021", "Front-End Development Intern": "Stagiaire en développement Front-End",
    "Took part in the front-end development of a web application.": "Participation au développement Front-End d'une application web.",
    "( 04 ) — Education": "( 04 ) — Formation", "Where I <em>learned</em>": "Où j'ai <em>appris</em>",
    "Specialized Technician Diploma in Software Development": "Diplôme de Technicien Spécialisé en Développement Informatique",
    "Web and software development: HTML, CSS, JavaScript, C#, SQL and WordPress.": "Développement web et logiciel : HTML, CSS, JavaScript, C#, SQL et WordPress.",
    "Baccalaureate in Life & Earth Sciences": "Baccalauréat Sciences de la Vie et de la Terre", "High school diploma, science track.": "Baccalauréat, filière scientifique.",

    // ---------- services ----------
    "( 02 ) — Services": "( 02 ) — Services", "What I can": "Ce que je peux", "create for you": "créer pour vous",
    "From a single post to a complete visual identity — design, motion, art and content, all crafted by one creative eye.":
      "D'un simple post à une identité visuelle complète — design, motion, art et contenu, réalisés par un seul regard créatif.",
    "Graphic Design & Branding": "Design graphique & branding",
    "Logos, visual identities, posters, mockups and brand guidelines declined across every format your brand needs.":
      "Logos, identités visuelles, affiches, mockups et chartes graphiques déclinés sur tous les formats dont votre marque a besoin.",
    "Logo": "Logo", "Identity": "Identité",
    "Impactful posts, carousels, stories and ad creatives designed to stop the scroll and drive engagement.":
      "Posts percutants, carrousels, stories et créas publicitaires conçus pour arrêter le scroll et générer de l'engagement.",
    "Posts": "Posts", "Ads": "Pubs", "Video Editing & Motion": "Montage vidéo & motion",
    "Reels, promotional and corporate videos, motion graphics and subtitling — with rhythm, color grading and sound design.":
      "Reels, vidéos promotionnelles et corporate, motion graphics et sous-titrage — avec rythme, étalonnage et sound design.",
    "Motion": "Motion", "Subtitles": "Sous-titres", "Traditional & Digital Drawing": "Dessin traditionnel & digital",
    "Hand-drawn sketches on paper and digital illustrations — portraits, characters and custom artwork.":
      "Croquis dessinés à la main sur papier et illustrations digitales — portraits, personnages et œuvres sur mesure.",
    "Paper": "Papier", "Digital": "Digital", "Portrait": "Portrait", "Photography & Retouching": "Photographie & retouche",
    "Product and portrait shoots, photo manipulation, color correction and high-end retouching.":
      "Shootings produit et portrait, photomontage, correction colorimétrique et retouche haut de gamme.",
    "Photo": "Photo", "Retouch": "Retouche", "Manipulation": "Montage photo", "Mobile Videography": "Vidéo mobile",
    "Professional-looking video content shot on smartphone — fast, flexible and perfect for social platforms.":
      "Des vidéos au rendu professionnel tournées au smartphone — rapides, flexibles et parfaites pour les réseaux sociaux.",
    "Shooting": "Tournage", "Content": "Contenu", "UGC": "UGC",
    "( 03 ) — Process": "( 03 ) — Méthode", "How we'll <em>work</em> together": "Comment nous allons <em>travailler</em> ensemble",
    "Discover": "Découvrir", "We talk about your brand, goals and audience. I gather references and define a clear direction.":
      "On parle de votre marque, de vos objectifs et de votre audience. Je rassemble des références et je définis une direction claire.",
    "Concept": "Concept", "Moodboards, sketches and first drafts. We pick the strongest idea together.": "Moodboards, croquis et premières pistes. On choisit ensemble la meilleure idée.",
    "Create": "Créer", "Design, editing and animation with attention to every detail, color and frame.": "Design, montage et animation avec une attention à chaque détail, couleur et image.",
    "Deliver": "Livrer", "Final files in every format you need, ready to publish — plus revisions until it's perfect.":
      "Fichiers finaux dans tous les formats nécessaires, prêts à publier — avec des retouches jusqu'à la perfection.",

    // ---------- work ----------
    "( 03 ) — The Gallery": "( 03 ) — La galerie", "My work,": "Mon travail,", "on display": "en exposition",
    "Every piece here was designed, edited, drawn or shot by me. Pick a room and take a walk.":
      "Chaque pièce ici a été conçue, montée, dessinée ou photographiée par moi. Choisissez une salle et promenez-vous.",

    // ---------- contact ----------
    "( 04 ) — Contact": "( 04 ) — Contact", "Got a project?": "Un projet ?", "Let's talk.": "Parlons-en.",
    "Tell me about your idea — I usually reply within 24 hours.": "Parlez-moi de votre idée — je réponds généralement sous 24 heures.",
    "Your name": "Votre nom", "Your email": "Votre email", "Service": "Service", "Drawing & Illustration": "Dessin & illustration",
    "Tell me about your project": "Parlez-moi de votre projet", "Send message": "Envoyer", "Email": "Email", "Based in": "Basé à",
    "John Doe": "Jean Dupont", "Hi Mehdi, I need...": "Bonjour Mehdi, j'ai besoin de...",

    // ---------- project pages ----------
    "← Back to gallery": "← Retour à la galerie", "Client": "Client", "Role": "Rôle", "Year": "Année", "Tools": "Outils",
    "( About the project )": "( À propos du projet )", "View on Behance": "Voir sur Behance", "Next project": "Projet suivant",
    "Social media visuals": "Visuels réseaux sociaux", "Personal artwork": "Œuvre personnelle",
    "Photo manipulation & compositing": "Photomontage & compositing", "Product photo manipulation": "Photomontage produit",
    "Compositing, lighting & color grading": "Compositing, éclairage & étalonnage", "Character design & digital painting": "Character design & peinture digitale",
    "Visual identity & social media posts": "Identité visuelle & posts réseaux sociaux",
    "A series of social media posts for ARZ Assurances — clear insurance messaging turned into bold, consistent visuals that follow the brand's guidelines from one post to the next.":
      "Une série de posts pour ARZ Assurances — des messages d'assurance clairs transformés en visuels forts et cohérents qui respectent la charte de la marque d'un post à l'autre.",
    "How immersive can gaming become? Through photo manipulation, digital compositing and cinematic lighting, a gamer faces the chaos of his own screen — dinosaurs, explosions and soldiers stepping out of the monitor into real life.":
      "Jusqu'où peut aller l'immersion du jeu vidéo ? Grâce au photomontage, au compositing et à un éclairage cinématique, un joueur affronte le chaos de son propre écran — dinosaures, explosions et soldats sortent du moniteur pour entrer dans la vraie vie.",
    "Blending product photography with surreal calmness and natural light — a few light and shadow adjustments that take the product to another level.":
      "Mêler photo produit, calme surréaliste et lumière naturelle — quelques ajustements d'ombre et de lumière qui font passer le produit à un autre niveau.",
    "Compositing, lighting effects and color grading built around one idea: visual energy. Fire meets ice in a dynamic basketball poster.":
      "Compositing, effets de lumière et étalonnage autour d'une seule idée : l'énergie visuelle. Le feu rencontre la glace dans une affiche de basket dynamique.",
    "Exploring character design, concept art and digital painting — the full journey of a fighting panda, from the first sketch to the final render.":
      "Une exploration du character design, du concept art et de la peinture digitale — le parcours complet d'un panda combattant, du premier croquis au rendu final.",
    "Visual identity and social media posts for Entelegent, with a series of close-ups on the details of the design.":
      "Identité visuelle et posts réseaux sociaux pour Entelegent, avec une série de gros plans sur les détails du design.",
  },

  ar: {
    // ---------- menu, footer, buttons ----------
    "Home": "الرئيسية", "About": "من أنا", "Services": "الخدمات", "Work": "أعمالي", "Contact": "تواصل",
    "Let's talk": "لنتحدث", "Graphic Designer": "مصمم غرافيك",
    "Have an idea in mind?": "عندك فكرة؟", "Let's work together": "لنعمل معاً",
    "Pages": "الصفحات", "Follow": "تابعني", "Témara, Morocco": "تمارة، المغرب",
    "Back to top ↑": "العودة للأعلى ↑", "All rights reserved.": "جميع الحقوق محفوظة.",
    "See": "شاهد", "View": "عرض", "Explore": "اكتشف", "Play": "تشغيل", "Zoom": "تكبير", "Open": "افتح", "Enter": "ادخل", "Next": "التالي",
    "works": "عمل", "→": "←", "All work": "كل الأعمال", "All": "الكل",

    // ---------- home ----------
    "Available for freelance projects": "متاح لمشاريع العمل الحر",
    "Creative": "مبدع ·", "Video Editor": "مونتير فيديو", "Motion Designer": "مصمم موشن", "Illustrator": "رسام", "Photographer": "مصور",
    "Welcome to my gallery. I craft scroll-stopping visuals, cinematic edits and illustrations that help brands build their identity and grow their audience.":
      "مرحباً بك في معرضي. أصمم محتوى بصرياً يوقف التمرير، ومونتاجاً سينمائياً ورسومات تساعد العلامات التجارية على بناء هويتها وتنمية جمهورها.",
    "Enter the gallery": "ادخل المعرض", "Who am I?": "من أنا؟", "Scroll": "مرّر", "Portfolio © 2026": "معرض الأعمال © 2026",
    "Graphic Design": "التصميم الغرافيكي", "Video Editing": "المونتاج", "Motion & Animation": "الموشن والأنيميشن",
    "Social Media Visuals": "تصاميم السوشيال ميديا", "Illustration": "الرسم", "Photography": "التصوير", "Branding": "الهوية البصرية",
    "( Hello )": "( مرحباً )",
    "I'm Mehdi — a graphic designer, video editor and artist. I design for screens, I draw on <em>paper &amp; pixels</em>, and I shoot photos and videos with nothing but a phone.":
      "أنا مهدي — مصمم غرافيك ومونتير فيديو وفنان. أصمم للشاشات، وأرسم على <em>الورق والبكسل</em>، وأصوّر الصور والفيديوهات بهاتف فقط.",
    "More about me": "المزيد عني", "( The Exhibition )": "( المعرض )",
    "Selected <em>works</em>": "أعمال <em>مختارة</em>",
    "Scroll to walk through the gallery →": "مرّر لتتجول في المعرض ←",
    "See the full gallery": "شاهد المعرض كاملاً", "( What I do )": "( ماذا أفعل )",
    "Four rooms, <em>one eye</em>": "أربع قاعات، <em>عين واحدة</em>", "All services": "كل الخدمات",
    "Video": "الفيديو", "Art": "الفن", "Branding, posts, carousels, print…": "هوية بصرية، منشورات، كاروسيل، مطبوعات…",
    "Reels, ads, motion, YouTube…": "ريلز، إعلانات، موشن، يوتيوب…", "On paper & digital": "على الورق ورقمياً", "Shot by me": "بعدستي",
    "Years at Think Group": "سنوات في Think Group", "Creative tools mastered": "أداة إبداعية أتقنها", "Creative services": "خدمات إبداعية",

    // ---------- categories ----------
    "Logos & Branding": "الشعارات والهوية البصرية", "Social Media Posts": "منشورات السوشيال ميديا", "Carousels": "كاروسيل",
    "Ad Creatives": "تصاميم إعلانية", "Photo Manipulation": "التلاعب بالصور", "Print": "المطبوعات", "Posters": "ملصقات",
    "Flyers": "فلايرز", "Roll-ups": "رول أب", "Banners": "لافتات", "Books & Magazines": "كتب ومجلات", "Cups": "أكواب",
    "T-shirts": "تيشيرتات", "Truck Printing": "الطباعة على الشاحنات", "Landing Pages": "صفحات الهبوط", "Ebooks": "كتب إلكترونية",
    "Illustrated Stories": "قصص مصورة", "Reels": "ريلز", "Video Ads": "إعلانات فيديو", "Promotions": "فيديوهات ترويجية",
    "Motion Graphics": "موشن غرافيك", "Intros": "مقدمات", "YouTube Videos": "فيديوهات يوتيوب", "Animated Films": "أفلام أنيميشن",
    "Podcasts": "بودكاست", "On Paper": "على الورق", "Digital Art": "فن رقمي",
    "Business": "أعمال", "Cars & Tires": "سيارات وإطارات", "Education": "تعليم", "Food": "أكل ومطاعم",
    "Forums & Seminars": "منتديات وندوات", "Industrial": "صناعة", "Insurance": "تأمين", "Islamic": "إسلامي",
    "Marketing": "تسويق", "Medical": "طبي", "Personal Branding": "العلامة الشخصية", "Phones": "هواتف",

    // ---------- about ----------
    "( 01 ) — About me": "( 01 ) — من أنا", "The artist": "الفنان", "behind the work": "وراء الأعمال",
    "3+ years at Think Group": "+3 سنوات في Think Group",
    "A creative designer &amp; video editor obsessed with <em>visual impact</em>.": "مصمم مبدع ومونتير فيديو مهووس <em>بالتأثير البصري</em>.",
    "I'm Mehdi Wahbi, a Graphic Designer & Video Editor based in Témara, Morocco, with more than 3 years of experience at Think Group. I specialize in visual content for social media, video editing, adapting digital assets across formats and staying true to every brand's guidelines.":
      "أنا مهدي وهبي، مصمم غرافيك ومونتير فيديو مقيم في تمارة، المغرب، بخبرة تفوق 3 سنوات في Think Group. متخصص في المحتوى البصري للسوشيال ميديا، والمونتاج، وتكييف المحتوى الرقمي مع مختلف الأحجام، واحترام الهوية البصرية لكل علامة.",
    "Creative, rigorous and detail-oriented, I enjoy working with marketing and project teams and juggling several projects at once. Beyond the screen, I draw on paper and digitally, and I shoot photos and professional videos with nothing more than a phone.":
      "مبدع ودقيق ومهتم بالتفاصيل، أحب العمل مع فرق التسويق والمشاريع وإدارة عدة مشاريع في نفس الوقت. بعيداً عن الشاشة، أرسم على الورق ورقمياً، وأصوّر صوراً وفيديوهات احترافية بهاتف فقط.",
    "My background is a bit different: I graduated as a specialized technician in software development, so I also speak HTML, CSS and JavaScript — which means I understand how design lives on the web.":
      "مساري مختلف قليلاً: تخرجت تقنياً متخصصاً في تطوير المعلوميات، لذلك أتقن أيضاً HTML وCSS وJavaScript — أي أنني أفهم كيف يعيش التصميم على الويب.",
    "Years of experience": "سنوات من الخبرة", "Creative tools": "أداة إبداعية", "Languages spoken": "لغات أتحدثها", "See my Behance": "شاهد حسابي على Behance",
    "( 02 ) — What I do daily": "( 02 ) — ما أقوم به يومياً", "Highly <em>skilled</em> in": "<em>مهاراتي</em> الأساسية",
    "Social media & ads": "السوشيال ميديا والإعلانات", "Visual content for social networks and advertising campaigns.": "محتوى بصري لمواقع التواصل والحملات الإعلانية.",
    "Reels & promo videos": "ريلز وفيديوهات ترويجية", "Editing Reels, promotional videos and corporate content.": "مونتاج الريلز والفيديوهات الترويجية ومحتوى الشركات.",
    "Brand guidelines": "الهوية البصرية", "Adapting brand guidelines and declining visuals across every format.": "تكييف الهوية البصرية وتطبيقها على جميع الأحجام.",
    "Retouch & motion": "الريتوش والموشن", "Photo retouching, mockups, animations and subtitling.": "ريتوش الصور، الموك أب، الأنيميشن والترجمة.",
    "Design & video": "التصميم والفيديو", "Complementary": "مهارات تكميلية", "Soft skills": "المهارات الشخصية", "Languages": "اللغات",
    "Creativity": "الإبداع", "Attention to detail": "الدقة في التفاصيل", "Organization": "التنظيم", "Teamwork": "العمل الجماعي",
    "Arabic — native": "العربية — اللغة الأم", "French — intermediate": "الفرنسية — مستوى متوسط", "English — intermediate": "الإنجليزية — مستوى متوسط",
    "( 03 ) — Journey": "( 03 ) — المسار", "Professional <em>experience</em>": "الخبرة <em>المهنية</em>",
    "May 2023 — Present": "ماي 2023 — حالياً", "Graphic Designer & Video Editor": "مصمم غرافيك ومونتير فيديو",
    "Visual content for social media and advertising campaigns.": "إنشاء محتوى بصري للسوشيال ميديا والحملات الإعلانية.",
    "Adapting brand guidelines and multi-format declinations.": "تكييف الهوية البصرية وتطبيقها على مختلف الأحجام.",
    "Collaborating with marketing and project teams.": "التعاون مع فرق التسويق والمشاريع.",
    "May 2021 — Jun 2021": "ماي 2021 — يونيو 2021", "Final-year project": "مشروع التخرج", "OFPPT — Témara": "OFPPT — تمارة",
    "Built a leave-management web application.": "إنجاز تطبيق ويب لتدبير العطل.",
    "Mar 2021 — Apr 2021": "مارس 2021 — أبريل 2021", "Front-End Development Intern": "متدرب في تطوير الواجهات الأمامية",
    "Took part in the front-end development of a web application.": "المشاركة في تطوير الواجهة الأمامية لتطبيق ويب.",
    "( 04 ) — Education": "( 04 ) — التكوين", "Where I <em>learned</em>": "أين <em>تعلّمت</em>",
    "Specialized Technician Diploma in Software Development": "دبلوم تقني متخصص في تطوير المعلوميات",
    "Web and software development: HTML, CSS, JavaScript, C#, SQL and WordPress.": "تطوير الويب والبرمجيات: HTML وCSS وJavaScript وC# وSQL وWordPress.",
    "Baccalaureate in Life & Earth Sciences": "باكالوريا علوم الحياة والأرض", "Lycée Mohamed Abd El Jabri": "ثانوية محمد عابد الجابري",
    "High school diploma, science track.": "شهادة الباكالوريا، شعبة علمية.",

    // ---------- services ----------
    "( 02 ) — Services": "( 02 ) — الخدمات", "What I can": "ما يمكنني", "create for you": "أن أصنعه لك",
    "From a single post to a complete visual identity — design, motion, art and content, all crafted by one creative eye.":
      "من منشور واحد إلى هوية بصرية كاملة — تصميم، موشن، فن ومحتوى، كلها بعين إبداعية واحدة.",
    "Graphic Design & Branding": "التصميم الغرافيكي والهوية البصرية",
    "Logos, visual identities, posters, mockups and brand guidelines declined across every format your brand needs.":
      "شعارات، هويات بصرية، ملصقات، موك أب ودلائل الهوية مطبّقة على كل الأحجام التي تحتاجها علامتك.",
    "Logo": "شعار", "Identity": "هوية",
    "Impactful posts, carousels, stories and ad creatives designed to stop the scroll and drive engagement.":
      "منشورات قوية، كاروسيل، ستوريز وتصاميم إعلانية توقف التمرير وتزيد التفاعل.",
    "Posts": "منشورات", "Ads": "إعلانات", "Video Editing & Motion": "المونتاج والموشن",
    "Reels, promotional and corporate videos, motion graphics and subtitling — with rhythm, color grading and sound design.":
      "ريلز، فيديوهات ترويجية وللشركات، موشن غرافيك وترجمة — بإيقاع وتصحيح ألوان وتصميم صوتي.",
    "Motion": "موشن", "Subtitles": "ترجمة", "Traditional & Digital Drawing": "الرسم التقليدي والرقمي",
    "Hand-drawn sketches on paper and digital illustrations — portraits, characters and custom artwork.":
      "رسومات يدوية على الورق ورسومات رقمية — بورتريهات، شخصيات وأعمال حسب الطلب.",
    "Paper": "ورق", "Digital": "رقمي", "Portrait": "بورتريه", "Photography & Retouching": "التصوير والريتوش",
    "Product and portrait shoots, photo manipulation, color correction and high-end retouching.":
      "تصوير المنتجات والبورتريه، التلاعب بالصور، تصحيح الألوان وريتوش احترافي.",
    "Photo": "صور", "Retouch": "ريتوش", "Manipulation": "تلاعب بالصور", "Mobile Videography": "التصوير بالهاتف",
    "Professional-looking video content shot on smartphone — fast, flexible and perfect for social platforms.":
      "فيديوهات بجودة احترافية مصورة بالهاتف — سريعة ومرنة ومثالية لمنصات التواصل.",
    "Shooting": "تصوير", "Content": "محتوى", "UGC": "UGC",
    "( 03 ) — Process": "( 03 ) — طريقة العمل", "How we'll <em>work</em> together": "كيف <em>سنعمل</em> معاً",
    "Discover": "الاكتشاف", "We talk about your brand, goals and audience. I gather references and define a clear direction.":
      "نتحدث عن علامتك وأهدافك وجمهورك. أجمع المراجع وأحدد اتجاهاً واضحاً.",
    "Concept": "الفكرة", "Moodboards, sketches and first drafts. We pick the strongest idea together.": "لوحات إلهام، رسومات أولية ومسودات. نختار معاً أقوى فكرة.",
    "Create": "الإنجاز", "Design, editing and animation with attention to every detail, color and frame.": "تصميم ومونتاج وأنيميشن مع الاهتمام بكل تفصيل ولون ولقطة.",
    "Deliver": "التسليم", "Final files in every format you need, ready to publish — plus revisions until it's perfect.":
      "الملفات النهائية بكل الأحجام التي تحتاجها، جاهزة للنشر — مع تعديلات حتى تصبح مثالية.",

    // ---------- work ----------
    "( 03 ) — The Gallery": "( 03 ) — المعرض", "My work,": "أعمالي،", "on display": "معروضة",
    "Every piece here was designed, edited, drawn or shot by me. Pick a room and take a walk.":
      "كل عمل هنا صممته أو مونتجته أو رسمته أو صورته بنفسي. اختر قاعة وتجوّل فيها.",

    // ---------- contact ----------
    "( 04 ) — Contact": "( 04 ) — تواصل", "Got a project?": "عندك مشروع؟", "Let's talk.": "لنتحدث.",
    "Tell me about your idea — I usually reply within 24 hours.": "حدثني عن فكرتك — عادةً أرد خلال 24 ساعة.",
    "Your name": "اسمك", "Your email": "بريدك الإلكتروني", "Service": "الخدمة", "Drawing & Illustration": "الرسم والإليستريشن",
    "Tell me about your project": "حدثني عن مشروعك", "Send message": "إرسال الرسالة", "Email": "البريد الإلكتروني", "Based in": "مقيم في",
    "John Doe": "الاسم الكامل", "Hi Mehdi, I need...": "مرحباً مهدي، أحتاج إلى...",

    // ---------- project pages ----------
    "← Back to gallery": "→ العودة إلى المعرض", "Client": "العميل", "Role": "الدور", "Year": "السنة", "Tools": "الأدوات",
    "( About the project )": "( عن المشروع )", "View on Behance": "شاهد على Behance", "Next project": "المشروع التالي",
    "Social media visuals": "تصاميم السوشيال ميديا", "Personal artwork": "عمل شخصي",
    "Photo manipulation & compositing": "التلاعب بالصور والتركيب", "Product photo manipulation": "تلاعب بصور المنتج",
    "Compositing, lighting & color grading": "تركيب، إضاءة وتصحيح ألوان", "Character design & digital painting": "تصميم شخصيات ورسم رقمي",
    "Visual identity & social media posts": "هوية بصرية ومنشورات السوشيال ميديا",
    "A series of social media posts for ARZ Assurances — clear insurance messaging turned into bold, consistent visuals that follow the brand's guidelines from one post to the next.":
      "سلسلة منشورات لـ ARZ Assurances — رسائل تأمين واضحة تحولت إلى تصاميم قوية ومتناسقة تحترم الهوية البصرية للعلامة من منشور لآخر.",
    "How immersive can gaming become? Through photo manipulation, digital compositing and cinematic lighting, a gamer faces the chaos of his own screen — dinosaurs, explosions and soldiers stepping out of the monitor into real life.":
      "إلى أي حد يمكن أن تصل تجربة الألعاب؟ عبر التلاعب بالصور والتركيب الرقمي والإضاءة السينمائية، يواجه لاعب فوضى شاشته — ديناصورات وانفجارات وجنود يخرجون من الشاشة إلى الواقع.",
    "Blending product photography with surreal calmness and natural light — a few light and shadow adjustments that take the product to another level.":
      "مزج تصوير المنتج بهدوء سريالي وضوء طبيعي — بضع تعديلات على الضوء والظل ترفع المنتج إلى مستوى آخر.",
    "Compositing, lighting effects and color grading built around one idea: visual energy. Fire meets ice in a dynamic basketball poster.":
      "تركيب ومؤثرات ضوئية وتصحيح ألوان حول فكرة واحدة: الطاقة البصرية. النار تلتقي بالجليد في ملصق كرة سلة ديناميكي.",
    "Exploring character design, concept art and digital painting — the full journey of a fighting panda, from the first sketch to the final render.":
      "استكشاف تصميم الشخصيات والكونسبت آرت والرسم الرقمي — الرحلة الكاملة لباندا مقاتل، من أول رسمة إلى النسخة النهائية.",
    "Visual identity and social media posts for Entelegent, with a series of close-ups on the details of the design.":
      "هوية بصرية ومنشورات سوشيال ميديا لـ Entelegent، مع سلسلة لقطات مقرّبة على تفاصيل التصميم.",
  },
};

const norm = (s) => s.replace(/‑/g, "-").replace(/\s+/g, " ").trim();
const DICT_N = {};   // same dictionaries, keys normalized
Object.entries(DICT).forEach(([lang, d]) => {
  DICT_N[lang] = {};
  Object.entries(d).forEach(([k, v]) => (DICT_N[lang][norm(k)] = v));
});

/** translate one English string (falls back to English) */
function t(s) {
  if (LANG === "en" || !s) return s;
  return DICT_N[LANG][norm(s)] ?? s;
}

/** translate every known text inside an element */
function translateDOM(root = document.body) {
  if (LANG === "en") return;
  const d = DICT_N[LANG];
  // 1) elements whose text contains <em> — matched with their HTML
  root.querySelectorAll("h1, h2, h3, p").forEach((el) => {
    if (!el.querySelector(":scope > em")) return;
    const v = d[norm(el.innerHTML)];
    if (v) { el.innerHTML = v; el.dataset.translated = ""; }
  });
  // 2) select options keep their English value (used in emails & links)
  root.querySelectorAll("option").forEach((o) => { if (!o.hasAttribute("value")) o.value = o.textContent; });
  // 3) plain text nodes
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode: (n) => (!n.nodeValue.trim() || n.parentElement.closest("script, style, .hero__title, [data-translated]")
      ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT),
  });
  const nodes = [];
  while (walker.nextNode()) nodes.push(walker.currentNode);
  nodes.forEach((n) => {
    const v = d[norm(n.nodeValue)];
    if (v) n.nodeValue = n.nodeValue.replace(n.nodeValue.trim(), v);
  });
  // 4) attributes
  root.querySelectorAll("[placeholder], [data-cursor-text]").forEach((el) => {
    ["placeholder", "data-cursor-text"].forEach((a) => {
      const v = el.getAttribute(a);
      if (v && d[norm(v)]) el.setAttribute(a, d[norm(v)]);
    });
  });
}

// category labels (data.js) follow the language too
if (typeof CATEGORIES !== "undefined" && LANG !== "en") {
  const seen = new Set();
  (function walk(nodes) {
    nodes.forEach((n) => {
      if (seen.has(n)) return;
      seen.add(n);
      n.label = t(n.label);
      if (n.children) walk(n.children);
    });
  })(CATEGORIES);
}
