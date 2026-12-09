// TCF tout public — Maîtrise des structures de la langue — niveau B1 — Sujet 4
// Built with: node tools/build_exam.js TCF_Grammar/B1/26-11-2026/TCF_B1_004.data.js
module.exports = {
  test: "TCF",
  level: "B1",
  epreuve: "Maîtrise des structures de la langue",
  sujet: 4,
  durationMin: 15,
  storeKey: "tcf-b1-msl-sujet4",
  exercises: [
    {
      title: "Questions 1 à 18",
      kind: "Grammaire, formulation et vocabulaire",
      theme: "Prépositions de pays, comparaison, passé composé, pronoms toniques et compléments, subjonctif, impératif, discours indirect, connecteurs, négation, futur simple, pronoms démonstratifs, collocations, pronoms relatifs composés, accord du participe passé, conditionnel",
      points: 18,
      consigne: "Choisissez la bonne réponse. Les questions sont classées par ordre de difficulté croissante.",
      questions: [
        { id: 1, lvl: "A2", point: "Préposition + nom de pays masculin (au)",
          q: `L'été prochain, Inès va faire un stage de trois mois <span class="gap"></span> Portugal, à Lisbonne.`,
          o: ["en", "au", "à", "aux"], a: 1,
          quote: "« L'été prochain, Inès va faire un stage de trois mois <b>au</b> Portugal, à Lisbonne. »",
          why: "Devant un nom de pays, la préposition dépend du <b>genre</b> du pays. <i>Le Portugal</i> est <b>masculin</b> et commence par une consonne : on dit <i><b>au</b> Portugal</i> (comme <i>au Canada</i>, <i>au Maroc</i>).",
          wrong: [
            "A : <i>en</i> s'emploie devant un pays <b>féminin</b> (<i>en France</i>, <i>en Espagne</i>) ou un pays masculin qui commence par une voyelle (<i>en Iran</i>). <b>Piège</b> : <i>Portugal</i> se termine par une consonne, il est masculin.",
            "C : <i>à</i> s'emploie devant une <b>ville</b> (<i>à Lisbonne</i>, comme dans la phrase), pas devant un pays.",
            "D : <i>aux</i> s'emploie devant un pays <b>pluriel</b> (<i>aux États-Unis</i>, <i>aux Pays-Bas</i>). <i>Le Portugal</i> est singulier."
          ],
          tip: "Ville → <i><b>à</b></i> (<i>à Rome</i>). Pays féminin (souvent en <i>-e</i>) → <i><b>en</b></i> (<i>en Italie</i>). Pays masculin → <i><b>au</b></i> (<i>au Japon</i>). Pays pluriel → <i><b>aux</b></i> (<i>aux Philippines</i>). Attention : <i>le Mexique</i>, <i>le Cambodge</i> sont masculins malgré le <i>-e</i> → <i>au Mexique</i>." },

        { id: 2, lvl: "A2", point: "Comparatif d'égalité (aussi + adjectif + que)",
          q: `Ma sœur et moi mesurons toutes les deux un mètre soixante-dix : elle est <span class="gap"></span> grande que moi.`,
          o: ["autant", "plus", "si", "aussi"], a: 3,
          quote: "« Ma sœur et moi mesurons toutes les deux un mètre soixante-dix : elle est <b>aussi</b> grande que moi. »",
          why: "Les deux sœurs ont <b>la même taille</b> (<i>toutes les deux un mètre soixante-dix</i>) : c'est une <b>égalité</b>. Devant un <b>adjectif</b> (<i>grande</i>), le comparatif d'égalité est <i><b>aussi</b></i> + adjectif + <i>que</i> : <i>elle est <b>aussi</b> grande que moi</i>.",
          wrong: [
            "A : <i>autant</i> exprime aussi l'égalité, mais avec un <b>verbe</b> (<i>elle mange autant que moi</i>) ou un <b>nom</b> (<i>autant de livres que moi</i>), pas devant un adjectif. <b>Piège</b> : on ne dit pas <i>autant grande</i>.",
            "B : <i>plus</i> exprime la <b>supériorité</b> : elle serait plus grande que moi. Or la phrase dit qu'elles ont la même taille.",
            "C : <i>si</i> + adjectif + <i>que</i> ne s'emploie pour comparer que dans une phrase <b>négative</b> (<i>elle n'est pas si grande que moi</i>). Dans une phrase affirmative, il faut <i>aussi</i>."
          ],
          tip: "Égalité : <i><b>aussi</b></i> + adjectif ou adverbe (<i>aussi grand, aussi vite</i>) ; verbe + <i><b>autant</b></i> (<i>il travaille autant</i>) ; <i><b>autant de</b></i> + nom (<i>autant de temps</i>). Toujours suivi de <i>que</i>." },

        { id: 3, lvl: "A2", point: "Auxiliaire être au passé composé (rentrer)",
          q: `<span class="dlg">— Vous avez passé une bonne soirée chez Léa samedi ?</span><span class="dlg">— Oui, très bonne ! Nous <span class="gap"></span> rentrés à la maison vers deux heures du matin.</span>`,
          o: ["sommes", "avons", "sont", "ont"], a: 0,
          quote: "« Oui, très bonne ! Nous <b>sommes</b> rentrés à la maison vers deux heures du matin. »",
          why: "<i>Rentrer</i> est un verbe de <b>mouvement</b> : au passé composé, il se conjugue avec l'auxiliaire <b>être</b>. Le sujet est <i>nous</i> : <i>nous <b>sommes</b> rentrés</i>. Le participe <i>rentrés</i> est d'ailleurs accordé au pluriel, ce qui confirme l'auxiliaire <i>être</i>.",
          wrong: [
            "B : <i>avons</i> est l'auxiliaire <i>avoir</i>. <b>Piège</b> : <i>avoir</i> sert pour la majorité des verbes, mais pas pour <i>rentrer</i>, <i>aller</i>, <i>partir</i>, <i>venir</i>…",
            "C : <i>sont</i> est bien l'auxiliaire <i>être</i>, mais à la 3<sup>e</sup> personne du pluriel (<i>ils sont</i>). Avec <i>nous</i>, il faut <i>sommes</i>.",
            "D : <i>ont</i> cumule deux erreurs : mauvais auxiliaire (<i>avoir</i>) et mauvaise personne (<i>ils</i>, pas <i>nous</i>)."
          ],
          tip: "Les verbes avec <i>être</i> : pensez à la « maison » : <i>aller / venir, arriver / partir, entrer / sortir, monter / descendre, naître / mourir, rester, tomber, retourner, passer</i> et leurs composés (<i>rentrer, revenir, devenir</i>), plus tous les verbes pronominaux (<i>se lever</i>)." },

        { id: 4, lvl: "A2", point: "Pronom tonique après une préposition (avec elle)",
          q: `<span class="dlg">— Tu rentres avec Camille après le cours de danse ?</span><span class="dlg">— Oui, je rentre toujours avec <span class="gap"></span>, elle habite dans ma rue.</span>`,
          o: ["la", "lui", "elle", "sa"], a: 2,
          quote: "« Oui, je rentre toujours avec <b>elle</b>, elle habite dans ma rue. »",
          why: "Après une <b>préposition</b> (<i>avec, chez, pour, sans…</i>), on emploie un pronom <b>tonique</b> : <i>moi, toi, lui, elle, nous, vous, eux, elles</i>. <i>Camille</i> est une femme (<i><u>elle</u> habite dans ma rue</i>) : <i>avec <b>elle</b></i>.",
          wrong: [
            "A : <i>la</i> est un pronom <b>COD</b> qui se place devant le verbe (<i>je la vois</i>). Il ne peut pas suivre une préposition.",
            "B : <i>lui</i> est bien un pronom tonique, mais <b>masculin</b> (<i>avec lui</i> = avec un homme). <b>Piège</b> : <i>lui</i> est aussi un COI féminin ou masculin (<i>je lui parle</i>), mais après <i>avec</i>, <i>lui</i> désigne un homme.",
            "D : <i>sa</i> est un adjectif <b>possessif</b> : il doit être suivi d'un nom (<i>avec sa sœur</i>)."
          ],
          tip: "Préposition + personne → pronom tonique : <i>chez <b>moi</b>, pour <b>toi</b>, avec <b>lui</b> / <b>elle</b>, sans <b>nous</b>, à côté d'<b>eux</b> / d'<b>elles</b></i>." },

        { id: 5, lvl: "B1", point: "Pronom y (complément de lieu)",
          q: `<span class="dlg">— Tu vas souvent à la bibliothèque municipale ?</span><span class="dlg">— Oui, <span class="gap"></span> vais presque tous les samedis pour travailler au calme.</span>`,
          o: ["j'y", "j'en", "je la", "je lui"], a: 0,
          quote: "« Oui, <b>j'y</b> vais presque tous les samedis pour travailler au calme. »",
          why: "Le pronom <i><b>y</b></i> remplace un <b>lieu</b> où l'on va ou où l'on est, introduit par <i>à, en, dans, chez…</i> : <i>je vais <u>à la bibliothèque</u></i> → <i>j'<b>y</b> vais</i>.",
          wrong: [
            "B : <i>en</i> remplace un lieu d'où l'on <b>vient</b> (<i>je viens de la bibliothèque</i> → <i>j'en viens</i>). <b>Piège</b> : ici on <i>va à</i> la bibliothèque, on n'en revient pas.",
            "C : <i>la</i> est un pronom COD : il remplace un complément <b>sans préposition</b> (<i>je visite la bibliothèque</i> → <i>je la visite</i>). Avec <i>aller à</i>, il faut <i>y</i>.",
            "D : <i>lui</i> remplace <i>à</i> + une <b>personne</b> (<i>je parle à Paul</i> → <i>je lui parle</i>). Une bibliothèque n'est pas une personne."
          ],
          tip: "Lieu où l'on va / où l'on est (<i>à, en, dans, chez</i> + lieu) → <i><b>y</b></i> : <i>J'y vais. J'y habite.</i> Lieu d'où l'on vient (<i>de</i> + lieu) → <i><b>en</b></i> : <i>J'en reviens.</i>" },

        { id: 6, lvl: "B1", point: "Subjonctif après être content que (sentiment)",
          q: `Je suis vraiment contente que tu <span class="gap"></span> venir à mon mariage au mois de juin.`,
          o: ["peux", "pourras", "pourrais", "puisses"], a: 3,
          quote: "« Je suis vraiment contente que tu <b>puisses</b> venir à mon mariage au mois de juin. »",
          why: "Après une expression de <b>sentiment</b> + <i>que</i> (<i>être content que, être triste que, avoir peur que…</i>), on emploie le <b>subjonctif</b>. Le subjonctif de <i>pouvoir</i> est irrégulier : <i>que je puisse, que tu <b>puisses</b></i>.",
          wrong: [
            "A : <i>peux</i> est le présent de l'<b>indicatif</b>. <b>Piège</b> : après <i>je suis contente que</i>, l'indicatif n'est pas correct, même pour un fait réel.",
            "B : <i>pourras</i> est le futur de l'indicatif. Même si le mariage est dans le futur, <i>être content que</i> demande le subjonctif.",
            "C : <i>pourrais</i> est le conditionnel : il n'y a ici aucune condition ni politesse, et la construction demande le subjonctif."
          ],
          tip: "Sentiment + <i>que</i> → subjonctif : <i>Je suis <b>heureux</b> que tu sois là. J'ai <b>peur</b> qu'il fasse froid. C'est <b>dommage</b> qu'elle parte.</i> Formes à retenir : <i>que je puisse, que je fasse, que je sois, que j'aie, que j'aille, que je sache</i>." },

        { id: 7, lvl: "B1", point: "Impératif affirmatif + pronom COD (appelle-le)",
          q: `<span class="dlg">— Il y a de l'eau partout dans la cuisine ! J'appelle le plombier ?</span><span class="dlg">— Oui, <span class="gap"></span> tout de suite, avant que ça devienne pire !</span>`,
          o: ["l'appelle", "appelle-le", "appelle-lui", "le appelle"], a: 1,
          quote: "« Oui, <b>appelle-le</b> tout de suite, avant que ça devienne pire ! »",
          why: "On donne un ordre (pas de sujet) : c'est l'<b>impératif</b>. À l'impératif <b>affirmatif</b>, le pronom se place <b>après</b> le verbe, avec un trait d'union. <i>Appeler quelqu'un</i> se construit sans préposition : <i>le plombier</i> est COD → <i><b>appelle-le</b></i>.",
          wrong: [
            "A : <i>l'appelle</i> garde l'ordre du présent (<i>tu l'appelles</i>). <b>Piège</b> : à l'impératif affirmatif, le pronom passe <b>après</b> le verbe.",
            "C : <i>lui</i> est un pronom COI (<i>à quelqu'un</i>). On dit <i>appeler <u>quelqu'un</u></i>, sans <i>à</i> : il faut le COD <i>le</i>. (Comparez : <i>téléphone-<u>lui</u></i>, car on téléphone <u>à</u> quelqu'un.)",
            "D : <i>le appelle</i> : le pronom est avant le verbe (ordre impossible à l'impératif affirmatif) et il manque l'élision devant une voyelle."
          ],
          tip: "Impératif affirmatif : verbe + trait d'union + pronom (<i>prends-<b>le</b>, aide-<b>la</b>, dis-<b>lui</b>, regarde-<b>moi</b></i>). Impératif négatif : ordre normal (<i>ne <b>le</b> prends pas</i>)." },

        { id: 8, lvl: "B1", point: "Discours indirect au présent (qu'est-ce que → ce que)",
          q: `<span class="inst">Quelle phrase est correcte ?</span>`,
          o: [
            "Le guide nous demande qu'est-ce que nous voulons visiter cet après-midi.",
            "Le guide nous demande ce que voulons-nous visiter cet après-midi.",
            "Le guide nous demande ce que nous voulons visiter cet après-midi.",
            "Le guide nous demande ce qui nous voulons visiter cet après-midi."
          ], a: 2,
          quote: "« Le guide nous demande <b>ce que nous voulons</b> visiter cet après-midi. »",
          why: "Question directe : <i>« Qu'est-ce que vous voulez visiter ? »</i>. Au <b>discours indirect</b>, <i>qu'est-ce que</i> devient <i><b>ce que</b></i>, et l'ordre redevient <b>sujet + verbe</b>, sans inversion ni point d'interrogation : <i>il demande <b>ce que nous voulons</b> visiter</i>.",
          wrong: [
            "A : <i>qu'est-ce que</i> est une forme de question <b>directe</b>. <b>Piège</b> : après <i>il demande</i>, on ne garde pas <i>qu'est-ce que</i>.",
            "B : <i>voulons-nous</i> est une <b>inversion</b> de question directe. Au discours indirect, on écrit sujet + verbe : <i>nous voulons</i>.",
            "D : <i>ce qui</i> remplace un <b>sujet</b> (<i>qu'est-ce qui</i> → <i>ce qui</i>). Ici, le sujet de <i>voulons</i> est <i>nous</i> ; le mot cherché est le COD de <i>visiter</i> → <i>ce que</i>."
          ],
          tip: "Discours indirect : <i>qu'est-ce que</i> → <i><b>ce que</b></i> ; <i>qu'est-ce qui</i> → <i><b>ce qui</b></i> ; <i>est-ce que</i> / question oui-non → <i><b>si</b></i>. Les autres mots restent (<i>où, quand, comment, pourquoi</i>). Jamais d'inversion." },

        { id: 9, lvl: "B1", point: "Conséquence : donc (vs car, parce que, puisque)",
          q: `La boulangerie du quartier était fermée ce matin, <span class="gap"></span> j'ai acheté mon pain au supermarché.`,
          o: ["donc", "car", "parce que", "puisque"], a: 0,
          quote: "« La boulangerie du quartier était fermée ce matin, <b>donc</b> j'ai acheté mon pain au supermarché. »",
          why: "La première partie est la <b>cause</b> (la boulangerie est fermée), la deuxième est le <b>résultat</b> (j'achète au supermarché). Pour introduire une <b>conséquence</b>, on emploie <i><b>donc</b></i>.",
          wrong: [
            "B : <i>car</i> introduit une <b>cause</b>, pas une conséquence. La phrase voudrait dire que la boulangerie était fermée <u>parce que</u> j'ai acheté mon pain au supermarché : c'est illogique.",
            "C : <i>parce que</i> introduit aussi une <b>cause</b>. <b>Piège</b> : il inverse la logique de la phrase.",
            "D : <i>puisque</i> introduit une cause connue de tous. Ici encore, il présenterait l'achat au supermarché comme la cause de la fermeture."
          ],
          tip: "Test simple : mettez la phrase dans l'ordre « cause → conséquence ». Avant la conséquence : <i><b>donc</b>, alors, c'est pourquoi</i>. Avant la cause : <i><b>car</b>, parce que, puisque</i>." },

        { id: 10, lvl: "B1", point: "Restriction ne… que (= seulement)",
          q: `Mon petit frère est très difficile : il ne mange <span class="gap"></span> des pâtes et refuse tous les autres plats.`,
          o: ["pas", "jamais", "plus", "que"], a: 3,
          quote: "« Mon petit frère est très difficile : il ne mange <b>que</b> des pâtes et refuse tous les autres plats. »",
          why: "Le frère mange des pâtes, et <b>seulement</b> des pâtes (il refuse les autres plats). Pour exprimer cette <b>restriction</b>, on emploie <i>ne… <b>que</b></i> : <i>il <b>ne</b> mange <b>que</b> des pâtes</i> = il mange seulement des pâtes. Ce n'est pas une vraie négation : l'article <i>des</i> reste.",
          wrong: [
            "A : <i>ne… pas</i> dirait qu'il ne mange <b>pas</b> de pâtes : c'est le contraire du sens. Et après <i>pas</i>, il faudrait <i>de</i> (<i>pas <u>de</u> pâtes</i>).",
            "B : <i>ne… jamais</i> dirait qu'il ne mange jamais de pâtes : contradictoire avec <i>refuse tous les <u>autres</u> plats</i>. Il faudrait aussi <i>de</i>.",
            "C : <i>ne… plus</i> dirait qu'il a arrêté de manger des pâtes. <b>Piège</b> : <i>ne… plus</i> et <i>ne… que</i> se ressemblent, mais seul <i>que</i> veut dire « seulement »."
          ],
          tip: "<i>ne… que</i> = <i>seulement</i>, ce n'est pas une négation : <i>Je <b>n'</b>ai <b>que</b> dix euros</i> = j'ai seulement dix euros. L'article ne change pas (<i>des, du, de la</i> restent)." },

        { id: 11, lvl: "B1", point: "Futur simple irrégulier (envoyer)",
          q: `Comme promis, je vous <span class="gap"></span> le dossier complet par e-mail demain matin.`,
          o: ["envoyerai", "enverrai", "envoierai", "enverrais"], a: 1,
          quote: "« Comme promis, je vous <b>enverrai</b> le dossier complet par e-mail demain matin. »",
          why: "<i>Demain matin</i> et <i>comme promis</i> indiquent une action <b>future et certaine</b> : on emploie le <b>futur simple</b>. <i>Envoyer</i> a un radical irrégulier au futur : <i>j'<b>enverr</b>-</i> + <i>-ai</i> → <i>j'<b>enverrai</b></i> (comme <i>voir</i> → <i>je verrai</i>).",
          wrong: [
            "A : <i>envoyerai</i> applique la règle régulière (infinitif + <i>-ai</i>). <b>Piège</b> : <i>envoyer</i> est irrégulier au futur, cette forme n'existe pas.",
            "C : <i>envoierai</i> n'existe pas non plus : le radical du futur est <i>enverr-</i>, pas <i>envoier-</i>.",
            "D : <i>enverrais</i> est le <b>conditionnel</b> (<i>-ais</i>). Une promesse ferme pour demain demande le futur (<i>-ai</i>)."
          ],
          tip: "Futurs irréguliers à connaître : <i>envoyer → j'<b>enverr</b>ai</i>, <i>voir → je <b>verr</b>ai</i>, <i>pouvoir → je <b>pourr</b>ai</i>, <i>courir → je <b>courr</b>ai</i>, <i>aller → j'<b>ir</b>ai</i>, <i>faire → je <b>fer</b>ai</i>. Futur : <i>je …ai</i> ; conditionnel : <i>je …ais</i>." },

        { id: 12, lvl: "B1", point: "Pronom démonstratif + relatif (celui qui)",
          q: `Parmi tous ces manteaux, je préfère <span class="gap"></span> qui est en laine grise.`,
          o: ["celle", "ceux", "celui", "celui-ci"], a: 2,
          quote: "« Parmi tous ces manteaux, je préfère <b>celui</b> qui est en laine grise. »",
          why: "Le pronom démonstratif remplace <i>le manteau</i> pour éviter la répétition. <i>Manteau</i> est <b>masculin</b>, et le verbe <i>est</i> montre qu'il y en a <b>un seul</b> : masculin singulier → <i><b>celui</b></i>, suivi du relatif <i>qui</i>.",
          wrong: [
            "A : <i>celle</i> est <b>féminin</b> (<i>la veste → celle</i>). <i>Un manteau</i> est masculin.",
            "B : <i>ceux</i> est masculin <b>pluriel</b>. Avec <i>ceux</i>, le verbe serait au pluriel (<i>ceux qui <u>sont</u></i>), or on a <i>qui est</i>.",
            "D : <i>celui-ci</i> s'emploie seul pour montrer un objet (<i>je préfère celui-ci</i>). <b>Piège</b> : devant <i>qui, que, de</i>, on n'ajoute pas <i>-ci</i> : on dit <i>celui qui</i>."
          ],
          tip: "<i>celui</i> (masc. sing.), <i>celle</i> (fém. sing.), <i>ceux</i> (masc. plur.), <i>celles</i> (fém. plur.). Jamais seuls : ils sont suivis de <i>qui / que / dont / de</i> (<i>celui que j'ai acheté, celle de Marie</i>) ou de <i>-ci / -là</i> (<i>celui-ci</i>)." },

        { id: 13, lvl: "B1", point: "Collocation : prendre une décision",
          q: `Après une longue réunion, l'équipe a enfin <span class="gap"></span> une décision sur le nouveau projet.`,
          o: ["pris", "fait", "donné", "mis"], a: 0,
          quote: "« Après une longue réunion, l'équipe a enfin <b>pris</b> une décision sur le nouveau projet. »",
          why: "En français, le nom <i>décision</i> va avec le verbe <i><b>prendre</b></i> : on <i>prend une décision</i>. C'est une <b>expression fixe</b> (une collocation) : <i>l'équipe a <b>pris</b> une décision</i>.",
          wrong: [
            "B : <i>faire une décision</i> est un <b>calque de l'anglais</b> (<i>to make a decision</i>). <b>Piège</b> : très fréquent chez les anglophones, mais incorrect en français.",
            "C : <i>donner</i> ne s'emploie pas avec <i>décision</i>. On peut <i>donner un avis</i> ou <i>donner son accord</i>, mais pas <i>donner une décision</i>.",
            "D : <i>mettre une décision</i> n'existe pas. <i>Mettre</i> s'emploie dans d'autres expressions (<i>mettre fin à</i>, <i>mettre en place</i>)."
          ],
          tip: "Apprenez le nom avec son verbe : <i><b>prendre</b> une décision, une photo, rendez-vous, des nouvelles</i> ; <i><b>faire</b> un effort, une erreur, la cuisine</i> ; <i><b>poser</b> une question</i>." },

        { id: 14, lvl: "B2", point: "Subjonctif après ne pas penser que (opinion négative)",
          q: `Je ne pense pas que Bastien <span class="gap"></span> chez lui en ce moment : sa voiture n'est pas devant la maison.`,
          o: ["est", "sera", "serait", "soit"], a: 3,
          quote: "« Je ne pense pas que Bastien <b>soit</b> chez lui en ce moment : sa voiture n'est pas devant la maison. »",
          why: "À la forme affirmative, <i>penser que</i> est suivi de l'indicatif (<i>je pense qu'il est chez lui</i>). Mais à la forme <b>négative</b>, l'opinion devient un <b>doute</b> : <i>je <b>ne</b> pense <b>pas</b> que</i> + <b>subjonctif</b>. <i>Être</i> au subjonctif : <i>qu'il <b>soit</b></i>.",
          wrong: [
            "A : <i>est</i> (indicatif) est correct après <i>je pense que</i>. <b>Piège</b> : avec la négation <i>je ne pense pas que</i>, la langue standard demande le subjonctif.",
            "B : <i>sera</i> est le futur ; or <i>en ce moment</i> parle du présent. Et la négation demande le subjonctif.",
            "C : <i>serait</i> est le conditionnel : il n'y a ici aucune condition (<i>si…</i>). Après <i>je ne pense pas que</i>, il faut le subjonctif."
          ],
          tip: "<i>Je pense / je crois / je trouve que</i> + <b>indicatif</b>. <i>Je <b>ne</b> pense <b>pas</b> / je <b>ne</b> crois <b>pas</b> que</i>, <i>je doute que</i> + <b>subjonctif</b>. Même règle pour la question avec inversion : <i>Penses-tu qu'il <b>soit</b> là ?</i>" },

        { id: 15, lvl: "B2", point: "But : pour que + subjonctif (savoir)",
          q: `Je t'envoie un plan par message pour que tu <span class="gap"></span> exactement où se trouve la maison.`,
          o: ["sais", "saches", "sauras", "savoir"], a: 1,
          quote: "« Je t'envoie un plan par message pour que tu <b>saches</b> exactement où se trouve la maison. »",
          why: "<i><b>Pour que</b></i> exprime le <b>but</b>. Quand le sujet des deux verbes est différent (<i>je</i> envoie / <i>tu</i> sais), on emploie <i>pour que</i> + <b>subjonctif</b>. Le subjonctif de <i>savoir</i> est irrégulier : <i>que je sache, que tu <b>saches</b></i>.",
          wrong: [
            "A : <i>sais</i> est le présent de l'<b>indicatif</b>. <b>Piège</b> : <i>pour que</i> est toujours suivi du subjonctif.",
            "C : <i>sauras</i> est le futur. Le but est bien dans l'avenir, mais <i>pour que</i> n'accepte pas le futur : il demande le subjonctif.",
            "D : l'<b>infinitif</b> s'emploie après <i>pour</i> seul, quand les deux verbes ont le <b>même sujet</b> (<i>je t'envoie un plan pour <u>t'aider</u></i>). Après <i>pour que</i> + sujet (<i>tu</i>), il faut un verbe conjugué au subjonctif."
          ],
          tip: "Même sujet → <i><b>pour</b></i> + infinitif (<i>Je travaille pour réussir.</i>). Sujets différents → <i><b>pour que</b></i> + subjonctif (<i>Je travaille pour que mes enfants réussissent.</i>). Même règle avec <i>afin de / afin que</i>." },

        { id: 16, lvl: "B2", point: "Relatif composé auquel (participer à)",
          q: `Le concours de photographie <span class="gap"></span> je participe cette année est ouvert à tous les amateurs.`,
          o: ["dont", "lequel", "auquel", "duquel"], a: 2,
          quote: "« Le concours de photographie <b>auquel</b> je participe cette année est ouvert à tous les amateurs. »",
          why: "On dit <i>participer <b>à</b> quelque chose</i> : <i>je participe <u>au concours</u></i>. Quand le verbe se construit avec <i>à</i> et que l'antécédent est une chose, on emploie <i>à</i> + <i>lequel</i> = <i><b>auquel</b></i> (masculin singulier, comme <i>le concours</i>).",
          wrong: [
            "A : <i>dont</i> remplace un complément introduit par <i>de</i> (<i>le concours dont je parle</i> = parler <u>de</u>). <b>Piège</b> : <i>participer</i> se construit avec <i>à</i>, pas avec <i>de</i>.",
            "B : <i>lequel</i> seul s'emploie après une préposition écrite (<i>sur lequel, pour lequel</i>). Ici, la préposition <i>à</i> manque : il faut la contracter avec <i>lequel</i>.",
            "D : <i>duquel</i> = <i>de</i> + <i>lequel</i> ; il s'emploie avec une locution en <i>de</i> (<i>près duquel, à côté duquel</i>). Le verbe demande <i>à</i>."
          ],
          tip: "Cherchez la préposition du verbe : <i>à</i> + lequel → <i><b>auquel</b>, à laquelle, <b>auxquels</b>, <b>auxquelles</b></i> (<i>penser à, participer à, s'intéresser à</i>). <i>de</i> + verbe → <i><b>dont</b></i> (<i>parler de</i>). <i>près de, à côté de</i> → <i><b>duquel</b></i>." },

        { id: 17, lvl: "B2", point: "Accord du participe passé avec le COD placé avant (avoir)",
          q: `<span class="inst">Quelle phrase est correcte ?</span>`,
          o: [
            "Les photos que tu m'as envoyé hier sont vraiment magnifiques.",
            "Les photos que tu m'as envoyés hier sont vraiment magnifiques.",
            "Les photos que tu m'as envoyée hier sont vraiment magnifiques.",
            "Les photos que tu m'as envoyées hier sont vraiment magnifiques."
          ], a: 3,
          quote: "« Les photos que tu m'as <b>envoyées</b> hier sont vraiment magnifiques. »",
          why: "Avec l'auxiliaire <i>avoir</i>, le participe passé ne s'accorde pas avec le sujet. Mais il s'accorde avec le <b>COD</b> quand ce COD est placé <b>avant</b> le verbe. Ici, le COD est <i>que</i>, qui remplace <i>les photos</i> (féminin pluriel) : <i>tu m'as <b>envoyées</b></i> (+ <i>e</i> + <i>s</i>).",
          wrong: [
            "A : <i>envoyé</i> n'est pas accordé. <b>Piège</b> : on croit qu'avec <i>avoir</i> on n'accorde jamais ; or le COD <i>que</i> (= les photos) est placé avant.",
            "B : <i>envoyés</i> est au masculin pluriel. <i>Les photos</i> est féminin : il manque le <i>e</i>.",
            "C : <i>envoyée</i> est au féminin singulier. Il y a plusieurs photos : il manque le <i>s</i>. Et <i>m'</i> (= à moi) est un COI : on n'accorde pas avec lui."
          ],
          tip: "Avec <i>avoir</i>, posez la question <i>quoi ?</i> : si la réponse (le COD) est <b>avant</b> le verbe (<i>que, la, les, l'</i>), on accorde. <i>La lettre que j'ai écrit<b>e</b>. Ces chaussures, je les ai achet<b>ées</b> hier.</i> Si le COD est après (<i>j'ai écrit une lettre</i>), pas d'accord." },

        { id: 18, lvl: "B2", point: "Conditionnel passé pour une information non confirmée",
          q: `<span class="inst">Dans un article de presse, quelle phrase présente l'information comme non confirmée ?</span>`,
          o: [
            "Le voleur a été arrêté hier soir près de la gare.",
            "Le voleur aurait été arrêté hier soir près de la gare.",
            "Le voleur avait été arrêté hier soir près de la gare.",
            "Le voleur serait arrêté hier soir près de la gare."
          ], a: 1,
          quote: "« Le voleur <b>aurait été arrêté</b> hier soir près de la gare. »",
          why: "Dans la presse, le <b>conditionnel</b> sert à donner une information <b>non vérifiée</b> (= « selon certaines sources »). Pour un fait <b>passé</b> (<i>hier soir</i>), on emploie le <b>conditionnel passé</b> : <i>il <b>aurait été arrêté</b></i>.",
          wrong: [
            "A : <i>a été arrêté</i> (passé composé) présente le fait comme <b>certain</b>. Le journaliste affirme que c'est vrai.",
            "C : <i>avait été arrêté</i> (plus-que-parfait) présente aussi le fait comme certain, et il exprime une action antérieure à un autre moment du passé. <b>Piège</b> : il ressemble à <i>aurait été</i>, mais ce n'est pas un conditionnel.",
            "D : <i>serait arrêté</i> est le conditionnel <b>présent</b>. Pour un fait passé (<i>hier soir</i>), il faut le conditionnel passé (<i>aurait été</i>)."
          ],
          tip: "Information non confirmée : fait présent → conditionnel présent (<i>le ministre <b>serait</b> malade</i>) ; fait passé → conditionnel passé (<i>l'incendie <b>aurait fait</b> trois blessés</i>). Souvent avec <i>selon…, d'après…</i>." }
      ]
    }
  ]
};
