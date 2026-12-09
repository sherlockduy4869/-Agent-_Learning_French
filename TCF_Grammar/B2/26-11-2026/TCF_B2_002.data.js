// TCF tout public — Maîtrise des structures de la langue — niveau B2 — Sujet 3
// Built with: node tools/build_exam.js TCF_Grammar/B2/26-11-2026/TCF_B2_002.data.js
module.exports = {
  test: "TCF",
  level: "B2",
  epreuve: "Maîtrise des structures de la langue",
  sujet: 3,
  durationMin: 15,
  storeKey: "tcf-b2-msl-sujet3",
  exercises: [
    {
      title: "Questions 1 à 18",
      kind: "Grammaire, formulation et vocabulaire",
      theme: "Pronoms (COD, possessif, relatif composé, doubles pronoms), articles et négation, accord du participe passé, gérondif, connecteurs de cause, de conséquence et d'opposition, modes après les conjonctions et les verbes d'opinion, conditionnel journalistique, interrogation indirecte, ne explétif, inversion du sujet, concession, expression imagée",
      points: 18,
      consigne: "Choisissez la bonne réponse. Les questions sont classées par ordre de difficulté croissante.",
      questions: [
        { id: 1, lvl: "A2", point: "Pronom COD le / l' (lire quelque chose)",
          q: `<span class="dlg">— Tu as lu le rapport annuel de l'entreprise ?</span><span class="dlg">— Oui, <span class="gap"></span> lu hier soir dans le train.</span>`,
          o: ["je lui ai", "je l'ai", "j'en ai", "j'y ai"], a: 1,
          quote: "« Oui, <b>je l'ai</b> lu hier soir dans le train. »",
          why: "On dit <i>lire <b>quelque chose</b></i>, sans préposition : <i>le rapport annuel</i> est un <b>complément d'objet direct</b> (COD) déterminé. On le remplace par le pronom COD <i>le</i>, qui s'élide devant <i>ai</i> : <i>je <b>l'ai</b> lu</i>.",
          wrong: [
            "A : <i>lui</i> est un pronom COI : il remplace <i>à</i> + personne (<i>je lui ai parlé</i>). Or <i>lire</i> n'a pas de préposition et <i>le rapport</i> est une chose.",
            "C : <i>en</i> remplace un complément introduit par <i>de</i> ou une quantité (<i>des rapports, j'en ai lu trois</i>). Ici, le COD est déterminé par l'article défini <i>le</i>. <b>Piège</b> : confondre une chose précise et une quantité.",
            "D : <i>y</i> remplace un complément introduit par <i>à</i> (<i>penser à quelque chose</i>) ou un lieu ; <i>lire</i> se construit sans préposition."
          ],
          tip: "Posez la question : <i>lire <b>quoi</b> ?</i> → pas de préposition → COD → <i>le, la, l', les</i>. <i>À</i> + personne → <i>lui / leur</i> ; <i>à</i> + chose → <i>y</i> ; <i>de</i> ou quantité → <i>en</i>." },

        { id: 2, lvl: "A2", point: "Article après la négation : ne… plus de",
          q: `Il ne reste plus <span class="gap"></span> papier dans l'imprimante : peux-tu en commander au service des achats ?`,
          o: ["du", "le", "des", "de"], a: 3,
          quote: "« Il ne reste plus <b>de</b> papier dans l'imprimante : peux-tu en commander au service des achats ? »",
          why: "À la forme affirmative, on dirait <i>il reste <b>du</b> papier</i> (article partitif : une quantité non précisée). Après une <b>négation</b> (<i>ne… pas, ne… plus, ne… jamais</i>), les articles partitifs et indéfinis <i>du, de la, des, un, une</i> deviennent <i><b>de</b></i> : <i>il ne reste plus <b>de</b> papier</i>.",
          wrong: [
            "A : <i>du</i> est l'article partitif de la phrase affirmative ; il devient <i>de</i> après <i>ne… plus</i>. <b>Piège</b> classique : garder l'article de la phrase positive.",
            "B : <i>le</i> est un article défini : il désignerait un papier précis, déjà connu (<i>je n'aime plus le papier recyclé</i>) ; ici, on parle d'une quantité.",
            "C : <i>des</i> est un article indéfini pluriel ; il ne convient ni au nom singulier <i>papier</i> ni à la négation."
          ],
          tip: "Négation + quantité = <i>de</i> : <i>Il y a du café → Il n'y a pas <b>de</b> café</i> ; <i>J'ai des idées → Je n'ai plus <b>d'</b>idées</i>. Exception : avec <i>être</i>, l'article reste (<i>Ce n'est pas du papier</i>)." },

        { id: 3, lvl: "B1", point: "Auxiliaire être et accord du participe passé avec le sujet",
          q: `<span class="inst">Quelle phrase est correcte ?</span>`,
          o: [
            "Hier, Léa et Inès sont arrivées en retard à la réunion d'équipe.",
            "Hier, Léa et Inès sont arrivé en retard à la réunion d'équipe.",
            "Hier, Léa et Inès ont arrivées en retard à la réunion d'équipe.",
            "Hier, Léa et Inès sont arrivés en retard à la réunion d'équipe."
          ], a: 0,
          quote: "« Hier, Léa et Inès <b>sont arrivées</b> en retard à la réunion d'équipe. »",
          why: "<i>Arriver</i> est un verbe de mouvement qui se conjugue avec l'auxiliaire <b><i>être</i></b> au passé composé. Avec <i>être</i>, le participe passé <b>s'accorde avec le sujet</b> : <i>Léa et Inès</i> = deux femmes → féminin pluriel : <i>elles sont <b>arrivées</b></i>.",
          wrong: [
            "B : le participe <i>arrivé</i> n'est pas accordé ; avec <i>être</i>, il doit prendre le genre et le nombre du sujet (féminin pluriel).",
            "C : <i>arriver</i> ne se conjugue pas avec <i>avoir</i> : <i>ont arrivées</i> est impossible.",
            "D : <i>arrivés</i> est au masculin pluriel ; or les deux sujets sont féminins. <b>Piège</b> : le masculin pluriel ne s'emploie que si le groupe contient au moins un nom masculin."
          ],
          tip: "Les verbes de la « maison d'être » (<i>aller, venir, arriver, partir, entrer, sortir, naître, mourir, rester, tomber…</i>) + les verbes pronominaux prennent <i>être</i>. Avec <i>être</i>, accordez toujours le participe avec le sujet." },

        { id: 4, lvl: "B1", point: "Gérondif (en + participe présent) : le moyen",
          q: `Élodie a trouvé son stage <span class="gap"></span> régulièrement les offres publiées sur le site de l'université.`,
          o: ["par consulter", "à consulter", "en consultant", "en consulter"], a: 2,
          quote: "« Élodie a trouvé son stage <b>en consultant</b> régulièrement les offres publiées sur le site de l'université. »",
          why: "On veut dire <b>comment</b> Élodie a trouvé son stage (le moyen). On emploie le <b>gérondif</b> : <i>en</i> + participe présent (radical du <i>nous</i> au présent + <i>-ant</i> : <i>nous consult-ons</i> → <i>consult<b>ant</b></i>). Le sujet du gérondif est celui du verbe principal : c'est Élodie qui consulte.",
          wrong: [
            "A : <i>par</i> + infinitif n'existe qu'après certains verbes (<i>commencer par, finir par</i>) ; il ne peut pas exprimer le moyen ici. <b>Piège</b> : calque de l'anglais <i>by checking</i>.",
            "B : <i>à</i> + infinitif exprime une destination ou une obligation (<i>des offres à consulter</i>), pas la manière dont on a obtenu un résultat.",
            "D : après <i>en</i>, on n'emploie jamais l'infinitif : la seule forme possible est le participe présent en <i>-ant</i>."
          ],
          tip: "Pour répondre à « comment ? » ou « quand ? » avec le même sujet : <i>en</i> + <i>-ant</i> (<i>en travaillant, en lisant, en faisant</i>). Formation : <i>nous lisons</i> → <i>lisant</i>. Trois exceptions : <i>étant, ayant, sachant</i>." },

        { id: 5, lvl: "B1", point: "Pronom possessif le tien",
          q: `Mon ordinateur est tombé en panne ce matin : Thomas, est-ce que je peux emprunter <span class="gap"></span> pour ma présentation ?`,
          o: ["le tien", "la tienne", "ton", "le sien"], a: 0,
          quote: "« Mon ordinateur est tombé en panne ce matin : Thomas, est-ce que je peux emprunter <b>le tien</b> pour ma présentation ? »",
          why: "On évite de répéter <i>ton ordinateur</i> : il faut un <b>pronom possessif</b>. Il s'accorde avec l'<b>objet possédé</b> (<i>ordinateur</i> : masculin singulier) et varie selon le <b>possesseur</b> (on s'adresse à Thomas avec <i>tu</i> → 2<sup>e</sup> personne) : <i><b>le tien</b></i>.",
          wrong: [
            "B : <i>la tienne</i> est féminin ; or <i>ordinateur</i> est masculin. <b>Piège</b> : le possessif s'accorde avec l'objet, jamais avec le possesseur.",
            "C : <i>ton</i> est un adjectif possessif : il doit être suivi d'un nom (<i>ton ordinateur</i>) ; il ne peut pas s'employer seul.",
            "D : <i>le sien</i> renvoie à un possesseur de la 3<sup>e</sup> personne (<i>il / elle</i>) ; ici, on parle directement à Thomas (2<sup>e</sup> personne)."
          ],
          tip: "Adjectif possessif + nom (<i>mon, ton, son</i>) ; pronom possessif seul (<i>le mien, le tien, le sien, le nôtre, le vôtre, le leur</i>). Deux questions : à qui ? (personne) et quel objet ? (genre et nombre)." },

        { id: 6, lvl: "B1", point: "Cause positive : grâce à (vs à cause de)",
          q: `<span class="gap"></span> une meilleure organisation du travail, l'équipe a terminé le projet avec deux semaines d'avance.`,
          o: ["À cause d'", "Grâce à", "Malgré", "Bien qu'"], a: 1,
          quote: "« <b>Grâce à</b> une meilleure organisation du travail, l'équipe a terminé le projet avec deux semaines d'avance. »",
          why: "La meilleure organisation est la <b>cause</b> d'un résultat <b>positif</b> (finir en avance). Devant un nom, la cause positive s'exprime avec la préposition <i><b>grâce à</b></i>.",
          wrong: [
            "A : <i>à cause de</i> introduit aussi une cause, mais elle a en général une conséquence <b>négative</b> (<i>à cause de la grève, le projet a pris du retard</i>). <b>Piège</b> : les deux expriment la cause, seule la valeur change.",
            "C : <i>malgré</i> exprime l'opposition (un obstacle qui n'a pas empêché le résultat) ; or une bonne organisation n'est pas un obstacle.",
            "D : <i>bien que</i> est une conjonction : elle est suivie d'un verbe au subjonctif, pas d'un nom ; et elle exprime aussi la concession."
          ],
          tip: "Cause + nom : <i>grâce à</i> (résultat positif), <i>à cause de</i> (résultat négatif), <i>en raison de</i> (neutre, soutenu), <i>faute de</i> (manque). Opposition + nom : <i>malgré, en dépit de</i>." },

        { id: 7, lvl: "B2", point: "Subjonctif après à condition que",
          q: `La banque accordera le prêt à la jeune entreprise à condition qu'elle <span class="gap"></span> un plan de financement solide.`,
          o: ["fournit", "fournira", "fournirait", "fournisse"], a: 3,
          quote: "« La banque accordera le prêt à la jeune entreprise à condition qu'elle <b>fournisse</b> un plan de financement solide. »",
          why: "<i>À condition que</i> exprime une condition qui n'est pas encore réalisée : cette conjonction est <b>toujours suivie du subjonctif</b>. Subjonctif présent de <i>fournir</i> : <i>qu'elle <b>fournisse</b></i>. Le subjonctif présent exprime aussi l'avenir : il n'existe pas de « subjonctif futur ».",
          wrong: [
            "A : <i>fournit</i> est à l'indicatif présent : mauvais mode après <i>à condition que</i>.",
            "B : <i>fournira</i> est au futur de l'indicatif. <b>Piège</b> : le verbe principal est au futur (<i>accordera</i>), mais la conjonction impose le subjonctif.",
            "C : <i>fournirait</i> est au conditionnel ; la condition est exprimée par la conjonction elle-même, qui demande le subjonctif."
          ],
          tip: "Toujours + subjonctif : <i>à condition que, pour que, afin que, bien que, sans que, avant que, à moins que, pourvu que, jusqu'à ce que</i>. Astuce : remplacez par <i>il faut que</i> pour trouver la forme (<i>il faut qu'elle fournisse</i>)." },

        { id: 8, lvl: "B2", point: "Penser que (affirmatif) + indicatif",
          q: `<span class="dlg">— Selon vous, la réforme du code du travail sera-t-elle votée avant l'été ?</span><span class="dlg">— Oui, la plupart des députés pensent qu'elle <span class="gap"></span> adoptée sans difficulté.</span>`,
          o: ["soit", "ait été", "sera", "fût"], a: 2,
          quote: "« Oui, la plupart des députés pensent qu'elle <b>sera</b> adoptée sans difficulté. »",
          why: "À la forme <b>affirmative</b>, les verbes d'opinion (<i>penser, croire, trouver, estimer que</i>) présentent le fait comme probable : ils sont suivis de l'<b>indicatif</b>. La question porte sur l'avenir (<i>avant l'été</i>) : futur passif, <i>elle <b>sera</b> adoptée</i>.",
          wrong: [
            "A : <i>soit</i> est au subjonctif. <b>Piège</b> classique : le subjonctif ne s'emploie qu'à la forme négative ou interrogative avec inversion (<i>ils ne pensent pas qu'elle soit adoptée</i>).",
            "B : <i>ait été</i> est au subjonctif passé : mauvais mode, et il présente le vote comme déjà fait.",
            "D : <i>fût</i> est au subjonctif imparfait, un temps littéraire ; il est doublement impossible ici (mode et registre)."
          ],
          tip: "<i>Je pense / je crois que</i> + <b>indicatif</b> ; <i>je ne pense pas / je ne crois pas que</i> + <b>subjonctif</b> ; <i>pensez-vous que…?</i> + subjonctif possible. L'affirmation donne l'indicatif, le doute donne le subjonctif." },

        { id: 9, lvl: "B2", point: "Conditionnel passé de l'information non confirmée",
          q: `Selon plusieurs sources proches du dossier, le ministre <span class="gap"></span> sa démission hier soir, mais le gouvernement n'a encore rien confirmé.`,
          o: ["avait présenté", "aurait présenté", "ait présenté", "présenterait"], a: 1,
          quote: "« Selon plusieurs sources proches du dossier, le ministre <b>aurait présenté</b> sa démission hier soir, mais le gouvernement n'a encore rien confirmé. »",
          why: "Dans la presse, le <b>conditionnel</b> signale une information <b>non vérifiée</b>, rapportée d'une autre source (indices : <i>selon plusieurs sources</i>, <i>n'a encore rien confirmé</i>). Le fait est passé (<i>hier soir</i>) : on emploie le <b>conditionnel passé</b>, <i>il <b>aurait présenté</b></i>.",
          wrong: [
            "A : <i>avait présenté</i> est au plus-que-parfait : il présente le fait comme certain et suppose un autre moment passé de référence, absent ici.",
            "C : <i>ait présenté</i> est au subjonctif passé ; <i>selon</i> n'entraîne jamais le subjonctif.",
            "D : <i>présenterait</i> est au conditionnel <b>présent</b> : il marque bien le doute, mais il situe le fait dans le présent ou l'avenir. <b>Piège</b> : avec <i>hier soir</i>, il faut la forme composée."
          ],
          tip: "Conditionnel journalistique : présent pour un fait actuel (<i>le ministre serait malade</i>), passé pour un fait accompli (<i>il aurait démissionné</i>). Repères : <i>selon, d'après, de source officieuse</i>." },

        { id: 10, lvl: "B2", point: "Relatif composé après parmi : lesquels",
          q: `Les dix candidats retenus, parmi <span class="gap"></span> figurent deux étudiantes de notre école, présenteront leur projet devant le jury.`,
          o: ["lesquels", "qui", "eux", "desquels"], a: 0,
          quote: "« Les dix candidats retenus, parmi <b>lesquels</b> figurent deux étudiantes de notre école, présenteront leur projet devant le jury. »",
          why: "Il faut un <b>pronom relatif</b> après la préposition <i>parmi</i>, pour relier la proposition à l'antécédent <i>les dix candidats</i>. Après <i>parmi</i>, on emploie toujours la forme composée <i>lequel</i>, accordée avec l'antécédent (masculin pluriel) : <i>parmi <b>lesquels</b></i>.",
          wrong: [
            "B : en principe, <i>qui</i> peut suivre une préposition quand l'antécédent est une personne (<i>la collègue avec qui je travaille</i>), mais <b>pas</b> après <i>parmi</i> : on ne dit pas <i>parmi qui</i>. <b>Piège</b> : appliquer la règle générale à cette préposition.",
            "C : <i>eux</i> est un pronom personnel, pas un relatif : <i>parmi eux figurent…</i> ferait une seconde phrase indépendante, impossible au milieu de cette phrase entre virgules.",
            "D : <i>desquels</i> contient déjà <i>de</i> (<i>de + lesquels</i>) : il s'emploie après une locution en <i>de</i> (<i>au sujet desquels, près desquels</i>), pas après <i>parmi</i>."
          ],
          tip: "<i>Parmi</i> + relatif → toujours <i>lesquels / lesquelles</i>, pour les personnes comme pour les choses. Accordez avec l'antécédent : <i>les candidates, parmi lesquelles…</i>." },

        { id: 11, lvl: "B2", point: "Ordre des doubles pronoms (les leur) et accord",
          q: `<span class="dlg">— Les candidats ont-ils reçu leurs résultats ?</span><span class="dlg">— Oui, le jury <span class="gap"></span> a envoyés par courriel ce matin.</span>`,
          o: ["leur les", "les lui", "leur en", "les leur"], a: 3,
          quote: "« Oui, le jury <b>les leur</b> a envoyés par courriel ce matin. »",
          why: "On remplace deux compléments : <i>envoyer <b>leurs résultats</b></i> (COD → <i>les</i>) <i><b>aux candidats</b></i> (COI pluriel → <i>leur</i>). Quand les deux pronoms sont de la 3<sup>e</sup> personne, le COD passe <b>avant</b> le COI : <i>le jury <b>les leur</b> a envoyés</i>. Le participe <i>envoyés</i> s'accorde avec le COD <i>les</i> placé avant.",
          wrong: [
            "A : <i>leur les</i> inverse l'ordre ; avec deux pronoms de 3<sup>e</sup> personne, on dit toujours <i>le / la / les</i> + <i>lui / leur</i>. <b>Piège</b> : avec <i>me, te, nous, vous</i>, l'ordre est inverse (<i>il nous les a envoyés</i>).",
            "B : <i>lui</i> est singulier ; or il remplace <i>aux candidats</i>, au pluriel.",
            "C : <i>en</i> remplacerait une quantité indéterminée (<i>des résultats</i>) ; ici le COD est déterminé (<i>leurs résultats</i>), et le participe <i>envoyés</i> ne s'accorde jamais avec <i>en</i>."
          ],
          tip: "Ordre : <i>me / te / nous / vous</i> → <i>le / la / les</i> → <i>lui / leur</i> → <i>y</i> → <i>en</i>. Exemples : <i>je te le donne</i>, <i>je le lui donne</i>, <i>je les leur donne</i>." },

        { id: 12, lvl: "B2", point: "Interrogation indirecte : ce que (sans inversion)",
          q: `<span class="inst">Quelle phrase est correcte ?</span>`,
          o: [
            "Le journaliste a demandé au ministre qu'est-ce qu'il comptait faire pour l'emploi.",
            "Le journaliste a demandé au ministre que comptait-il faire pour l'emploi.",
            "Le journaliste a demandé au ministre ce qu'il comptait faire pour l'emploi.",
            "Le journaliste a demandé au ministre ce que comptait-il faire pour l'emploi."
          ], a: 2,
          quote: "« Le journaliste a demandé au ministre <b>ce qu'il comptait</b> faire pour l'emploi. »",
          why: "Au <b>discours indirect</b>, la question directe <i>Qu'est-ce que vous comptez faire ?</i> devient <i><b>ce que</b></i> + sujet + verbe, <b>sans inversion</b> ni point d'interrogation. Le verbe introducteur est au passé (<i>a demandé</i>) : par concordance des temps, le présent devient imparfait, <i>il <b>comptait</b></i>.",
          wrong: [
            "A : <i>qu'est-ce que</i> appartient à la question directe ; il ne s'emploie pas après <i>demander</i>. <b>Piège</b> fréquent à l'oral familier, mais incorrect à l'écrit.",
            "B : <i>que</i> + inversion (<i>que comptait-il</i>) est la forme d'une question directe soutenue ; au discours indirect, il faut <i>ce que</i> sans inversion.",
            "D : <i>ce que</i> est juste, mais l'inversion du pronom sujet (<i>comptait-il</i>) est impossible dans une interrogation indirecte."
          ],
          tip: "Direct → indirect : <i>qu'est-ce que / que</i> → <i>ce que</i> ; <i>qu'est-ce qui</i> → <i>ce qui</i> ; <i>est-ce que</i> → <i>si</i>. Ordre normal sujet + verbe, et concordance des temps si le verbe introducteur est au passé." },

        { id: 13, lvl: "B2", point: "Conséquence : si bien que + indicatif",
          q: `Les inscriptions ont fortement augmenté cette année, <span class="gap"></span> l'université a dû ouvrir deux nouveaux amphithéâtres.`,
          o: ["si bien que", "d'autant plus que", "bien que", "pour que"], a: 0,
          quote: "« Les inscriptions ont fortement augmenté cette année, <b>si bien que</b> l'université a dû ouvrir deux nouveaux amphithéâtres. »",
          why: "La seconde proposition présente la <b>conséquence</b> de la première : plus d'étudiants → ouverture de nouvelles salles. <i><b>Si bien que</b></i> introduit une conséquence réelle et se construit avec l'<b>indicatif</b>, ici <i>a dû</i>.",
          wrong: [
            "B : <i>d'autant plus que</i> introduit une <b>cause</b> qui renforce une affirmation : la phrase dirait que la hausse s'explique par l'ouverture des amphithéâtres, ce qui inverse la logique. <b>Piège</b> : connecteur proche par la forme, mais de sens opposé (cause / conséquence).",
            "C : <i>bien que</i> exprime la concession et exige le subjonctif ; or il n'y a aucune opposition entre les deux faits.",
            "D : <i>pour que</i> exprime le but et exige le subjonctif ; on ne peut pas présenter un fait déjà accompli (<i>a dû ouvrir</i>) comme un but."
          ],
          tip: "Conséquence + indicatif : <i>si bien que, de sorte que</i> (résultat), <i>tellement… que, si… que</i>. Cause : <i>parce que, puisque, d'autant plus que</i>. But + subjonctif : <i>pour que, afin que</i>." },

        { id: 14, lvl: "B2", point: "Connecteur d'opposition : néanmoins (= pourtant)",
          q: `Le dossier de candidature de Karim était complet ; la commission l'a <b>néanmoins</b> rejeté.<span class="inst" style="margin-top:8px">Quel mot peut remplacer le mot en gras sans changer le sens de la phrase ?</span>`,
          o: ["donc", "pourtant", "d'ailleurs", "en effet"], a: 1,
          quote: "« Le dossier de candidature de Karim était complet ; la commission l'a <b>pourtant</b> rejeté. »",
          why: "<i>Néanmoins</i> est un connecteur d'<b>opposition</b> (registre un peu soutenu) : on s'attendait à ce qu'un dossier complet soit accepté, mais il a été rejeté. Son équivalent courant est <i><b>pourtant</b></i> (ou <i>cependant, toutefois</i>).",
          wrong: [
            "A : <i>donc</i> introduit une <b>conséquence</b> : la phrase dirait que le dossier a été rejeté parce qu'il était complet, ce qui est illogique.",
            "C : <i>d'ailleurs</i> ajoute un argument qui va dans le même sens ; il ne marque pas le contraste attendu.",
            "D : <i>en effet</i> confirme ou explique ce qui précède. <b>Piège</b> : en anglais, <i>in effect</i> ne veut pas dire la même chose ; en français, <i>en effet</i> n'exprime jamais l'opposition."
          ],
          tip: "Opposition / concession : <i>pourtant, cependant, toutefois, néanmoins, or</i> (soutenu). Conséquence : <i>donc, par conséquent, c'est pourquoi</i>. Addition : <i>d'ailleurs, de plus</i>. Explication : <i>en effet, car</i>." },

        { id: 15, lvl: "C1", point: "Ne explétif après craindre que + subjonctif",
          q: `Face à la hausse rapide des cas, les médecins craignent que l'épidémie <span class="gap"></span> avant l'hiver.`,
          o: ["ne reprend", "ne reprendra", "n'a repris", "ne reprenne"], a: 3,
          quote: "« Face à la hausse rapide des cas, les médecins craignent que l'épidémie <b>ne reprenne</b> avant l'hiver. »",
          why: "<i>Craindre que</i> exprime un sentiment (la peur) : il est suivi du <b>subjonctif</b>, <i>qu'elle <b>reprenne</b></i>. Le <i>ne</i> qui précède est un <b><i>ne</i> explétif</b> : il n'a <b>aucune valeur négative</b> (les médecins ont peur que l'épidémie reprenne) et marque un registre soutenu. On le trouve après <i>craindre que, avoir peur que, avant que, à moins que</i>.",
          wrong: [
            "A : <i>ne reprend</i> est à l'indicatif présent : le <i>ne</i> explétif est bien placé, mais <i>craindre que</i> exige le subjonctif.",
            "B : <i>ne reprendra</i> est au futur de l'indicatif. <b>Piège</b> : l'indice <i>avant l'hiver</i> fait penser au futur, mais le subjonctif présent exprime aussi l'avenir.",
            "C : <i>n'a repris</i> est au passé composé de l'indicatif : mauvais mode, et le fait n'est pas encore réalisé."
          ],
          tip: "Le <i>ne</i> explétif est facultatif mais il n'enlève rien au sens ; le subjonctif, lui, est obligatoire. Pour la vraie négation, il faut <i>ne… pas</i> : <i>je crains qu'il <b>ne</b> vienne</i> (peur qu'il vienne) ≠ <i>je crains qu'il <b>ne vienne pas</b></i>." },

        { id: 16, lvl: "C1", point: "Inversion complexe après peut-être en tête de phrase",
          q: `<span class="inst">Quelle phrase est correcte ?</span>`,
          o: [
            "Peut-être acceptera-t-il le directeur notre proposition si nous réduisons les coûts.",
            "Peut-être que le directeur acceptera-t-il notre proposition si nous réduisons les coûts.",
            "Peut-être le directeur acceptera-t-il notre proposition si nous réduisons les coûts.",
            "Peut-être le directeur acceptera-il notre proposition si nous réduisons les coûts."
          ], a: 2,
          quote: "« <b>Peut-être le directeur acceptera-t-il</b> notre proposition si nous réduisons les coûts. »",
          why: "En tête de phrase, à l'écrit soutenu, <i>peut-être</i> entraîne l'<b>inversion du sujet</b>. Quand le sujet est un nom (<i>le directeur</i>), on fait une <b>inversion complexe</b> : le nom reste devant le verbe et un pronom de reprise (<i>il</i>) est placé après, avec un <i>-t-</i> de liaison entre deux voyelles : <i><b>le directeur acceptera-t-il</b></i>.",
          wrong: [
            "A : le pronom de reprise <i>il</i> et le nom <i>le directeur</i> sont tous deux placés après le verbe : l'inversion complexe garde le nom <b>avant</b> le verbe.",
            "B : <i>peut-être que</i> se construit <b>sans inversion</b> (<i>peut-être que le directeur acceptera</i>). <b>Piège</b> : mélanger les deux constructions.",
            "D : il manque le <i>-t-</i> euphonique : entre un verbe terminé par une voyelle (<i>acceptera</i>) et <i>il / elle / on</i>, on écrit toujours <i>-t-</i>."
          ],
          tip: "Trois constructions correctes : <i>Peut-être le directeur acceptera-<b>t</b>-il</i> (soutenu) ; <i>Peut-être que le directeur acceptera</i> (courant) ; <i>Le directeur acceptera peut-être</i> (neutre). Même règle avec <i>sans doute, aussi</i> (= donc), <i>ainsi</i>." },

        { id: 17, lvl: "C1", point: "Concession : si + adjectif + que + subjonctif",
          q: `Si brillante que <span class="gap"></span> son analyse, elle ne tient pas compte des derniers chiffres du chômage.`,
          o: ["paraisse", "paraît", "paraîtra", "paraîtrait"], a: 0,
          quote: "« Si brillante que <b>paraisse</b> son analyse, elle ne tient pas compte des derniers chiffres du chômage. »",
          why: "La structure <i><b>si</b> + adjectif + <b>que</b></i> en tête de phrase exprime la <b>concession</b> (= même si son analyse paraît très brillante) : elle est toujours suivie du <b>subjonctif</b>, <i>que <b>paraisse</b> son analyse</i>. Le sujet nominal est souvent inversé après le verbe dans ce tour soutenu.",
          wrong: [
            "B : <i>paraît</i> est à l'indicatif. <b>Piège</b> : ne pas confondre avec la conséquence <i>si… que</i> + indicatif au milieu de la phrase (<i>elle est si brillante qu'elle convainc tout le monde</i>).",
            "C : <i>paraîtra</i> est au futur de l'indicatif : mauvais mode, et la principale est au présent.",
            "D : <i>paraîtrait</i> est au conditionnel : la concession <i>si… que</i> n'admet que le subjonctif."
          ],
          tip: "Concession + subjonctif : <i>si / aussi / quelque</i> + adjectif + <i>que</i> (<i>si difficile que ce soit</i>), <i>quoi que, quel que soit, bien que</i>. Conséquence + indicatif : verbe + <i>si</i> + adjectif + <i>que</i> (<i>c'est si difficile que j'abandonne</i>)." },

        { id: 18, lvl: "C1", point: "Expression imagée : botter en touche",
          q: `Interrogé sur le budget de la culture, le ministre a <b>botté en touche</b> en évoquant une réforme encore à l'étude.<span class="inst" style="margin-top:8px">Quelle expression peut remplacer l'expression en gras sans changer le sens de la phrase ?</span>`,
          o: ["a répondu sans détour", "a éludé la question", "a marqué un point", "a perdu son sang-froid"], a: 1,
          quote: "« Interrogé sur le budget de la culture, le ministre <b>a éludé la question</b> en évoquant une réforme encore à l'étude. »",
          why: "<i>Botter en touche</i> vient du rugby : envoyer le ballon hors du terrain pour se dégager. Au sens figuré, c'est <b>éviter de répondre</b> à une question gênante en détournant la conversation. Indice : le ministre parle d'<i>une réforme encore à l'étude</i> au lieu de parler du budget. Équivalent soutenu : <i><b>éluder la question</b></i>.",
          wrong: [
            "A : <i>répondre sans détour</i> signifie répondre franchement et directement : c'est exactement le contraire.",
            "C : <i>marquer un point</i> signifie prendre un avantage dans un débat. <b>Piège</b> : les deux expressions viennent du sport, mais leur sens est différent.",
            "D : <i>perdre son sang-froid</i> signifie s'énerver, perdre le contrôle de soi ; la phrase ne parle pas de colère."
          ],
          tip: "Pour comprendre une expression imagée, partez de l'image (ici : se débarrasser du ballon) puis vérifiez avec le contexte. Famille utile : <i>éluder, esquiver, se dérober, noyer le poisson</i> = éviter de répondre." }
      ]
    }
  ]
};
