// TCF tout public — Maîtrise des structures de la langue — niveau B1 — Sujet 6
// Built with: node tools/build_exam.js TCF_Grammar/B1/26-11-2026/TCF_B1_006.data.js
module.exports = {
  test: "TCF",
  level: "B1",
  epreuve: "Maîtrise des structures de la langue",
  sujet: 6,
  durationMin: 15,
  storeKey: "tcf-b1-msl-sujet6",
  exercises: [
    {
      title: "Questions 1 à 18",
      kind: "Grammaire, formulation et vocabulaire",
      theme: "Passé récent, prépositions, articles, comparaison de quantité, pronoms interrogatifs et neutres, construction des verbes, indéfinis, cause, subjonctif, relatif dont, négation et pronoms au passé composé, faux amis, auxiliaires, participe composé, collocations, regret",
      points: 18,
      consigne: "Choisissez la bonne réponse. Les questions sont classées par ordre de difficulté croissante.",
      questions: [
        { id: 1, lvl: "A2", point: "Passé récent (venir de + infinitif)",
          q: `<span class="dlg">— Bonjour, je voudrais parler à Monsieur Durand, s'il vous plaît.</span><span class="dlg">— Désolée, il <span class="gap"></span> sortir : il a quitté le bureau il y a deux minutes.</span>`,
          o: ["va", "est en train de", "vient de", "doit"], a: 2,
          quote: "« Désolée, il <b>vient de</b> sortir : il a quitté le bureau il y a deux minutes. »",
          why: "Pour une action <b>terminée juste avant le moment où on parle</b>, on utilise le <b>passé récent</b> : <i>venir de</i> + infinitif. L'indice : <i>il a quitté le bureau <b>il y a deux minutes</b></i> → l'action est finie, et très récente → <i>il <b>vient de</b> sortir</i>.",
          wrong: [
            "A : <i>il va sortir</i> est le <b>futur proche</b> : l'action n'est pas encore faite. Mais la phrase dit qu'il a <b>déjà</b> quitté le bureau.",
            "B : <i>il est en train de sortir</i> décrit une action <b>en cours</b>, maintenant. Or, il est parti il y a deux minutes : c'est fini.",
            "D : <i>il doit sortir</i> exprime une obligation ou un projet (il sortira bientôt). <b>Piège</b> : <i>il y a deux minutes</i> montre que l'action est passée."
          ],
          tip: "Trois expressions à retenir avec un infinitif : <i><b>venir de</b></i> = passé récent (<i>je viens de manger</i>) ; <i><b>être en train de</b></i> = action en cours (<i>je suis en train de manger</i>) ; <i><b>aller</b></i> = futur proche (<i>je vais manger</i>). Passé → présent → futur." },

        { id: 2, lvl: "A2", point: "Préposition chez + personne",
          q: `Pour Noël, nous allons <span class="gap"></span> mes parents : ils habitent une grande maison près de Lyon.`,
          o: ["chez", "à", "dans", "en"], a: 0,
          quote: "« Pour Noël, nous allons <b>chez</b> mes parents : ils habitent une grande maison près de Lyon. »",
          why: "Pour parler de la maison ou du lieu de travail d'une <b>personne</b>, on utilise <i><b>chez</b></i> + la personne. Ici, <i>mes parents</i> sont des personnes : on va dans leur maison → <i>nous allons <b>chez</b> mes parents</i>.",
          wrong: [
            "B : <i>à</i> s'emploie devant un <b>lieu</b> (<i>à Lyon</i>, <i>à la poste</i>), pas devant une personne. <b>Piège</b> : on dit <i>aller à Lyon</i>, mais <i>aller chez mes parents</i>.",
            "C : <i>dans</i> s'emploie devant un lieu fermé (<i>dans la maison</i>). On ne peut pas être « dans » des personnes.",
            "D : <i>en</i> s'emploie devant un pays féminin ou un moyen de transport (<i>en France</i>, <i>en train</i>), jamais devant une personne."
          ],
          tip: "Test simple : après la préposition, il y a une <b>personne</b> (<i>mes amis, le médecin, Sophie, moi</i>) ? → <i><b>chez</b></i>. Il y a un <b>lieu</b> (<i>Paris, la banque</i>) ? → <i>à</i>. Exemples : <i>je dîne chez Sophie</i>, <i>je rentre chez moi</i>." },

        { id: 3, lvl: "A2", point: "Article défini après les verbes de goût (aimer, même à la forme négative)",
          q: `Mon frère n'aime pas <span class="gap"></span> café : le matin, il boit toujours du thé.`,
          o: ["du", "de", "un", "le"], a: 3,
          quote: "« Mon frère n'aime pas <b>le</b> café : le matin, il boit toujours du thé. »",
          why: "Après les verbes de goût (<i>aimer, adorer, détester, préférer</i>), on parle de la chose <b>en général</b> : on utilise l'<b>article défini</b> <i>le, la, les</i>. Et cet article <b>ne change pas</b> à la forme négative → <i>il n'aime pas <b>le</b> café</i>.",
          wrong: [
            "A : <i>du</i> est un article partitif (une quantité : <i>il boit du café</i>). Avec <i>aimer</i>, on parle du café en général, pas d'une quantité.",
            "B : <i>de</i> remplace <i>du / de la / des</i> après une négation <b>de quantité</b> (<i>il ne boit pas de café</i>). <b>Piège</b> : avec <i>aimer</i>, l'article défini reste : <i>il n'aime pas <b>le</b> café</i>.",
            "C : <i>un</i> désigne un seul objet compté (<i>un café</i> = une tasse). Ici, on parle du goût pour le café en général."
          ],
          tip: "Retenez la paire : <i>Je ne <b>bois</b> pas <b>de</b> café</i> (quantité → <i>de</i>) mais <i>Je n'<b>aime</b> pas <b>le</b> café</i> (goût → <i>le</i>). Avec <i>aimer, adorer, détester, préférer</i>, gardez toujours <i>le / la / les</i>." },

        { id: 4, lvl: "A2", point: "Comparatif de quantité (moins de + nom)",
          q: `Cet hiver, il y a eu <span class="gap"></span> neige que l'année dernière : on n'a presque pas skié.`,
          o: ["moins que", "moins de", "moins des", "moins"], a: 1,
          quote: "« Cet hiver, il y a eu <b>moins de</b> neige que l'année dernière : on n'a presque pas skié. »",
          why: "Pour comparer des <b>quantités</b> avec un <b>nom</b>, on utilise <i>plus de / moins de / autant de</i> + nom, puis <i>que</i>. Ici, <i>neige</i> est un nom → <i>il y a eu <b>moins de</b> neige <b>que</b> l'année dernière</i>.",
          wrong: [
            "A : <i>moins que</i> se place <b>après</b> le nom ou après un verbe (<i>il a neigé moins que l'année dernière</i>). Devant un nom, il faut <i>de</i>. Le <i>que</i> est déjà dans la phrase, avant <i>l'année dernière</i>.",
            "C : <i>moins des</i> est une faute : après <i>moins</i>, on met toujours <i>de</i> sans article (<i>moins de neige</i>, <i>moins de touristes</i>).",
            "D : <i>moins</i> seul devant un nom est incorrect. <b>Piège</b> : devant un adjectif, on dit <i>moins froid</i>, mais devant un nom, il faut <i>moins <b>de</b></i>."
          ],
          tip: "Adjectif → <i>plus / moins / aussi</i> + adjectif + <i>que</i> (<i>moins froid que</i>). Nom → <i>plus de / moins de / autant de</i> + nom + <i>que</i> (<i>moins de neige que</i>). Verbe → verbe + <i>plus / moins / autant que</i> (<i>il neige moins que</i>)." },

        { id: 5, lvl: "B1", point: "Pronom interrogatif laquelle (accord avec le nom remplacé)",
          q: `<span class="dlg">— Regarde ces deux robes pour le mariage de ma cousine : la bleue et la rouge.</span><span class="dlg">— Elles sont jolies toutes les deux ! <span class="gap"></span> préfères-tu ?</span>`,
          o: ["Quelle", "Lequel", "Qu'est-ce que", "Laquelle"], a: 3,
          quote: "« Elles sont jolies toutes les deux ! <b>Laquelle</b> préfères-tu ? »",
          why: "Pour demander un <b>choix</b> entre plusieurs éléments déjà nommés, on utilise le pronom interrogatif <i>lequel</i>. Il s'accorde avec le nom qu'il remplace : <i>une robe</i> est <b>féminin singulier</b> → <i><b>Laquelle</b> préfères-tu ?</i> (= quelle robe ?).",
          wrong: [
            "A : <i>quelle</i> est un adjectif : il doit être suivi d'un nom (<i>Quelle robe préfères-tu ?</i>). Seul, devant un verbe, il ne va pas. <b>Piège</b> : <i>quelle</i> et <i>laquelle</i> ont le même sens, mais pas la même construction.",
            "B : <i>lequel</i> est la forme du <b>masculin</b> (<i>lequel de ces deux pantalons ?</i>). Ici, on parle de deux <i>robes</i> : féminin.",
            "C : <i>qu'est-ce que</i> ne s'emploie pas avec l'inversion (<i>préfères-tu</i>) ; il faut <i>qu'est-ce que tu préfères ?</i>. Et il ne sert pas à choisir entre deux objets précis."
          ],
          tip: "<i>Quel</i> + nom, <i>lequel</i> sans nom. Les quatre formes : <i>lequel</i> (masc. sing.), <i>laquelle</i> (fém. sing.), <i>lesquels</i> (masc. plur.), <i>lesquelles</i> (fém. plur.). Exemple : <i>Voici trois gâteaux : lequel veux-tu ?</i>" },

        { id: 6, lvl: "B1", point: "Pronom neutre le (remplace toute une information)",
          q: `<span class="dlg">— Tu sais que Marc va déménager à Bordeaux le mois prochain ?</span><span class="dlg">— Oui, il <span class="gap"></span> a dit hier, pendant la pause déjeuner.</span>`,
          o: ["m'en", "me l'", "m'y", "me lui"], a: 1,
          quote: "« Oui, il <b>me l'</b>a dit hier, pendant la pause déjeuner. »",
          why: "Le verbe <i>dire</i> se construit avec <b>un COD</b> (dire <i>quelque chose</i>) et un COI (<i>à quelqu'un</i>). Ici, le COD est toute l'information « que Marc va déménager » : on la remplace par le <b>pronom neutre <i>le</i></b> (<i>l'</i> devant une voyelle). Avec <i>me</i> (= à moi) → <i>il <b>me l'</b>a dit</i>.",
          wrong: [
            "A : <i>en</i> remplace un complément introduit par <i>de</i> (<i>il m'en a <b>parlé</b></i> = parler de). <b>Piège</b> : on dit <i>parler <b>de</b> quelque chose</i>, mais <i>dire quelque chose</i> (sans <i>de</i>) → <i>le</i>, pas <i>en</i>.",
            "C : <i>y</i> remplace un complément introduit par <i>à</i> ou un lieu (<i>j'y pense</i>, <i>j'y vais</i>). <i>Dire</i> n'a pas ce type de complément.",
            "D : <i>me</i> et <i>lui</i> ne peuvent jamais aller ensemble. De plus, <i>lui</i> remplace une personne (<i>à Marc</i>), et il manque le COD."
          ],
          tip: "Le pronom <i>le</i> peut remplacer une <b>phrase entière</b> : <i>— Tu savais qu'il pleuvrait ? — Oui, je <b>le</b> savais.</i> <i>— Elle est partie ? — Je ne <b>le</b> crois pas.</i> Testez la question : dire <b>quoi</b> ? → <i>le</i> ; parler <b>de quoi</b> ? → <i>en</i>." },

        { id: 7, lvl: "B1", point: "Construction verbale : décider de + infinitif",
          q: `Après son voyage à Tokyo, ma sœur a décidé <span class="gap"></span> suivre des cours de japonais.`,
          o: ["de", "à", "pour", "en"], a: 0,
          quote: "« Après son voyage à Tokyo, ma sœur a décidé <b>de</b> suivre des cours de japonais. »",
          why: "Le verbe <i>décider</i> se construit avec <i><b>de</b></i> devant un infinitif : <i>décider <b>de</b> faire quelque chose</i>. Ici : <i>elle a décidé <b>de</b> suivre des cours</i>.",
          wrong: [
            "B : <i>à</i> s'emploie avec d'autres verbes : <i>commencer à</i>, <i>apprendre à</i>, <i>réussir à</i>. <b>Piège</b> : <i>se décider à</i> existe (forme pronominale), mais <i>décider</i> seul demande <i>de</i>.",
            "C : <i>pour</i> + infinitif exprime le <b>but</b> (<i>elle travaille pour payer ses cours</i>). Il ne sert pas à introduire le complément de <i>décider</i>. C'est souvent un calque de l'anglais.",
            "D : <i>en</i> se place devant un participe présent (<i>en suivant</i>, le gérondif), pas devant un infinitif."
          ],
          tip: "Apprenez les verbes avec leur préposition, comme un bloc. Avec <i><b>de</b></i> : <i>décider de, essayer de, oublier de, refuser de, arrêter de</i>. Avec <i><b>à</b></i> : <i>commencer à, apprendre à, réussir à, hésiter à</i>." },

        { id: 8, lvl: "B1", point: "Indéfinis : chaque (adjectif) vs chacun (pronom)",
          q: `À la fin de la formation, <span class="gap"></span> participant reçoit une attestation signée par le directeur.`,
          o: ["chacun", "quelques", "chaque", "chacune"], a: 2,
          quote: "« À la fin de la formation, <b>chaque</b> participant reçoit une attestation signée par le directeur. »",
          why: "Devant un <b>nom</b>, on utilise l'adjectif <i><b>chaque</b></i> (toujours singulier, invariable). Ici, le mot est suivi du nom <i>participant</i> → <i><b>chaque</b> participant reçoit</i>.",
          wrong: [
            "A : <i>chacun</i> est un <b>pronom</b> : il remplace le nom et s'emploie seul (<i><b>chacun</b> reçoit une attestation</i>). <b>Piège</b> : on ne dit jamais « chacun participant ».",
            "B : <i>quelques</i> est suivi d'un nom au <b>pluriel</b> (<i>quelques participants reçoivent</i>). Ici, le nom et le verbe sont au singulier.",
            "D : <i>chacune</i> est aussi un pronom (au féminin) : il ne se place pas devant un nom, et <i>participant</i> est masculin."
          ],
          tip: "<i><b>Chaque</b></i> + nom (<i>chaque jour, chaque élève</i>). <i><b>Chacun / chacune</b></i> sans nom (<i>chacun son tour</i>, <i>chacune de mes amies</i>). Si un nom suit directement, c'est <i>chaque</i>." },

        { id: 9, lvl: "B1", point: "Cause en début de phrase : comme",
          q: `<span class="gap"></span> il pleuvait très fort, nous avons annulé notre pique-nique au parc.`,
          o: ["Car", "Comme", "Donc", "Pourtant"], a: 1,
          quote: "« <b>Comme</b> il pleuvait très fort, nous avons annulé notre pique-nique au parc. »",
          why: "La première partie (<i>il pleuvait très fort</i>) donne la <b>cause</b>, la deuxième la conséquence. Pour exprimer une cause <b>au début de la phrase</b>, on utilise <i><b>comme</b></i> → <i><b>Comme</b> il pleuvait, nous avons annulé</i>.",
          wrong: [
            "A : <i>car</i> introduit aussi une cause, mais il ne se place <b>jamais en début de phrase</b> : <i>Nous avons annulé, <b>car</b> il pleuvait</i>. <b>Piège</b> : même sens que <i>comme</i>, mais pas la même place.",
            "C : <i>donc</i> introduit une <b>conséquence</b>, pas une cause : <i>Il pleuvait, <b>donc</b> nous avons annulé</i>. Ici, la phrase deviendrait illogique.",
            "D : <i>pourtant</i> exprime une <b>opposition</b> (= mais). Or, annuler le pique-nique est une conséquence logique de la pluie, pas une opposition."
          ],
          tip: "Cause au début : <i><b>Comme</b> + cause, conséquence</i>. Cause après : <i>conséquence, <b>car / parce que</b> + cause</i>. Exemple : <i>Comme j'étais malade, je suis resté chez moi</i> = <i>Je suis resté chez moi parce que j'étais malade</i>." },

        { id: 10, lvl: "B1", point: "Subjonctif après il est important que (prendre)",
          q: `Le médecin dit qu'il est important que tu <span class="gap"></span> ce médicament tous les soirs.`,
          o: ["prends", "prendras", "prendrais", "prennes"], a: 3,
          quote: "« Le médecin dit qu'il est important que tu <b>prennes</b> ce médicament tous les soirs. »",
          why: "Les expressions de <b>nécessité</b> comme <i>il est important que</i>, <i>il est nécessaire que</i>, <i>il faut que</i> sont suivies du <b>subjonctif</b>. Le subjonctif de <i>prendre</i> : <i>que je prenne, que tu <b>prennes</b>, qu'il prenne</i> → <i>il est important que tu <b>prennes</b></i>.",
          wrong: [
            "A : <i>prends</i> est le présent de l'<b>indicatif</b>. <b>Piège</b> : à l'oral, <i>tu prends</i> et <i>tu prennes</i> se ressemblent, mais après <i>il est important que</i>, il faut le subjonctif, avec <i>-nn-</i>.",
            "B : <i>prendras</i> est le futur simple (indicatif). Même pour une action future, <i>il est important que</i> demande le subjonctif.",
            "C : <i>prendrais</i> est le conditionnel présent : il ne s'emploie pas après <i>il est important que</i>."
          ],
          tip: "Formez le subjonctif à partir de <i>ils</i> au présent : <i>ils <b>prenn</b>ent</i> → <i>que tu prenn<b>es</b></i> ; <i>ils <b>finiss</b>ent</i> → <i>que tu finiss<b>es</b></i>. Expressions + subjonctif : <i>il faut que, il est important que, il est nécessaire que, il vaut mieux que</i>." },

        { id: 11, lvl: "B1", point: "Pronom relatif dont (complément du nom)",
          q: `J'ai une amie <span class="gap"></span> le père travaille comme pilote dans une grande compagnie aérienne.`,
          o: ["dont", "que", "qui", "où"], a: 0,
          quote: "« J'ai une amie <b>dont</b> le père travaille comme pilote dans une grande compagnie aérienne. »",
          why: "On veut dire : <i>le père <b>de</b> cette amie</i> travaille comme pilote. Quand le relatif remplace un complément avec <i>de</i> (ici, le complément du nom <i>père</i>), on utilise <i><b>dont</b></i> → <i>une amie <b>dont</b> le père travaille…</i>",
          wrong: [
            "B : <i>que</i> remplace un <b>COD</b> (<i>une amie que je vois souvent</i>). Ici, le verbe <i>travaille</i> a déjà son sujet (<i>le père</i>) et le lien est « le père <b>de</b> l'amie ».",
            "C : <i>qui</i> remplace un <b>sujet</b> (<i>une amie qui travaille</i>). <b>Piège</b> : ici, le sujet de <i>travaille</i> est <i>le père</i>, pas l'amie.",
            "D : <i>où</i> remplace un <b>lieu</b> ou un <b>moment</b> (<i>la ville où j'habite</i>). <i>Une amie</i> n'est ni un lieu ni un moment."
          ],
          tip: "Faites le test en deux phrases : <i>J'ai une amie. Le père <b>de</b> cette amie est pilote.</i> Le <i>de</i> apparaît → <i>dont</i>. Autres exemples : <i>un livre <b>dont</b> la couverture est rouge</i>, <i>un voisin <b>dont</b> le chien aboie</i>." },

        { id: 12, lvl: "B1", point: "Place de la négation et du pronom COD au passé composé",
          q: `<span class="inst">Quelle phrase est correcte ?</span>`,
          o: [
            "Je n'ai pas le vu à la fête de samedi.",
            "Je ne l'ai vu pas à la fête de samedi.",
            "Je ne l'ai pas vu à la fête de samedi.",
            "Je l'ai ne pas vu à la fête de samedi."
          ], a: 2,
          quote: "« Je <b>ne l'ai pas vu</b> à la fête de samedi. »",
          why: "Au passé composé, le pronom COD se place <b>devant l'auxiliaire</b> (<i>je <b>l'</b>ai vu</i>). La négation <b>entoure</b> le bloc « pronom + auxiliaire » : <i><b>ne</b></i> avant le pronom, <i><b>pas</b></i> après l'auxiliaire → <i>je <b>ne l'</b>ai <b>pas</b> vu</i>.",
          wrong: [
            "A : le pronom <i>le</i> est placé après l'auxiliaire. <b>Piège</b> : en français, le pronom ne se place jamais entre l'auxiliaire et le participe ; il va devant <i>ai</i>.",
            "B : <i>pas</i> est placé après le participe <i>vu</i>. Au passé composé, <i>pas</i> se place juste après l'auxiliaire : <i>ai <b>pas</b> vu</i>.",
            "D : <i>ne</i> doit se placer avant le pronom, pas entre l'auxiliaire et le participe. La forme « l'ai ne pas » n'existe pas."
          ],
          tip: "Retenez l'ordre comme une formule : <b>ne + pronom + auxiliaire + pas + participe</b>. Exemples : <i>je <b>ne</b> lui <b>ai pas</b> répondu</i>, <i>nous <b>ne</b> les <b>avons pas</b> invités</i>, <i>elle <b>n'</b>y <b>est pas</b> allée</i>." },

        { id: 13, lvl: "B1", point: "Faux ami : librairie vs bibliothèque",
          q: `J'ai acheté ce roman policier dans une petite <span class="gap"></span> du centre-ville.`,
          o: ["bibliothèque", "librairie", "libraire", "médiathèque"], a: 1,
          quote: "« J'ai acheté ce roman policier dans une petite <b>librairie</b> du centre-ville. »",
          why: "Le verbe <i>acheter</i> est l'indice : on cherche un <b>magasin</b> où on vend des livres. En français, c'est une <i><b>librairie</b></i> → <i>j'ai acheté ce roman dans une <b>librairie</b></i>.",
          wrong: [
            "A : une <i>bibliothèque</i> est un lieu où on <b>emprunte</b> des livres gratuitement, sans les acheter. <b>Piège</b> : l'anglais <i>library</i> = <i>bibliothèque</i>, pas <i>librairie</i>.",
            "C : un ou une <i>libraire</i> est la <b>personne</b> qui vend les livres, pas le magasin. On achète un livre <i>à</i> une libraire, <i>dans</i> une librairie.",
            "D : une <i>médiathèque</i> est une bibliothèque moderne (livres, films, musique) : on y <b>emprunte</b>, on n'y achète pas."
          ],
          tip: "<i>Librairie</i> = on <b>achète</b> (magasin, comme <i>boulangerie</i>) ; <i>bibliothèque</i> = on <b>emprunte</b> ; <i>libraire</i> = la personne (comme <i>boulanger</i>). Mémo : <i>library</i> en anglais = <i>bibliothèque</i> en français." },

        { id: 14, lvl: "B2", point: "Auxiliaire avoir avec sortir + COD (sens transitif)",
          q: `<span class="inst">Quelle phrase est correcte ?</span>`,
          o: [
            "Ce matin, Inès a sorti la voiture du garage.",
            "Ce matin, Inès est sortie la voiture du garage.",
            "Ce matin, Inès a sortie la voiture du garage.",
            "Ce matin, Inès est sorti la voiture du garage."
          ], a: 0,
          quote: "« Ce matin, Inès <b>a sorti</b> la voiture du garage. »",
          why: "Quelques verbes de mouvement (<i>sortir, monter, descendre, rentrer, passer</i>) prennent <i>être</i> quand ils n'ont pas de COD (<i>Inès est sortie</i>), mais <b><i>avoir</i></b> quand ils ont un <b>COD</b>. Ici, Inès sort <i>quoi ?</i> → <i>la voiture</i> (COD) → <i>Inès <b>a sorti</b> la voiture</i>. Le COD est placé après le verbe : pas d'accord.",
          wrong: [
            "B : <i>est sortie</i> s'emploie sans COD (<i>Inès est sortie de la maison</i>). <b>Piège</b> : avec un COD (<i>la voiture</i>), l'auxiliaire devient <i>avoir</i>.",
            "C : l'auxiliaire <i>avoir</i> est correct, mais le participe ne s'accorde pas avec le sujet. Avec <i>avoir</i>, il s'accorde seulement avec un COD placé <b>avant</b> le verbe ; ici, <i>la voiture</i> est après.",
            "D : deux erreurs : l'auxiliaire <i>être</i> ne va pas avec un COD, et avec <i>être</i>, le participe devrait s'accorder avec <i>Inès</i> (féminin)."
          ],
          tip: "Posez la question <b>« quoi ? »</b> après le verbe. Pas de réponse → <i>être</i> (<i>elle est montée au 3<sup>e</sup> étage</i>). Une réponse (COD) → <i>avoir</i> (<i>elle a monté <b>les valises</b></i>). Même règle pour <i>descendre, rentrer, passer, retourner</i>." },

        { id: 15, lvl: "B2", point: "Participe passé composé (ayant + participe) pour exprimer la cause",
          q: `<span class="gap"></span> raté le dernier train, Clara a dû prendre un taxi pour rentrer chez elle.`,
          o: ["Étant", "Avoir", "En avoir", "Ayant"], a: 3,
          quote: "« <b>Ayant</b> raté le dernier train, Clara a dû prendre un taxi pour rentrer chez elle. »",
          why: "Pour exprimer une action <b>antérieure</b> qui est aussi la <b>cause</b> de l'action principale, on peut utiliser le participe passé composé : <i>ayant</i> ou <i>étant</i> + participe passé. Le verbe <i>rater</i> se conjugue avec <i>avoir</i> (<i>elle a raté</i>) → <i><b>Ayant</b> raté le train</i> (= comme elle avait raté le train).",
          wrong: [
            "A : <i>étant</i> s'emploie avec les verbes conjugués avec <i>être</i> (<i>étant arrivée en retard</i>). <b>Piège</b> : on dit <i>elle <b>a</b> raté</i>, donc <i>ayant</i>, pas <i>étant</i>.",
            "B : l'infinitif passé <i>avoir raté</i> ne peut pas ouvrir une phrase seul ; il faut une préposition (<i>après avoir raté</i>). Sans préposition, on emploie le participe <i>ayant</i>.",
            "C : <i>en</i> se construit avec un participe présent (<i>en ayant</i>), jamais avec un infinitif. La forme « en avoir raté » n'existe pas."
          ],
          tip: "<i>Ayant / étant</i> + participe = <b>« comme il avait… »</b>. Choisissez comme au passé composé : <i>il a fini</i> → <i><b>ayant</b> fini</i> ; <i>elle est partie</i> → <i><b>étant</b> partie</i>. C'est un style plutôt écrit, fréquent dans les articles et les récits." },

        { id: 16, lvl: "B2", point: "Cause renforcée : d'autant plus que",
          q: `Je suis très heureux de partir en vacances, <span class="gap"></span> je n'ai pas pris de congés depuis deux ans.`,
          o: ["si bien que", "alors que", "d'autant plus que", "bien que"], a: 2,
          quote: "« Je suis très heureux de partir en vacances, <b>d'autant plus que</b> je n'ai pas pris de congés depuis deux ans. »",
          why: "La deuxième partie donne une <b>raison supplémentaire</b> qui renforce la première : il est heureux, et encore plus parce qu'il n'a pas eu de vacances depuis longtemps. Pour une cause qui <b>renforce</b>, on utilise <i><b>d'autant plus que</b></i> + indicatif.",
          wrong: [
            "A : <i>si bien que</i> introduit une <b>conséquence</b> (<i>il a beaucoup travaillé, si bien qu'il est fatigué</i>). Ici, « ne pas avoir pris de congés » n'est pas la conséquence de « être heureux » : c'est la raison.",
            "B : <i>alors que</i> exprime une <b>opposition</b> (<i>il est heureux alors que sa sœur est triste</i>). Il n'y a pas d'opposition ici : les deux idées vont dans le même sens.",
            "D : <i>bien que</i> exprime une <b>concession</b> (= malgré le fait que) et demande le subjonctif. <b>Piège</b> : le sens est contraire, et le verbe <i>ai pris</i> est à l'indicatif."
          ],
          tip: "<i><b>D'autant plus que</b></i> = « et en plus, parce que… » : il ajoute une raison forte. Exemple : <i>Prends ton parapluie, d'autant plus que la météo annonce de l'orage.</i> Il est suivi de l'<b>indicatif</b>, comme <i>parce que</i>." },

        { id: 17, lvl: "B2", point: "Conditionnel passé pour un regret ou un reproche (aurais dû)",
          q: `<span class="dlg">— Je t'ai attendu jusqu'à minuit hier soir ! Pourquoi tu ne m'as pas appelée ?</span><span class="dlg">— Pardon, tu as raison : <span class="gap"></span> te prévenir que je rentrais tard.</span>`,
          o: ["je devrais", "j'aurais dû", "je devrai", "je dois"], a: 1,
          quote: "« Pardon, tu as raison : <b>j'aurais dû</b> te prévenir que je rentrais tard. »",
          why: "Pour exprimer un <b>regret</b> sur une action <b>passée</b> qu'on n'a pas faite, on utilise le <b>conditionnel passé</b> de <i>devoir</i> : <i>j'<b>aurais dû</b></i> + infinitif. L'indice : <i>hier soir</i> et <i>tu ne m'as pas appelée</i> → c'est trop tard, l'erreur est passée.",
          wrong: [
            "A : <i>je devrais</i> est le conditionnel <b>présent</b> : il donne un conseil pour maintenant ou pour l'avenir (<i>je devrais te prévenir la prochaine fois</i>). <b>Piège</b> : pour une action passée, il faut le conditionnel <b>passé</b>.",
            "C : <i>je devrai</i> est le futur simple (une obligation future). Or, on parle d'hier soir.",
            "D : <i>je dois</i> est le présent de l'indicatif : il exprime une obligation actuelle, pas un regret sur le passé."
          ],
          tip: "Regret ou reproche sur le passé = <i>avoir</i> au conditionnel + <b>dû / pu</b> + infinitif : <i>j'aurais dû venir</i>, <i>tu aurais pu m'appeler</i>. Conseil pour le présent = <i>je devrais</i>, <i>tu devrais</i>."
        },

        { id: 18, lvl: "B2", point: "Collocation : porter plainte",
          q: `Après le vol de son vélo, Julien est allé au commissariat pour <span class="gap"></span> plainte.`,
          o: ["porter", "faire", "donner", "mettre"], a: 0,
          quote: "« Après le vol de son vélo, Julien est allé au commissariat pour <b>porter</b> plainte. »",
          why: "L'expression fixe est <i><b>porter plainte</b></i> (sans article) : c'est signaler officiellement un vol ou une agression à la police. On dit aussi <i>déposer plainte</i>. Ici, Julien va au commissariat → <i>pour <b>porter</b> plainte</i>.",
          wrong: [
            "B : « faire plainte » n'existe pas. <b>Piège</b> : on dit <i>faire une réclamation</i>, mais avec <i>plainte</i>, le verbe est <i>porter</i> ou <i>déposer</i>.",
            "C : « donner plainte » n'existe pas. C'est souvent un calque d'autres langues.",
            "D : « mettre plainte » n'existe pas. Le verbe <i>mettre</i> ne s'emploie pas avec <i>plainte</i>."
          ],
          tip: "Apprenez les noms avec leur verbe : <i><b>porter</b> plainte</i>, <i><b>faire</b> la queue</i>, <i><b>poser</b> une question</i>, <i><b>prendre</b> rendez-vous</i>, <i><b>remplir</b> un formulaire</i>. Ces expressions sont très fréquentes dans les démarches administratives." }
      ]
    }
  ]
};
