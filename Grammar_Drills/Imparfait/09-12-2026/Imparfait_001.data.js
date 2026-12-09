// Entraînement ciblé — Imparfait — Série 1
// Built with: node tools/build_exam.js Grammar_Drills/Imparfait/09-12-2026/Imparfait_001.data.js --test
module.exports = {
  test: "DRILL",
  topic: "Imparfait",
  epreuve: "Entraînement ciblé : l'imparfait",
  sujet: 1,
  durationMin: 20,
  storeKey: "drill-imparfait-sujet1",
  exercises: [
    {
      title: "Questions 1 à 20",
      kind: "Grammaire ciblée",
      theme: "Sous-compétences travaillées : formes de l'imparfait, imparfait ou passé composé, hypothèse et souhait, concordance et discours indirect, emplois stylistiques",
      points: 20,
      consigne: "Choisissez la bonne réponse. Les questions sont classées par ordre de difficulté croissante.",
      questions: [
        { id: 1, skill: "Formes de l'imparfait", point: "Verbes en -ger : il mangeait (e devant a)",
          q: `Quand il était petit, Lucas ne <span class="gap"></span> jamais de légumes à la cantine : il les laissait toujours dans son assiette.`,
          o: ["mangait", "mangeait", "mangeais", "mangeaient"], a: 1,
          quote: "« Quand il était petit, Lucas ne <b>mangeait</b> jamais de légumes à la cantine : il les laissait toujours dans son assiette. »",
          why: "L'imparfait se forme sur le radical de <i>nous</i> au présent : <i>nous <b>mange</b>ons</i> → <i>mange-</i> + terminaison. Le sujet est <i>Lucas</i> (= <i>il</i>) → terminaison <b>-ait</b> : <i>il <b>mangeait</b></i>. Le <i>e</i> après le <i>g</i> se garde devant <i>a</i> pour conserver le son [ʒ].",
          wrong: [
            "A : sans le <i>e</i>, <i>gai</i> se prononcerait [ge] comme dans <i>gare</i>. <b>Piège</b> d'orthographe des verbes en <i>-ger</i> : <i>mangeait, nageait, voyageait</i>.",
            "C : <i>-ais</i> est la terminaison de <i>je</i> et <i>tu</i>. <b>Piège</b> : <i>mangeais</i> et <i>mangeait</i> se prononcent pareil, mais le sujet <i>Lucas</i> (3<sup>e</sup> personne du singulier) demande <i>-ait</i>.",
            "D : <i>-aient</i> correspond à <i>ils / elles</i>. Le sujet est un seul garçon, <i>Lucas</i>."
          ],
          tip: "Verbes en <i>-ger</i> et <i>-cer</i> : devant <b>a</b> et <b>o</b>, on écrit <b>ge</b> et <b>ç</b> (<i>il mangeait, il commençait</i>) ; devant <b>i</b>, rien ne change (<i>nous mangions, nous commencions</i>)." },

        { id: 2, skill: "Imparfait ou passé composé", point: "Habitude dans le passé (quand j'étais enfant, chaque été)",
          q: `Quand j'étais enfant, chaque été, mes grands-parents <span class="gap"></span> une petite maison au bord de la mer, en Bretagne.`,
          o: ["ont loué", "louent", "louaient", "loueraient"], a: 2,
          quote: "« Quand j'étais enfant, chaque été, mes grands-parents <b>louaient</b> une petite maison au bord de la mer, en Bretagne. »",
          why: "On parle d'une <b>habitude</b> dans le passé, qui se répète sans limite précise. Les indices : <i><b>quand j'étais enfant</b></i> (une période passée) et <i><b>chaque été</b></i> (la répétition) → imparfait : <i>ils <b>louaient</b></i>.",
          wrong: [
            "A : le passé composé présente un fait unique ou un ensemble terminé et compté (<i>ils ont loué cette maison trois fois</i>). <b>Piège</b> : <i>chaque été</i> dans le cadre <i>quand j'étais enfant</i> décrit une habitude, pas un événement.",
            "B : le présent parlerait d'une habitude actuelle ; or <i>quand j'étais enfant</i> place l'action dans le passé.",
            "D : le conditionnel exprime une hypothèse ou un fait incertain ; ici, rien n'est imaginé : c'est un souvenir réel."
          ],
          tip: "Les marqueurs d'habitude passée appellent l'imparfait : <i>avant, autrefois, à l'époque, quand j'étais petit, chaque été, tous les jours, le dimanche, d'habitude, souvent</i>." },

        { id: 3, skill: "Imparfait ou passé composé", point: "Succession d'actions ponctuelles → passé composé",
          q: `Ce matin, Clara s'est levée à six heures, <span class="gap"></span> un grand café, puis elle est partie courir au parc.`,
          o: ["a bu", "buvait", "boit", "avait bu"], a: 0,
          quote: "« Ce matin, Clara s'est levée à six heures, <b>a bu</b> un grand café, puis elle est partie courir au parc. »",
          why: "La phrase raconte une <b>succession d'actions terminées</b>, dans l'ordre chronologique : 1) elle s'est levée, 2) elle a bu un café, 3) elle est partie. Chaque action fait avancer le récit → <b>passé composé</b>. Les indices : les autres verbes au passé composé et le connecteur <i><b>puis</b></i>.",
          wrong: [
            "B : l'imparfait décrit un décor ou une action en cours, pas une étape d'une suite d'événements. <b>Piège</b> : on n'emploie pas l'imparfait simplement parce qu'on raconte au passé.",
            "C : le présent ne s'accorde pas avec <i>ce matin</i> et les autres verbes au passé composé.",
            "D : le plus-que-parfait indique une action <b>antérieure</b> à une autre action passée ; ici, boire le café vient <b>après</b> le lever, dans l'ordre normal."
          ],
          tip: "Test « Et ensuite ? » : si l'action est une nouvelle étape de l'histoire (1, 2, 3…), passé composé ; si elle décrit le décor ou ce qui était en train de se passer, imparfait." },

        { id: 4, skill: "Imparfait ou passé composé", point: "Action en cours interrompue (je dormais quand… a sonné)",
          q: `Je dormais profondément quand le téléphone <span class="gap"></span> à trois heures du matin : c'était ma sœur.`,
          o: ["sonnait", "sonne", "avait sonné", "a sonné"], a: 3,
          quote: "« Je dormais profondément quand le téléphone <b>a sonné</b> à trois heures du matin : c'était ma sœur. »",
          why: "<i>Je dormais</i> (imparfait) est l'action <b>en cours</b>, l'arrière-plan. Après <i>quand</i> vient l'<b>événement soudain</b> qui l'interrompt, ponctuel et daté (<i>à trois heures du matin</i>) → passé composé : <i>le téléphone <b>a sonné</b></i>.",
          wrong: [
            "A : <b>piège</b> : avec deux imparfaits, les deux actions seraient du décor et rien ne se passerait. La sonnerie est un événement bref qui coupe le sommeil.",
            "B : le présent est incompatible avec le récit au passé (<i>je dormais, c'était</i>).",
            "C : le plus-que-parfait placerait la sonnerie <b>avant</b> le sommeil, ce qui n'a pas de sens : le téléphone sonne pendant que je dors."
          ],
          tip: "Schéma de l'interruption : [imparfait = ce qui était en train de se passer] + <i>quand</i> + [passé composé = ce qui arrive soudain]. <i>Je lisais quand on a frappé à la porte.</i>" },

        { id: 5, skill: "Hypothèse, souhait, suggestion", point: "Si on + imparfait ? (suggestion)",
          q: `<span class="dlg">— Il fait beau, je n'ai pas envie de rester enfermé tout l'après-midi.</span><span class="dlg">— Moi non plus ! Si on <span class="gap"></span> faire un tour au bord du lac ?</span>`,
          o: ["irait", "allait", "serait allé", "aille"], a: 1,
          quote: "« Moi non plus ! Si on <b>allait</b> faire un tour au bord du lac ? »",
          why: "<i>Si</i> + <i>on</i> + <b>imparfait</b> dans une question, sans proposition principale, sert à faire une <b>proposition</b>, une suggestion pour maintenant : <i>Si on <b>allait</b>… ?</i> = <i>Ça te dit d'aller… ?</i>",
          wrong: [
            "A : <b>piège</b> : le conditionnel n'est jamais possible après ce <i>si</i>. <i>Irait</i> est la forme qu'on attend dans l'autre partie d'une phrase hypothétique, pas après <i>si</i>.",
            "C : le conditionnel passé exprime un regret sur le passé et, lui non plus, ne se met jamais après <i>si</i>. Ici, on propose quelque chose pour l'après-midi.",
            "D : <i>si</i> n'est jamais suivi du subjonctif."
          ],
          tip: "Pour proposer quelque chose : <i>Si on + imparfait ?</i> → <i>Si on allait au cinéma ? Si on commandait une pizza ?</i> Après <i>si</i> : jamais de <i>-rais</i>." },

        { id: 6, skill: "Hypothèse, souhait, suggestion", point: "Si + imparfait → conditionnel présent (hypothèse sur le présent)",
          q: `Si j'<span class="gap"></span> plus de temps libre, je ferais du sport tous les jours, mais je travaille jusqu'à vingt heures.`,
          o: ["ai", "aurais", "avais", "aurai"], a: 2,
          quote: "« Si j'<b>avais</b> plus de temps libre, je ferais du sport tous les jours, mais je travaille jusqu'à vingt heures. »",
          why: "C'est une hypothèse <b>contraire à la réalité présente</b> (<i>mais je travaille jusqu'à vingt heures</i> → je n'ai pas le temps). Le système est : <i>si</i> + <b>imparfait</b>, principale au <b>conditionnel présent</b>. Ici, la principale est déjà au conditionnel (<i>je <b>ferais</b></i>) → <i>si j'<b>avais</b></i>.",
          wrong: [
            "A : <i>si</i> + présent va avec un futur ou un présent dans la principale (<i>si j'ai du temps, je <b>ferai</b> du sport</i>), pas avec <i>je ferais</i>.",
            "B : <b>piège</b> classique : on ne met jamais le conditionnel après <i>si</i> qui exprime une condition. <i>Si j'aurais</i> est une faute.",
            "D : le futur est impossible après <i>si</i> de condition. Attention aussi à la confusion <i>aurai</i> (futur) / <i>aurais</i> (conditionnel)."
          ],
          tip: "Les <i>si</i> n'aiment pas les <i>-rais</i> : <i>si</i> + imparfait → conditionnel présent (<i>Si j'avais le temps, je voyagerais</i>)." },

        { id: 7, skill: "Concordance et discours indirect", point: "Venir de à l'imparfait (passé récent dans le passé)",
          q: `Quand nous sommes arrivés sur le quai, le train <span class="gap"></span> partir : on voyait encore ses feux rouges au bout de la voie.`,
          o: ["venait de", "vient de", "allait", "est venu de"], a: 0,
          quote: "« Quand nous sommes arrivés sur le quai, le train <b>venait de</b> partir : on voyait encore ses feux rouges au bout de la voie. »",
          why: "Le train est parti <b>juste avant</b> notre arrivée : c'est le passé récent, mais dans un récit au passé. On met alors <i>venir de</i> à l'<b>imparfait</b> + infinitif : <i>il <b>venait de</b> partir</i>. L'indice : <i>on voyait encore ses feux <b>au bout de la voie</b></i> → il était déjà parti, mais pas loin.",
          wrong: [
            "B : <i>vient de</i> (présent) ne s'accorde pas avec le récit au passé (<i>nous sommes arrivés, on voyait</i>).",
            "C : <i>allait partir</i> = il était sur le point de partir, il était donc encore au quai. Or ses feux étaient déjà au bout de la voie.",
            "D : <b>piège</b> : <i>venir de</i> + infinitif (passé récent) ne s'emploie qu'au présent ou à l'imparfait, jamais au passé composé."
          ],
          tip: "Trois périphrases dans un récit au passé, toujours à l'imparfait : <i>il <b>venait de</b> partir</i> (juste avant), <i>il <b>était en train de</b> partir</i> (pendant), <i>il <b>allait</b> partir</i> (juste après)." },

        { id: 8, skill: "Imparfait ou passé composé", point: "Pendant + durée fermée → passé composé",
          q: `Après ses études, Inès <span class="gap"></span> à Marseille pendant trois ans, puis elle est partie travailler au Canada.`,
          o: ["habitait", "habite", "habitais", "a habité"], a: 3,
          quote: "« Après ses études, Inès <b>a habité</b> à Marseille pendant trois ans, puis elle est partie travailler au Canada. »",
          why: "<i><b>Pendant</b> trois ans</i> donne une durée <b>fermée</b>, avec un début et une fin : la période est vue comme un bloc terminé. De plus, <i><b>puis</b> elle est partie</i> montre une succession. → passé composé : <i>elle <b>a habité</b></i>.",
          wrong: [
            "A : <b>piège</b> classique : on croit qu'une durée demande l'imparfait. Mais une durée limitée et finie (<i>pendant trois ans</i>) demande le passé composé.",
            "B : le présent est incompatible avec <i>après ses études</i> et <i>puis elle est partie</i>.",
            "C : <i>-ais</i> est la terminaison de <i>je / tu</i> ; et l'imparfait reste faux ici à cause de <i>pendant trois ans</i>."
          ],
          tip: "<i><b>Pendant</b> trois ans</i> (bloc fermé) → passé composé : <i>j'ai vécu à Rome pendant trois ans</i>. <i><b>Depuis</b> trois ans</i> (encore en cours à un moment passé) → imparfait : <i>j'y vivais depuis trois ans quand…</i>" },

        { id: 9, skill: "Concordance et discours indirect", point: "Discours indirect au passé : présent → imparfait",
          q: `<span class="dlg">— Paul n'est pas venu au bureau ce matin ?</span><span class="dlg">— Non, il m'a appelé hier soir : il m'a dit qu'il <span class="gap"></span> de la fièvre et qu'il resterait chez lui.</span>`,
          o: ["aura", "avait", "aurait", "ait"], a: 1,
          quote: "« Non, il m'a appelé hier soir : il m'a dit qu'il <b>avait</b> de la fièvre et qu'il resterait chez lui. »",
          why: "Paul a dit : « <i>J'<b>ai</b> de la fièvre, je <b>resterai</b> chez moi.</i> » Au discours indirect, quand le verbe introducteur est au passé (<i>il m'a <b>dit</b> que</i>), le <b>présent</b> devient <b>imparfait</b> (<i>il <b>avait</b></i>) et le futur devient conditionnel (<i>il <b>resterait</b></i>, déjà dans la phrase).",
          wrong: [
            "A : le futur ne correspond à rien ici : la fièvre est présente au moment où Paul parle. Et au discours indirect passé, un futur devient conditionnel.",
            "C : <b>piège</b> : le conditionnel sert à rapporter un <b>futur</b> (<i>je resterai</i> → <i>il resterait</i>), pas un présent. <i>J'ai de la fièvre</i> → <i>il avait de la fièvre</i>.",
            "D : <i>dire que</i> est suivi de l'indicatif, jamais du subjonctif."
          ],
          tip: "Concordance après un verbe de parole au passé : présent → <b>imparfait</b> ; passé composé → plus-que-parfait ; futur → conditionnel présent. <i>« Je suis prêt »</i> → <i>il a dit qu'il était prêt</i>." },

        { id: 10, skill: "Concordance et discours indirect", point: "Depuis + imparfait (action encore en cours à un moment passé)",
          q: `<span class="inst">Quelle phrase est correcte ?</span>`,
          o: [
            "Quand Sarah a enfin obtenu un CDI, elle travaillait dans cette agence depuis cinq ans.",
            "Quand Sarah a enfin obtenu un CDI, elle a travaillé dans cette agence depuis cinq ans.",
            "Quand Sarah a enfin obtenu un CDI, elle travaille dans cette agence depuis cinq ans.",
            "Quand Sarah a enfin obtenu un CDI, elle avait travaillé dans cette agence depuis cinq ans."
          ], a: 0,
          quote: "« Quand Sarah a enfin obtenu un CDI, elle <b>travaillait</b> dans cette agence depuis cinq ans. »",
          why: "<i><b>Depuis</b></i> indique une action qui a commencé avant et qui <b>dure encore</b> au moment de référence. Ici, ce moment est passé (<i>quand Sarah a obtenu un CDI</i>) : elle travaillait toujours dans l'agence → <b>imparfait</b> : <i>elle <b>travaillait</b> là depuis cinq ans</i>.",
          wrong: [
            "B : <b>piège</b> : le passé composé présente l'action comme terminée, ce qui contredit <i>depuis</i> (action qui continue). Avec une durée terminée, il faudrait <i>pendant</i>.",
            "C : le présent dirait qu'elle y travaille depuis cinq ans <b>aujourd'hui</b> ; il ne s'accorde pas avec le moment passé <i>quand Sarah a obtenu un CDI</i>.",
            "D : le plus-que-parfait présente l'action comme achevée avant ce moment, ce qui est incompatible avec <i>depuis</i> à la forme affirmative."
          ],
          tip: "<i>Depuis</i> + action qui continue : au présent si elle continue aujourd'hui (<i>je travaille ici depuis 2020</i>), à l'imparfait si elle continuait à un moment passé (<i>je travaillais ici depuis 2020 quand…</i>). Seule exception courante : à la forme négative (<i>je ne l'avais pas vu depuis des années</i>)." },

        { id: 11, skill: "Formes de l'imparfait", point: "Double i à la 1re personne du pluriel : nous étudiions",
          q: `<span class="inst">Quelle phrase est correcte ?</span>`,
          o: [
            "L'an dernier, nous étudions tous les soirs ensemble à la bibliothèque.",
            "L'an dernier, nous étudiyons tous les soirs ensemble à la bibliothèque.",
            "L'an dernier, nous étudiions tous les soirs ensemble à la bibliothèque.",
            "L'an dernier, nous étudiaient tous les soirs ensemble à la bibliothèque."
          ], a: 2,
          quote: "« L'an dernier, nous <b>étudiions</b> tous les soirs ensemble à la bibliothèque. »",
          why: "<i>L'an dernier</i> + <i>tous les soirs</i> = une habitude passée → imparfait. Formation : radical de <i>nous <b>étudi</b>ons</i> → <i>étudi-</i> + <b>-ions</b> → <i>nous <b>étudiions</b></i>, avec deux <i>i</i> : celui du radical et celui de la terminaison.",
          wrong: [
            "A : <b>piège</b> : <i>nous étudions</i> est le <b>présent</b>. À l'oral, on entend à peine la différence, mais à l'écrit l'imparfait garde les deux <i>i</i>.",
            "B : il n'y a pas de <i>y</i> dans <i>étudier</i> ; le <i>y</i> n'apparaît que dans les verbes comme <i>croire, voir, envoyer</i> (<i>nous croyions</i>).",
            "D : <i>-aient</i> est la terminaison de <i>ils / elles</i>, pas de <i>nous</i>."
          ],
          tip: "Verbes dont le radical finit par <i>i</i> ou <i>y</i> : à <i>nous</i> et <i>vous</i> de l'imparfait, on garde ce <i>i</i>/<i>y</i> <b>et</b> on ajoute <i>-ions / -iez</i> : <i>nous étudiions, vous oubliiez, nous croyions, vous voyiez</i>." },

        { id: 12, skill: "Hypothèse, souhait, suggestion", point: "Comme si + imparfait (comparaison imaginaire au présent)",
          q: `Marc nous donne des ordres comme s'il <span class="gap"></span> le directeur, alors qu'il n'est que stagiaire.`,
          o: ["est", "serait", "soit", "était"], a: 3,
          quote: "« Marc nous donne des ordres comme s'il <b>était</b> le directeur, alors qu'il n'est que stagiaire. »",
          why: "<i><b>Comme si</b></i> introduit une comparaison avec une situation <b>imaginaire</b> (Marc n'est pas directeur). Comme pour <i>si</i> de condition, on emploie l'<b>imparfait</b> pour une situation simultanée : <i>comme s'il <b>était</b></i>.",
          wrong: [
            "A : après <i>comme si</i>, le présent est impossible : on emploie toujours un temps du passé (imparfait ou plus-que-parfait).",
            "B : <b>piège</b> : l'idée d'irréel fait penser au conditionnel, mais <i>comme si</i> suit la règle de <i>si</i> : jamais de conditionnel juste après.",
            "C : <i>comme si</i> n'est jamais suivi du subjonctif."
          ],
          tip: "<i>Comme si</i> + <b>imparfait</b> (même moment) ou + <b>plus-que-parfait</b> (avant) : <i>il me regarde comme s'il ne me connaissait pas</i> / <i>comme s'il ne m'avait jamais vu</i>." },

        { id: 13, skill: "Hypothèse, souhait, suggestion", point: "Si seulement + imparfait (souhait sur le présent)",
          q: `Si seulement il <span class="gap"></span> moins froid ! Nous pourrions enfin sortir nous promener au bord du canal.`,
          o: ["faisait", "ferait", "fasse", "a fait"], a: 0,
          quote: "« Si seulement il <b>faisait</b> moins froid ! Nous pourrions enfin sortir nous promener au bord du canal. »",
          why: "<i><b>Si seulement</b></i> exprime un <b>souhait</b> sur une situation qui n'est pas vraie maintenant (il fait froid en ce moment). Pour le présent, on emploie l'<b>imparfait</b> : <i>si seulement il <b>faisait</b> moins froid</i>. La suite au conditionnel (<i>nous pourrions</i>) confirme qu'on parle de maintenant.",
          wrong: [
            "B : <b>piège</b> : même dans un souhait, <i>si</i> n'est jamais suivi du conditionnel.",
            "C : <i>si seulement</i> n'est jamais suivi du subjonctif (c'est <i>pourvu que</i> qui le demande).",
            "D : pour un regret sur le passé, il faudrait le plus-que-parfait (<i>si seulement il avait fait…</i>), jamais le passé composé ; et ici le souhait concerne le présent."
          ],
          tip: "<i>Si seulement</i> + imparfait = je voudrais que ce soit vrai <b>maintenant</b> ; + plus-que-parfait = regret sur le <b>passé</b> (<i>si seulement j'avais su !</i>)." },

        { id: 14, skill: "Emplois stylistiques", point: "Imparfait de politesse (je voulais vous demander)",
          q: `<span class="dlg">— Bonjour monsieur, que puis-je faire pour vous ?</span><span class="dlg">— Bonjour madame, je <span class="gap"></span> vous demander si la salle de réunion est libre cet après-midi.</span>`,
          o: ["voudrai", "ai voulu", "voulais", "veuille"], a: 2,
          quote: "« Bonjour madame, je <b>voulais</b> vous demander si la salle de réunion est libre cet après-midi. »",
          why: "La demande est faite <b>maintenant</b>, mais l'imparfait la place à distance et la rend plus douce, moins directe : c'est l'<b>imparfait de politesse</b> (ou d'atténuation). <i>Je <b>voulais</b> vous demander</i> = <i>je voudrais vous demander</i>.",
          wrong: [
            "A : <b>piège</b> : <i>voudrai</i> (sans <i>s</i>) est le <b>futur</b> (= je voudrai plus tard). La forme polie du conditionnel serait <i>voudrais</i>, avec un <i>s</i>.",
            "B : <i>j'ai voulu vous demander</i> raconte une tentative passée et terminée (souvent ratée) ; ce n'est pas une demande faite maintenant.",
            "D : rien ne demande le subjonctif après <i>je</i> ; <i>je veuille</i> est impossible ici."
          ],
          tip: "Pour adoucir une demande : <i>je <b>voulais</b> / je <b>venais</b> / je <b>souhaitais</b> vous demander…</i> (imparfait) ou <i>je voudrais, j'aimerais</i> (conditionnel). Attention : <i>voudrai</i> = futur, <i>voudrais</i> = conditionnel." },

        { id: 15, skill: "Imparfait ou passé composé", point: "Changement de sens : quand il est arrivé, je partais (≠ je suis parti)",
          q: `« Quand Julien est arrivé, je <b>partais</b>. »<span class="inst" style="margin-top:8px">Quelle phrase a le même sens ?</span>`,
          o: [
            "Julien est arrivé, et ensuite je suis parti.",
            "J'étais sur le point de partir, ou déjà en train de partir, au moment où Julien est arrivé.",
            "J'étais parti depuis longtemps quand Julien est arrivé.",
            "Je partais chaque fois que Julien arrivait."
          ], a: 1,
          quote: "« Quand Julien est arrivé, je <b>partais</b>. » = « J'étais sur le point de partir, ou déjà en train de partir, au moment où Julien est arrivé. »",
          why: "L'imparfait présente l'action <b>en cours</b> (ou sur le point de se faire) au moment où l'autre événement arrive. <i>Je <b>partais</b></i> = j'avais mon manteau, j'étais à la porte : l'arrivée de Julien tombe en plein milieu de mon départ.",
          wrong: [
            "A : c'est le sens de <i>quand Julien est arrivé, je <b>suis parti</b></i> (passé composé) : deux actions successives, je pars <b>après</b> son arrivée. <b>Piège</b> : changer le temps change l'ordre des faits.",
            "C : <i>j'étais parti</i> (plus-que-parfait) : mon départ était déjà terminé avant son arrivée, nous ne nous sommes pas vus. L'imparfait ne dit pas cela.",
            "D : l'habitude demanderait deux imparfaits (<i>quand il arrivait, je partais</i>) ; ici, <i>est arrivé</i> est un événement unique."
          ],
          tip: "Avec <i>quand</i> + passé composé : <i>je partais</i> = au milieu de l'action ; <i>je suis parti</i> = après l'événement ; <i>j'étais parti</i> = avant l'événement." },

        { id: 16, skill: "Imparfait ou passé composé", point: "Il y a (= ago) + passé composé, et non imparfait",
          q: `Nous nous connaissons depuis peu : nous nous <span class="gap"></span> il y a seulement trois mois, au mariage de Léa.`,
          o: ["rencontrions", "rencontrons", "étions rencontrés", "sommes rencontrés"], a: 3,
          quote: "« Nous nous connaissons depuis peu : nous nous <b>sommes rencontrés</b> il y a seulement trois mois, au mariage de Léa. »",
          why: "<i><b>Il y a</b> trois mois</i> (sans <i>que</i>) situe un <b>moment précis</b> du passé par rapport à aujourd'hui : un événement ponctuel et terminé (une rencontre, un mariage) → <b>passé composé</b>. Verbe pronominal → auxiliaire <i>être</i> : <i>nous nous <b>sommes rencontrés</b></i>.",
          wrong: [
            "A : <b>piège</b> : on confond avec <i>il y avait… que</i> + imparfait, qui exprime une durée en cours. Une rencontre est un fait ponctuel, pas une situation qui dure.",
            "B : le présent est incompatible avec <i>il y a trois mois</i>, qui renvoie au passé.",
            "C : le plus-que-parfait marque l'antériorité par rapport à un autre moment passé ; ici, on se situe par rapport au présent (<i>nous nous connaissons</i>)."
          ],
          tip: "<i>Il y a trois mois</i> (= ago) + passé composé : <i>je l'ai rencontré il y a trois mois</i>. <i>Il y a trois mois <b>que</b></i> + présent (= depuis) : <i>il y a trois mois que je le connais</i>. <i>Il y avait trois mois que</i> + imparfait : <i>il y avait trois mois que je le connaissais quand…</i>" },

        { id: 17, skill: "Emplois stylistiques", point: "Imparfait narratif (événement unique et daté)",
          q: `« Marcel Dauvin quitta l'école à douze ans. Le 3 mai 1921, il <b>ouvrait</b> sa première boulangerie à Lyon. »<span class="inst" style="margin-top:8px">Quelle est la valeur de l'imparfait en gras ?</span>`,
          o: [
            "Une action en cours, interrompue par un autre événement.",
            "Un événement unique et daté, raconté comme une scène qu'on regarde se dérouler.",
            "Une habitude répétée dans le passé.",
            "Une action imaginaire qui ne s'est pas réalisée."
          ], a: 1,
          quote: "« Le 3 mai 1921, il <b>ouvrait</b> sa première boulangerie à Lyon. » → imparfait narratif : un événement unique et daté.",
          why: "Normalement, un événement ponctuel se raconte au passé simple ou au passé composé. Mais dans les récits historiques, les biographies ou la presse, l'<b>imparfait narratif</b> présente un fait unique et daté (<i><b>le 3 mai 1921</b></i>) comme une scène qu'on regarde : il met l'événement en relief et le « ralentit ».",
          wrong: [
            "A : aucun autre événement ne vient interrompre l'ouverture : la phrase ne contient qu'une seule action datée.",
            "C : <b>piège</b> : on associe l'imparfait à l'habitude, mais une date précise (<i>le 3 mai 1921</i>) et <i>sa <b>première</b> boulangerie</i> montrent un fait qui n'a eu lieu qu'une fois.",
            "D : la boulangerie a bien été ouverte ; rien n'indique un fait imaginaire ou évité."
          ],
          tip: "Imparfait + date précise ou marqueur de succession (<i>le 3 mai, deux ans plus tard, le lendemain</i>) + action ponctuelle = imparfait narratif. On peut le remplacer par un passé simple sans changer les faits : <i>il ouvrit</i>." },

        { id: 18, skill: "Emplois stylistiques", point: "Imparfait d'imminence contrariée (une seconde de plus, et…)",
          q: `Le conducteur a freiné juste à temps : une seconde de plus, et la voiture <span class="gap"></span> dans le ravin.`,
          o: ["tombait", "est tombée", "tomberait", "tomba"], a: 0,
          quote: "« Le conducteur a freiné juste à temps : une seconde de plus, et la voiture <b>tombait</b> dans le ravin. »",
          why: "La structure <i><b>une seconde de plus, et</b></i> + imparfait exprime ce qui a <b>failli arriver</b> mais ne s'est pas produit : c'est l'imparfait d'imminence contrariée. Il a la valeur d'un conditionnel passé (<i>la voiture serait tombée</i>). L'indice : <i>il a freiné <b>juste à temps</b></i> → la voiture n'est pas tombée.",
          wrong: [
            "B : <b>piège</b> : le passé composé affirme que la voiture est réellement tombée, ce qui contredit <i>il a freiné juste à temps</i>.",
            "C : le conditionnel présent exprime une hypothèse sur le présent ou l'avenir ; pour un fait passé évité, il faudrait le conditionnel passé (<i>serait tombée</i>).",
            "D : le passé simple, comme le passé composé, raconte un fait réel et accompli : la voiture serait tombée pour de bon."
          ],
          tip: "<i>Un pas / une seconde de plus, et</i> + imparfait, ou <i>sans</i> + nom, + imparfait (<i>sans les pompiers, la maison brûlait</i>) = ce qui a failli arriver. Remplacez par le conditionnel passé pour vérifier : <i>la voiture serait tombée</i>." },

        { id: 19, skill: "Hypothèse, souhait, suggestion", point: "Si exclamatif + imparfait (Si tu voyais ça !)",
          q: `<span class="dlg">— Alors, ta colocataire a enfin rangé la cuisine ?</span><span class="dlg">— Rangé ? Si tu <span class="gap"></span> l'état de l'évier ! Il y a de la vaisselle sale partout.</span>`,
          o: ["verrais", "verras", "voies", "voyais"], a: 3,
          quote: "« Rangé ? Si tu <b>voyais</b> l'état de l'évier ! Il y a de la vaisselle sale partout. »",
          why: "<i>Si</i> + <b>imparfait</b> dans une phrase <b>exclamative</b>, sans principale, exprime l'intensité : <i>Si tu voyais ça !</i> = <i>Tu ne peux pas imaginer à quel point…</i> La situation est actuelle (<i>il y a de la vaisselle partout</i>) → imparfait.",
          wrong: [
            "A : <b>piège</b> : même dans une exclamation, <i>si</i> n'est jamais suivi du conditionnel.",
            "B : le futur est impossible après <i>si</i>.",
            "C : <i>si</i> n'est jamais suivi du subjonctif."
          ],
          tip: "Exclamations avec <i>si</i> : <i>Si tu savais ! Si tu voyais ça !</i> (situation présente, imparfait) ; <i>Si tu avais vu ça !</i> (scène passée, plus-que-parfait). Jamais de <i>-rais</i> après <i>si</i>." },

        { id: 20, skill: "Formes de l'imparfait", point: "Formes difficiles en contexte : nous croyions, vous riiez",
          q: `<span class="inst">Quelle phrase est correcte ?</span>`,
          o: [
            "À l'époque, nous croyons vraiment à ce projet, et vous, vous en riez.",
            "À l'époque, nous croyiions vraiment à ce projet, et vous, vous en riiez.",
            "À l'époque, nous croyions vraiment à ce projet, et vous, vous en riiez.",
            "À l'époque, nous croyions vraiment à ce projet, et vous, vous en riez."
          ], a: 2,
          quote: "« À l'époque, nous <b>croyions</b> vraiment à ce projet, et vous, vous en <b>riiez</b>. »",
          why: "<i>À l'époque</i> → description d'une situation passée : imparfait pour les deux verbes. <i>Croire</i> : <i>nous <b>croy</b>ons</i> → <i>croy-</i> + <i>-ions</i> = <i>nous <b>croyions</b></i> (<i>y</i> + <i>i</i>). <i>Rire</i> : <i>nous <b>ri</b>ons</i> → <i>ri-</i> + <i>-iez</i> = <i>vous <b>riiez</b></i> (deux <i>i</i>).",
          wrong: [
            "A : <i>nous croyons</i> et <i>vous riez</i> sont des formes du <b>présent</b> ; elles ne conviennent pas avec <i>à l'époque</i>.",
            "B : <i>croyiions</i> a un <i>i</i> de trop : le radical <i>croy-</i> se termine par <i>y</i>, et on ajoute seulement <i>-ions</i>.",
            "D : <b>piège</b> : <i>croyions</i> est juste, mais <i>vous riez</i> est le présent. À l'imparfait, le <i>i</i> du radical (<i>ri-</i>) s'ajoute au <i>i</i> de la terminaison (<i>-iez</i>) : <i>vous riiez</i>."
          ],
          tip: "Méthode : prenez <i>nous</i> au présent, enlevez <i>-ons</i>, ajoutez <i>-ions / -iez</i> sans rien supprimer : <i>nous ri|ons → vous ri|iez</i>, <i>nous croy|ons → nous croy|ions</i>, <i>nous étudi|ons → nous étudi|ions</i>." }
      ]
    }
  ]
};
