// TCF tout public — Maîtrise des structures de la langue — niveau B1 — Sujet 3
// Built with: node tools/build_exam.js TCF_Grammar/B1/26-11-2026/TCF_B1_003.data.js
module.exports = {
  test: "TCF",
  level: "B1",
  epreuve: "Maîtrise des structures de la langue",
  sujet: 3,
  durationMin: 15,
  storeKey: "tcf-b1-msl-sujet3",
  exercises: [
    {
      title: "Questions 1 à 18",
      kind: "Grammaire, formulation et vocabulaire",
      theme: "Futur proche, articles, pronoms compléments, expressions de temps, pronoms relatifs, gérondif, pronom en, subjonctif, futur antérieur, connecteurs, conditionnel, négation, voix passive, adjectif verbal, expression de la cause",
      points: 18,
      consigne: "Choisissez la bonne réponse. Les questions sont classées par ordre de difficulté croissante.",
      questions: [
        { id: 1, lvl: "A2", point: "Futur proche (aller + infinitif)",
          q: `Demain soir, nous <span class="gap"></span> dîner chez mes beaux-parents pour fêter l'anniversaire de ma belle-mère.`,
          o: ["venons de", "allons", "sommes", "avons"], a: 1,
          quote: "« Demain soir, nous <b>allons</b> dîner chez mes beaux-parents pour fêter l'anniversaire de ma belle-mère. »",
          why: "<i>Demain soir</i> indique une action <b>future</b> et proche. Pour parler d'un projet proche, on emploie le <b>futur proche</b> : <i>aller</i> au présent + infinitif. Avec <i>nous</i> : <i>nous <b>allons</b> dîner</i>.",
          wrong: [
            "A : <i>venir de</i> + infinitif, c'est le <b>passé récent</b> (<i>nous venons de dîner</i> = nous avons dîné il y a quelques minutes). <b>Piège</b> : avec <i>demain soir</i>, il faut un futur.",
            "C : <i>être</i> + infinitif n'existe pas pour exprimer le futur. On ne dit pas <i>nous sommes dîner</i>.",
            "D : <i>avoir</i> + infinitif ne forme pas de temps. Au passé composé, on dirait <i>nous avons dîné</i> (participe passé), mais c'est un passé."
          ],
          tip: "Trois temps « proches » : <i>je <b>vais</b> partir</i> (futur proche), <i>je <b>suis en train de</b> partir</i> (présent en cours), <i>je <b>viens de</b> partir</i> (passé récent). Regardez le marqueur de temps : <i>demain, ce soir, bientôt</i> → <i>aller</i> + infinitif." },

        { id: 2, lvl: "A2", point: "Article partitif féminin (de la)",
          q: `<span class="dlg">— Qu'est-ce qu'il faut acheter pour faire des crêpes ?</span><span class="dlg">— Il faut <span class="gap"></span> farine, des œufs, du lait et un peu de sucre.</span>`,
          o: ["du", "de", "des", "de la"], a: 3,
          quote: "« Il faut <b>de la</b> farine, des œufs, du lait et un peu de sucre. »",
          why: "On parle d'une <b>quantité non précise</b> d'un produit qu'on ne compte pas : on utilise l'article <b>partitif</b>. <i>Farine</i> est un nom <b>féminin singulier</b> (<i>la farine</i>) : <i>il faut <b>de la</b> farine</i>.",
          wrong: [
            "A : <i>du</i> est le partitif <b>masculin</b> (<i>du lait</i>, <i>du sucre</i>). <i>Farine</i> est féminin.",
            "B : <i>de</i> seul s'emploie après une <b>négation</b> (<i>il n'y a pas de farine</i>) ou après une <b>quantité</b> (<i>un peu de sucre</i>, <i>un kilo de farine</i>). <b>Piège</b> : <i>un peu de sucre</i> est dans la phrase, mais devant <i>farine</i>, il n'y a pas de quantité.",
            "C : <i>des</i> est pour un nom <b>pluriel</b> qu'on peut compter (<i>des œufs</i>). <i>Farine</i> est singulier."
          ],
          tip: "Partitif : <i><b>du</b></i> (masculin), <i><b>de la</b></i> (féminin), <i><b>de l'</b></i> (devant voyelle : <i>de l'eau</i>), <i><b>des</b></i> (pluriel). Après une négation ou une quantité (<i>beaucoup, un peu, un litre</i>) → seulement <i>de / d'</i>." },

        { id: 3, lvl: "A2", point: "Pronom COD pluriel (les)",
          q: `<span class="dlg">— Tu connais les nouveaux voisins du troisième étage ?</span><span class="dlg">— Oui, je <span class="gap"></span> vois souvent dans l'escalier le matin.</span>`,
          o: ["les", "leur", "lui", "y"], a: 0,
          quote: "« Oui, je <b>les</b> vois souvent dans l'escalier le matin. »",
          why: "On construit le verbe <i>voir</i> <b>sans préposition</b> : <i>je vois <u>les voisins</u></i>. <i>Les voisins</i> est donc un complément d'objet <b>direct</b> (COD), masculin pluriel. Le pronom COD pluriel est <i><b>les</b></i> : <i>je <b>les</b> vois</i>.",
          wrong: [
            "B : <i>leur</i> remplace <i>à</i> + des personnes (COI pluriel) : <i>je parle <u>à mes voisins</u></i> → <i>je leur parle</i>. <b>Piège</b> : on dit <i>voir quelqu'un</i>, pas <i>voir à quelqu'un</i>.",
            "C : <i>lui</i> est un COI <b>singulier</b> (<i>à lui, à elle</i>). Ici, les voisins sont plusieurs, et <i>voir</i> n'a pas de <i>à</i>.",
            "D : <i>y</i> remplace un <b>lieu</b> ou <i>à</i> + une chose (<i>j'y vais</i>, <i>j'y pense</i>), pas des personnes compléments de <i>voir</i>."
          ],
          tip: "Posez la question : verbe + <i>qui ?</i> sans préposition → COD (<i>le, la, les</i>) ; verbe + <i>à qui ?</i> → COI (<i>lui, leur</i>). <i>Je vois qui ?</i> → <i>les</i>. <i>Je téléphone à qui ?</i> → <i>leur</i>." },

        { id: 4, lvl: "A2", point: "Il y a + durée (moment passé)",
          q: `Nadia a commencé son nouveau travail à la banque <span class="gap"></span> trois semaines.`,
          o: ["depuis", "pendant", "il y a", "dans"], a: 2,
          quote: "« Nadia a commencé son nouveau travail à la banque <b>il y a</b> trois semaines. »",
          why: "Le verbe <i>a commencé</i> est au passé composé : c'est une action <b>ponctuelle</b>, terminée, à un moment du passé. Pour dire <b>quand</b> elle a eu lieu par rapport à aujourd'hui, on emploie <i><b>il y a</b></i> + durée : <i>il y a trois semaines</i>.",
          wrong: [
            "A : <i>depuis</i> s'emploie pour une action qui <b>continue</b> aujourd'hui, en général avec le présent : <i>elle travaille à la banque depuis trois semaines</i>. <b>Piège</b> : <i>commencer</i> est un moment précis, il ne dure pas.",
            "B : <i>pendant</i> indique la <b>durée</b> d'une action (<i>elle a travaillé pendant trois semaines</i>). Mais on ne commence pas « pendant trois semaines ».",
            "D : <i>dans</i> + durée indique le <b>futur</b> (<i>elle commencera dans trois semaines</i>). Ici, le verbe est au passé."
          ],
          tip: "<i><b>il y a</b></i> + durée = un moment passé (<i>je suis arrivé il y a deux ans</i>). <i><b>depuis</b></i> = ça continue (<i>j'habite ici depuis deux ans</i>). <i><b>pendant</b></i> = durée complète (<i>j'ai habité là pendant deux ans</i>). <i><b>dans</b></i> = futur (<i>je pars dans deux jours</i>)." },

        { id: 5, lvl: "B1", point: "Pronom relatif que (COD)",
          q: `Le gâteau au chocolat <span class="gap"></span> ta mère a préparé pour la fête était vraiment délicieux.`,
          o: ["que", "qui", "dont", "où"], a: 0,
          quote: "« Le gâteau au chocolat <b>que</b> ta mère a préparé pour la fête était vraiment délicieux. »",
          why: "Dans la proposition relative, le sujet du verbe <i>a préparé</i> est <i>ta mère</i>. <i>Le gâteau</i> est le <b>complément d'objet direct</b> : <i>ta mère a préparé <u>le gâteau</u></i>. Le relatif COD est <i><b>que</b></i>.",
          wrong: [
            "B : <i>qui</i> est le relatif <b>sujet</b> : il est directement suivi du verbe (<i>le gâteau <u>qui</u> est sur la table</i>). <b>Piège</b> : ici, le verbe a déjà un sujet, <i>ta mère</i>.",
            "C : <i>dont</i> remplace un complément introduit par <i>de</i> (<i>le gâteau dont je rêve</i> = rêver <u>de</u>). On dit <i>préparer quelque chose</i>, sans <i>de</i>.",
            "D : <i>où</i> remplace un <b>lieu</b> ou un <b>moment</b> (<i>la cuisine où elle a préparé le gâteau</i>). Un gâteau n'est ni un lieu ni un moment."
          ],
          tip: "Regardez ce qui suit le blanc : un <b>verbe</b> directement → <i>qui</i> (<i>l'ami qui vient</i>) ; un <b>sujet + verbe</b> → <i>que</i> (<i>l'ami que j'invite</i>). Verbe + <i>de</i> → <i>dont</i> ; lieu ou temps → <i>où</i>." },

        { id: 6, lvl: "B1", point: "Gérondif (en + participe présent)",
          q: `Le soir, Lucas prépare le dîner <span class="gap"></span> la radio pour se détendre.`,
          o: ["en écouter", "écouté", "en écouté", "en écoutant"], a: 3,
          quote: "« Le soir, Lucas prépare le dîner <b>en écoutant</b> la radio pour se détendre. »",
          why: "Lucas fait <b>deux actions en même temps</b> : il prépare le dîner et il écoute la radio. Pour exprimer cette simultanéité, on utilise le <b>gérondif</b> : <i>en</i> + participe présent (radical de <i>nous écoutons</i> + <i>-ant</i>) → <i><b>en écoutant</b></i>.",
          wrong: [
            "A : après <i>en</i>, on ne met jamais l'infinitif. <i>En écouter</i> est impossible ici.",
            "B : <i>écouté</i> est un participe passé ; il sert à former les temps composés (<i>il a écouté</i>), pas à exprimer deux actions simultanées.",
            "C : <i>en écouté</i> mélange le gérondif et le participe passé. <b>Piège</b> : à l'oral, on peut confondre, mais le gérondif se termine toujours par <i>-ant</i>."
          ],
          tip: "Gérondif = <i>en</i> + <i>nous</i> au présent sans <i>-ons</i> + <i>-ant</i> : <i>nous finissons</i> → <i>en finissant</i> ; <i>nous faisons</i> → <i>en faisant</i>. Exceptions : <i>en étant, en ayant, en sachant</i>. Le sujet des deux actions est le même." },

        { id: 7, lvl: "B1", point: "Pronom en (se souvenir de)",
          q: `<span class="dlg">— Tu te souviens de ton premier jour au lycée ?</span><span class="dlg">— Oui, je <span class="gap"></span> souviens très bien : j'étais très stressé.</span>`,
          o: ["m'y", "m'en", "me le", "me lui"], a: 1,
          quote: "« Oui, je <b>m'en</b> souviens très bien : j'étais très stressé. »",
          why: "On dit <i>se souvenir <b>de</b> quelque chose</i> : <i>je me souviens <u>de mon premier jour</u></i>. Le pronom qui remplace <i>de</i> + une chose est <i><b>en</b></i>. Avec le pronom réfléchi : <i>je <b>m'en</b> souviens</i>.",
          wrong: [
            "A : <i>y</i> remplace <i>à</i> + une chose (<i>penser à</i> → <i>j'y pense</i>). <b>Piège</b> : <i>se souvenir</i> se construit avec <i>de</i>, pas avec <i>à</i>.",
            "C : <i>le</i> remplace un COD, sans préposition. Or <i>se souvenir</i> a toujours la préposition <i>de</i>.",
            "D : <i>lui</i> remplace <i>à</i> + une personne. Ici, il s'agit d'une chose introduite par <i>de</i>."
          ],
          tip: "Le test : quelle préposition suit le verbe ? <i>de</i> + chose → <i><b>en</b></i> (<i>parler de, avoir besoin de, se souvenir de, s'occuper de</i>) ; <i>à</i> + chose → <i><b>y</b></i> (<i>penser à, s'intéresser à, réfléchir à</i>)." },

        { id: 8, lvl: "B1", point: "Subjonctif après il faut que (aller)",
          q: `Pour refaire votre carte d'identité, il faut que vous <span class="gap"></span> à la mairie avec deux photos.`,
          o: ["allez", "irez", "alliez", "iriez"], a: 2,
          quote: "« Pour refaire votre carte d'identité, il faut que vous <b>alliez</b> à la mairie avec deux photos. »",
          why: "<i>Il faut que</i> exprime une <b>obligation</b> : il est toujours suivi du <b>subjonctif</b>. Le subjonctif présent de <i>aller</i> avec <i>vous</i> est <i>que vous <b>alliez</b></i> (comme <i>que nous allions</i>).",
          wrong: [
            "A : <i>allez</i> est l'<b>indicatif</b> présent. <b>Piège</b> : après <i>il faut que</i>, l'indicatif est impossible.",
            "B : <i>irez</i> est le futur simple (indicatif). Même si l'action est dans le futur, <i>il faut que</i> demande le subjonctif.",
            "D : <i>iriez</i> est le conditionnel. Il ne s'emploie pas après <i>il faut que</i>."
          ],
          tip: "Toujours le subjonctif après une <b>obligation</b> ou une <b>volonté</b> : <i>il faut que, il est nécessaire que, je veux que, j'aimerais que</i>. Subjonctifs irréguliers à connaître : <i>que j'aille, que je fasse, que je sois, que j'aie, que je puisse, que je sache</i>." },

        { id: 9, lvl: "B1", point: "Futur antérieur (action terminée avant un moment futur)",
          q: `Ne t'inquiète pas : demain soir, j'<span class="gap"></span> tous mes examens et je serai enfin en vacances.`,
          o: ["aurai déjà terminé", "avais déjà terminé", "aurais déjà terminé", "ai déjà terminé"], a: 0,
          quote: "« Ne t'inquiète pas : demain soir, j'<b>aurai déjà terminé</b> tous mes examens et je serai enfin en vacances. »",
          why: "On se place à un moment du <b>futur</b> (<i>demain soir</i>) et on dit qu'une action sera <b>finie avant</b> ce moment. On emploie le <b>futur antérieur</b> : <i>avoir</i> au futur simple + participe passé → <i>j'<b>aurai</b> déjà <b>terminé</b></i>. Le verbe suivant, <i>je serai</i>, est aussi au futur.",
          wrong: [
            "B : <i>avais terminé</i> est le plus-que-parfait : il exprime une action antérieure dans le <b>passé</b>. Avec <i>demain soir</i>, c'est impossible.",
            "C : <i>aurais terminé</i> est le conditionnel passé (hypothèse, regret). <b>Piège</b> : <i>aurai</i> (futur) et <i>aurais</i> (conditionnel) se prononcent presque pareil, mais ici il n'y a aucune condition.",
            "D : <i>ai terminé</i> est le passé composé : l'action serait déjà finie aujourd'hui. Avec <i>demain soir</i>, il faut un temps du futur."
          ],
          tip: "Futur antérieur = <i>aurai / serai</i> + participe passé. On l'emploie pour une action finie avant un autre moment futur : <i>À 20 h, j'<b>aurai fini</b> ; quand tu arriveras, je <b>serai parti</b></i>. Pour ne pas confondre : futur <i>j'aurai</i> (sans <i>s</i>), conditionnel <i>j'aurais</i> (avec <i>s</i>)." },

        { id: 10, lvl: "B1", point: "Opposition : pourtant",
          q: `Julie a beaucoup révisé son code de la route ; <span class="gap"></span>, elle a raté l'examen.`,
          o: ["donc", "parce que", "alors", "pourtant"], a: 3,
          quote: "« Julie a beaucoup révisé son code de la route ; <b>pourtant</b>, elle a raté l'examen. »",
          why: "Le résultat est <b>surprenant</b> : normalement, quand on révise beaucoup, on réussit. Pour introduire un fait contraire à ce qu'on attend, on emploie un mot d'<b>opposition</b> : <i><b>pourtant</b></i> (= mais, malgré cela).",
          wrong: [
            "A : <i>donc</i> exprime une <b>conséquence</b> logique. <b>Piège</b> : rater l'examen n'est pas la conséquence logique de beaucoup réviser.",
            "B : <i>parce que</i> introduit une <b>cause</b> et ne s'emploie pas seul entre deux virgules. Et rater l'examen n'est pas la cause des révisions.",
            "C : <i>alors</i> exprime aussi une <b>conséquence</b> (= donc). Le sens est contraire à la logique de la phrase."
          ],
          tip: "Fait inattendu → <i>pourtant, cependant, mais, malgré cela</i>. Conséquence → <i>donc, alors, c'est pourquoi</i>. Cause → <i>parce que, car, comme</i>. Lisez les deux parties et demandez-vous : est-ce logique ou surprenant ?" },

        { id: 11, lvl: "B1", point: "Conditionnel de politesse (je voudrais)",
          q: `<span class="dlg">— Cabinet médical du docteur Martin, bonjour !</span><span class="dlg">— Bonjour, madame. Je <span class="gap"></span> prendre rendez-vous pour cette semaine, s'il vous plaît.</span>`,
          o: ["voudrai", "voudrais", "voudrait", "veuille"], a: 1,
          quote: "« Bonjour, madame. Je <b>voudrais</b> prendre rendez-vous pour cette semaine, s'il vous plaît. »",
          why: "Pour faire une <b>demande polie</b>, on emploie le <b>conditionnel présent</b> : <i>je <b>voudrais</b></i> est plus poli que <i>je veux</i>. Avec <i>je</i>, le conditionnel se termine par <i>-ais</i>.",
          wrong: [
            "A : <i>voudrai</i> (sans <i>s</i>) est le <b>futur simple</b>. <b>Piège</b> : la prononciation est très proche, mais la demande se fait maintenant, au téléphone ; on ne dit pas « je voudrai plus tard ».",
            "C : <i>voudrait</i> est bien le conditionnel, mais pour <i>il / elle</i>. Avec <i>je</i>, il faut <i>-ais</i>.",
            "D : <i>veuille</i> est le subjonctif. Il n'y a ici aucun mot qui demande le subjonctif (comme <i>il faut que</i>)."
          ],
          tip: "Formules de politesse au conditionnel : <i>je voudrais…, j'aimerais…, pourriez-vous… ?, auriez-vous… ?</i> Terminaisons du conditionnel : <i>-ais, -ais, -ait, -ions, -iez, -aient</i>." },

        { id: 12, lvl: "B1", point: "Place de la négation devant un infinitif (ne pas + infinitif)",
          q: `<span class="inst">Quelle phrase est correcte ?</span>`,
          o: [
            "Le médecin m'a conseillé de ne manger pas trop de sucre le soir.",
            "Le médecin m'a conseillé ne de pas manger trop de sucre le soir.",
            "Le médecin m'a conseillé de ne pas manger trop de sucre le soir.",
            "Le médecin m'a conseillé de pas ne manger trop de sucre le soir."
          ], a: 2,
          quote: "« Le médecin m'a conseillé <b>de ne pas manger</b> trop de sucre le soir. »",
          why: "Avec un verbe conjugué, la négation entoure le verbe (<i>je ne mange pas</i>). Mais devant un <b>infinitif</b>, les deux mots de la négation se placent <b>ensemble, avant</b> l'infinitif : <i><b>ne pas</b> manger</i>. La préposition <i>de</i> (<i>conseiller de</i>) reste devant : <i>de ne pas manger</i>.",
          wrong: [
            "A : <i>ne manger pas</i> : c'est l'ordre du verbe conjugué. <b>Piège</b> : devant un infinitif, <i>pas</i> ne se met jamais après le verbe.",
            "B : <i>ne de pas</i> : la préposition <i>de</i> ne peut pas couper la négation. On garde <i>de</i> + <i>ne pas</i> + infinitif.",
            "D : <i>pas ne</i> : l'ordre des deux mots est inversé. On dit toujours <i>ne pas</i>, jamais <i>pas ne</i>."
          ],
          tip: "Infinitif négatif = <i>ne pas</i> / <i>ne jamais</i> / <i>ne plus</i> + infinitif, collés : <i>Je te demande de <b>ne pas</b> fumer. Il a promis de <b>ne plus</b> mentir.</i>" },

        { id: 13, lvl: "B1", point: "Relatif neutre ce qui (sujet)",
          q: `Dis-moi <span class="gap"></span> te ferait plaisir pour ton anniversaire : un livre ou un sac ?`,
          o: ["ce que", "ce qui", "qu'est-ce qui", "que"], a: 1,
          quote: "« Dis-moi <b>ce qui</b> te ferait plaisir pour ton anniversaire : un livre ou un sac ? »",
          why: "C'est une question <b>indirecte</b> (après <i>dis-moi</i>) sur une chose. Dans la suite, le verbe <i>ferait</i> n'a <b>pas de sujet</b> (<i>te</i> est un complément). Le mot qui manque est donc <b>sujet</b> : on emploie <i><b>ce qui</b></i>.",
          wrong: [
            "A : <i>ce que</i> est complément : il est suivi d'un sujet (<i>dis-moi ce que <u>tu</u> veux</i>). <b>Piège</b> : ici, <i>te</i> n'est pas un sujet.",
            "C : <i>qu'est-ce qui</i> s'emploie dans une question <b>directe</b> (<i>Qu'est-ce qui te ferait plaisir ?</i>). Après <i>dis-moi</i>, il devient <i>ce qui</i>.",
            "D : <i>que</i> seul ne peut pas commencer une question indirecte, et il n'est pas sujet."
          ],
          tip: "Question directe → indirecte : <i>Qu'est-ce qui… ?</i> → <i><b>ce qui</b></i> (sujet) ; <i>Qu'est-ce que… ?</i> → <i><b>ce que</b></i> (complément). <i>Je ne sais pas ce qui se passe / ce que tu fais.</i>" },

        { id: 14, lvl: "B2", point: "Subjonctif après à condition que",
          q: `Je veux bien te prêter ma voiture ce week-end, à condition que tu <span class="gap"></span> le plein avant de me la rendre.`,
          o: ["fais", "feras", "ferais", "fasses"], a: 3,
          quote: "« Je veux bien te prêter ma voiture ce week-end, à condition que tu <b>fasses</b> le plein avant de me la rendre. »",
          why: "<i>À condition que</i> exprime une <b>condition</b> : cette conjonction est toujours suivie du <b>subjonctif</b>. Le subjonctif présent de <i>faire</i> avec <i>tu</i> est <i>que tu <b>fasses</b></i>.",
          wrong: [
            "A : <i>fais</i> est l'indicatif présent. Après <i>à condition que</i>, l'indicatif est impossible.",
            "B : <i>feras</i> est le futur. <b>Piège</b> : l'action est future, mais c'est la conjonction qui décide du mode, pas le moment.",
            "C : <i>ferais</i> est le conditionnel. Malgré le mot « condition », on n'utilise pas le conditionnel après <i>à condition que</i>."
          ],
          tip: "Conjonctions + subjonctif : <i>à condition que, pour que, afin que, bien que, avant que, sans que, à moins que, jusqu'à ce que</i>. Mais <i>si</i> (condition) + indicatif : <i>si tu fais le plein…</i>" },

        { id: 15, lvl: "B2", point: "Après que + indicatif (futur antérieur)",
          q: `Après que vous <span class="gap"></span> le contrat de location, l'agence vous remettra les clés de l'appartement.`,
          o: ["aurez signé", "ayez signé", "signiez", "signeriez"], a: 0,
          quote: "« Après que vous <b>aurez signé</b> le contrat de location, l'agence vous remettra les clés de l'appartement. »",
          why: "<i>Après que</i> présente un fait <b>réel</b>, qui se passe vraiment : il est suivi de l'<b>indicatif</b>. La signature aura lieu <b>avant</b> la remise des clés (<i>remettra</i>, futur) : on emploie donc le <b>futur antérieur</b> : <i>vous <b>aurez signé</b></i>.",
          wrong: [
            "B : <i>ayez signé</i> est le subjonctif passé. <b>Piège</b> : on entend souvent « après que + subjonctif », par confusion avec <i>avant que</i>, mais la règle demande l'indicatif.",
            "C : <i>signiez</i> est le subjonctif présent : mauvais mode, et il n'exprime pas l'antériorité.",
            "D : <i>signeriez</i> est le conditionnel : il n'y a pas d'hypothèse ici, la signature est prévue."
          ],
          tip: "<i><b>Avant que</b></i> + subjonctif (l'action n'a pas encore eu lieu) ; <i><b>après que</b></i> + indicatif (l'action a vraiment eu lieu). Principale au futur → futur antérieur : <i>Après qu'il <b>sera parti</b>, nous rangerons.</i>" },

        { id: 16, lvl: "B2", point: "Adjectif verbal vs participe présent (convaincant)",
          q: `Les arguments de Clara étaient si <span class="gap"></span> que toute l'équipe a accepté son projet.`,
          o: ["convainquants", "convaincant", "convaincants", "convainquant"], a: 2,
          quote: "« Les arguments de Clara étaient si <b>convaincants</b> que toute l'équipe a accepté son projet. »",
          why: "Après <i>étaient si…</i>, le mot décrit les arguments : c'est un <b>adjectif</b> (l'adjectif verbal). Il s'écrit <i>convain<b>c</b>ant</i> et il <b>s'accorde</b> avec le nom : <i>les arguments</i> est masculin pluriel → <i><b>convaincants</b></i>.",
          wrong: [
            "A : <i>convainquants</i> n'existe pas. <i>Convainquant</i> (avec <i>qu</i>) est le participe présent, une forme du verbe : il est <b>invariable</b>, il ne prend jamais de <i>s</i>.",
            "B : <i>convaincant</i> a la bonne orthographe, mais il n'est pas accordé. <b>Piège</b> : l'adjectif doit prendre le <i>s</i> du pluriel.",
            "D : <i>convainquant</i> est le participe présent (verbe), employé pour une action : <i>en <u>convainquant</u> l'équipe, elle a gagné</i>. Après <i>si</i>, il faut l'adjectif."
          ],
          tip: "Paires à connaître (verbe / adjectif) : <i>convainquant / convaincant, fatiguant / fatigant, provoquant / provocant, précédant / précédent, négligeant / négligent</i>. Si on peut mettre <i>très</i> devant, c'est l'adjectif : il s'accorde." },

        { id: 17, lvl: "B2", point: "Voix passive au passé composé (accord avec le sujet)",
          q: `<span class="inst">Quelle phrase est correcte ?</span>`,
          o: [
            "Le nouveau musée de la ville a inauguré par la maire samedi dernier.",
            "Le nouveau musée de la ville est été inauguré par la maire samedi dernier.",
            "Le nouveau musée de la ville a été inaugurée par la maire samedi dernier.",
            "Le nouveau musée de la ville a été inauguré par la maire samedi dernier."
          ], a: 3,
          quote: "« Le nouveau musée de la ville <b>a été inauguré</b> par la maire samedi dernier. »",
          why: "Le musée <b>subit</b> l'action ; la personne qui agit est introduite par <i>par</i> (<i>par la maire</i>) : c'est la <b>voix passive</b>. Au passé composé, la passive se forme avec <i>avoir été</i> + participe passé : <i><b>a été inauguré</b></i>. Le participe s'accorde avec le <b>sujet</b> <i>le musée</i> (masculin singulier).",
          wrong: [
            "A : <i>a inauguré</i> est la voix active : le musée aurait inauguré quelque chose. Avec <i>par la maire</i>, il faut la passive.",
            "B : <i>est été</i> n'existe pas : le verbe <i>être</i> se conjugue avec <i>avoir</i> au passé composé (<i>j'ai été</i>).",
            "C : <i>inaugurée</i> est accordé au féminin. <b>Piège</b> : on accorde avec le sujet <i>le musée</i>, pas avec <i>la maire</i>."
          ],
          tip: "Passive = <i>être</i> au temps voulu + participe passé accordé avec le sujet : <i>est construit</i> (présent), <i>a été construit</i> (passé composé), <i>sera construit</i> (futur). <i>La maison <b>a été vendue</b>. Les routes <b>ont été fermées</b>.</i>" },

        { id: 18, lvl: "B2", point: "Cause : faute de + nom sans article",
          q: `<span class="gap"></span> argent, Nina a dû renoncer à son voyage au Japon cet été.`,
          o: ["À cause d'", "Faute d'", "Grâce à", "Malgré"], a: 1,
          quote: "« <b>Faute d'</b>argent, Nina a dû renoncer à son voyage au Japon cet été. »",
          why: "Nina renonce parce qu'elle <b>n'a pas</b> assez d'argent : la cause est un <b>manque</b>. <i><b>Faute de</b></i> (= par manque de) exprime exactement cela. Il est suivi d'un nom <b>sans article</b> : <i>faute d'argent, faute de temps</i>.",
          wrong: [
            "A : <i>à cause de</i> introduit une cause négative, mais il demande un <b>article</b> (<i>à cause du prix</i>, <i>à cause du manque d'argent</i>). <b>Piège</b> : <i>à cause d'argent</i> est incorrect et dit le contraire (l'argent serait la cause).",
            "C : <i>grâce à</i> introduit une cause <b>positive</b> ; or renoncer à un voyage est négatif. Et il faudrait un article (<i>grâce à l'argent</i>).",
            "D : <i>malgré</i> exprime une <b>opposition</b> (concession), pas une cause. Et il faudrait aussi un article."
          ],
          tip: "Cause positive → <i>grâce à</i> + article ; cause négative → <i>à cause de</i> + article ; cause = un manque → <i><b>faute de</b></i> + nom sans article (<i>faute de place, faute de moyens, faute de temps</i>)." }
      ]
    }
  ]
};
