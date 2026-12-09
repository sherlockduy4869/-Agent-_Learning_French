// TCF tout public — Maîtrise des structures de la langue — niveau B1 — Sujet 1
// Built with: node tools/build_exam.js TCF_Grammar/B1/26-11-2026/TCF_B1_001.data.js
module.exports = {
  test: "TCF",
  level: "B1",
  epreuve: "Maîtrise des structures de la langue",
  sujet: 1,
  durationMin: 15,
  storeKey: "tcf-b1-msl-sujet1",
  exercises: [
    {
      title: "Questions 1 à 18",
      kind: "Grammaire, formulation et vocabulaire",
      theme: "Prépositions de lieu, pronoms (lui, y, possessifs, double pronom), passé composé et imparfait, depuis, relatif dont, subjonctif, espérer que, systèmes hypothétiques, accord du participe, discours indirect, cause, concession, collocations et synonymes",
      points: 18,
      consigne: "Choisissez la bonne réponse. Les questions sont classées par ordre de difficulté croissante.",
      questions: [
        { id: 1, lvl: "A2", point: "Préposition + nom de pays pluriel (aux)",
          q: `Mes cousins habitent <span class="gap"></span> États-Unis depuis dix ans, près de Boston.`,
          o: ["en", "aux", "au", "à"], a: 1,
          quote: "« Mes cousins habitent <b>aux</b> États-Unis depuis dix ans, près de Boston. »",
          why: "Devant un nom de pays au pluriel, on emploie <i>aux</i> (= à + les) : <i>les États-Unis</i> → <i>habiter <b>aux</b> États-Unis</i>, comme <i>aux Pays-Bas</i>.",
          wrong: [
            "A : <i>en</i> s'emploie devant un pays féminin singulier (<i>en France</i>, <i>en Italie</i>). Ici, le pays est au pluriel.",
            "C : <i>au</i> s'emploie devant un pays masculin singulier (<i>au Canada</i>). <b>Piège</b> : <i>États-Unis</i> est pluriel (le <i>s</i> le montre), donc <i>au</i> ne va pas.",
            "D : <i>à</i> s'emploie devant un nom de ville (<i>à Boston</i>), pas devant un nom de pays."
          ],
          tip: "Ville → <i>à</i> · pays féminin → <i>en</i> · pays masculin → <i>au</i> · pays pluriel → <i>aux</i>. Regardez l'article du pays : <i>la</i> France → en, <i>le</i> Japon → au, <i>les</i> États-Unis → aux." },

        { id: 2, lvl: "A2", point: "Pronom COI lui (téléphoner à quelqu'un)",
          q: `<span class="dlg">— Tu as des nouvelles de ta grand-mère ?</span><span class="dlg">— Oui, je <span class="gap"></span> ai téléphoné ce matin, elle va très bien.</span>`,
          o: ["l'", "y", "leur", "lui"], a: 3,
          quote: "« Oui, je <b>lui</b> ai téléphoné ce matin, elle va très bien. »",
          why: "On dit <i>téléphoner <b>à</b> quelqu'un</i> : c'est un complément indirect (COI). Pour une seule personne (<i>ma grand-mère</i>), le pronom est <i><b>lui</b></i>, au masculin comme au féminin.",
          wrong: [
            "A : <i>l'</i> (le / la) est un pronom COD. Or on ne dit pas <i>téléphoner quelqu'un</i>. <b>Piège</b> : on dit <i>appeler quelqu'un</i> (« je l'ai appelée »), mais <i>téléphoner <b>à</b> quelqu'un</i>.",
            "B : <i>y</i> remplace <i>à</i> + une chose ou un lieu, pas une personne.",
            "C : <i>leur</i> est bien un pronom COI, mais pour plusieurs personnes. Ici, il y a une seule grand-mère."
          ],
          tip: "Verbe + <i>à</i> + personne (<i>parler, téléphoner, écrire, répondre à</i>) → <i>lui</i> / <i>leur</i>. Verbe + personne directe (<i>appeler, voir, aider</i>) → <i>le, la, les</i>. Attention : <i>lui</i> sert aussi pour une femme." },

        { id: 3, lvl: "A2", point: "Passé composé (action ponctuelle) vs imparfait (décor)",
          q: `Hier soir, nous regardions tranquillement un film quand le téléphone <span class="gap"></span>.`,
          o: ["a sonné", "sonnait", "sonne", "sonnera"], a: 0,
          quote: "« Hier soir, nous regardions tranquillement un film quand le téléphone <b>a sonné</b>. »",
          why: "<i>Nous regardions</i> (imparfait) décrit la situation, l'action en cours. Une action courte et précise vient l'interrompre : on la met au <b>passé composé</b>. Le mot <i>quand</i> et le repère <i>hier soir</i> le montrent : <i>le téléphone <b>a sonné</b></i>.",
          wrong: [
            "B : <i>sonnait</i> est à l'imparfait, temps de la description ou de l'habitude. <b>Piège</b> : ici, la sonnerie est un événement unique qui coupe l'action ; ce n'est pas un décor.",
            "C : <i>sonne</i> est au présent. La phrase raconte un moment passé (<i>hier soir</i>, <i>regardions</i>).",
            "D : <i>sonnera</i> est au futur : impossible avec <i>hier soir</i>."
          ],
          tip: "Imparfait = le décor, ce qui était en cours (<i>je dormais, il pleuvait</i>). Passé composé = l'événement qui arrive (<i>quand le réveil a sonné</i>). Formule : <i>j'étais en train de… quand + passé composé</i>." },

        { id: 4, lvl: "A2", point: "Depuis + durée (action qui continue)",
          q: `Mon frère apprend le japonais <span class="gap"></span> deux ans et il le parle déjà assez bien.`,
          o: ["pendant", "il y a", "depuis", "dans"], a: 2,
          quote: "« Mon frère apprend le japonais <b>depuis</b> deux ans et il le parle déjà assez bien. »",
          why: "L'action a commencé dans le passé et continue aujourd'hui : le verbe est au présent (<i>apprend</i>). Pour donner la durée d'une action qui continue, on utilise <i><b>depuis</b></i>.",
          wrong: [
            "A : <i>pendant</i> donne la durée d'une action terminée ou limitée (<i>il a appris le japonais pendant deux ans</i>). Ici, il apprend encore.",
            "B : <i>il y a</i> indique le moment où une action terminée a eu lieu (<i>il a commencé il y a deux ans</i>). <b>Piège</b> : <i>il y a</i> va avec le passé composé, pas avec le présent.",
            "D : <i>dans</i> + durée indique le futur (<i>dans deux ans</i> = deux ans après aujourd'hui). Cela ne va pas avec <i>il le parle déjà</i>."
          ],
          tip: "Présent + <i>depuis</i> (ça continue) · passé composé + <i>pendant</i> (durée finie) · passé composé + <i>il y a</i> (moment passé) · futur + <i>dans</i> (moment à venir)." },

        { id: 5, lvl: "B1", point: "Pronom y (penser à quelque chose)",
          q: `<span class="dlg">— Vous pensez encore à vos vacances au Pérou ?</span><span class="dlg">— Oui, nous <span class="gap"></span> pensons souvent, c'était un voyage magnifique.</span>`,
          o: ["y", "en", "le", "lui"], a: 0,
          quote: "« Oui, nous <b>y</b> pensons souvent, c'était un voyage magnifique. »",
          why: "On dit <i>penser <b>à</b> quelque chose</i>. Le pronom <i><b>y</b></i> remplace <i>à</i> + une chose : <i>penser à nos vacances</i> → <i>nous <b>y</b> pensons</i>.",
          wrong: [
            "B : <i>en</i> remplace un complément introduit par <i>de</i> (<i>parler de nos vacances</i> → <i>nous en parlons</i>). <b>Piège</b> : <i>penser à</i> → <i>y</i>, mais <i>parler de</i> → <i>en</i>.",
            "C : <i>le</i> est un pronom COD ; or <i>penser</i> se construit ici avec <i>à</i>, pas avec un COD.",
            "D : <i>lui</i> remplace une personne. Et avec <i>penser à</i> + personne, on dit <i>je pense à lui</i>, pas <i>je lui pense</i>."
          ],
          tip: "Cherchez la préposition du verbe : <i>à</i> + chose → <i>y</i> (<i>penser à, s'intéresser à, participer à</i>) ; <i>de</i> + chose → <i>en</i> (<i>parler de, avoir besoin de, se souvenir de</i>)." },

        { id: 6, lvl: "B1", point: "Pronom relatif dont (avoir besoin de)",
          q: `J'ai enfin trouvé le dictionnaire <span class="gap"></span> j'avais besoin pour mes cours d'espagnol.`,
          o: ["que", "où", "qui", "dont"], a: 3,
          quote: "« J'ai enfin trouvé le dictionnaire <b>dont</b> j'avais besoin pour mes cours d'espagnol. »",
          why: "On dit <i>avoir besoin <b>de</b> quelque chose</i>. Le relatif <i><b>dont</b></i> remplace un complément introduit par <i>de</i> : <i>j'avais besoin de ce dictionnaire</i> → <i>le dictionnaire <b>dont</b> j'avais besoin</i>.",
          wrong: [
            "A : <i>que</i> remplace un COD (<i>le dictionnaire que j'ai acheté</i>). <b>Piège</b> classique : <i>avoir besoin</i> se construit avec <i>de</i>, donc pas <i>que</i>.",
            "B : <i>où</i> remplace un lieu ou un moment (<i>la librairie où j'ai trouvé le dictionnaire</i>). Un dictionnaire n'est pas un lieu.",
            "C : <i>qui</i> remplace le sujet du verbe. Ici, le sujet de <i>avais</i> est déjà <i>je</i>."
          ],
          tip: "Pour choisir le relatif, refaites la phrase simple : <i>j'avais besoin <b>de</b> ce livre</i> → <i>de</i> → <i>dont</i>. Même chose avec <i>parler de, rêver de, se souvenir de, être fier de</i>." },

        { id: 7, lvl: "B1", point: "Subjonctif après vouloir que",
          q: `Mes parents veulent que je <span class="gap"></span> mes études avant de chercher un travail à l'étranger.`,
          o: ["finis", "finisse", "finirai", "finirais"], a: 1,
          quote: "« Mes parents veulent que je <b>finisse</b> mes études avant de chercher un travail à l'étranger. »",
          why: "<i>Vouloir que</i> exprime une volonté : il est toujours suivi du <b>subjonctif</b>. <i>Finir</i> → <i>que je <b>finisse</b></i>.",
          wrong: [
            "A : <i>finis</i> est au présent de l'indicatif. Après <i>vouloir que</i>, l'indicatif est impossible.",
            "C : <i>finirai</i> est au futur. <b>Piège</b> : l'action est dans l'avenir, mais <i>vouloir que</i> impose quand même le subjonctif.",
            "D : <i>finirais</i> est au conditionnel, qui ne s'emploie pas après <i>vouloir que</i>."
          ],
          tip: "Volonté, obligation, sentiment + <i>que</i> → subjonctif : <i>je veux que, il faut que, j'aimerais que, je suis content que</i>. Pour le former : radical de <i>ils</i> au présent (<i>ils finiss-ent</i>) + <i>-e, -es, -e</i>." },

        { id: 8, lvl: "B1", point: "Espérer que + indicatif",
          q: `Nous espérons que le train <span class="gap"></span> à l'heure demain, car notre réunion commence à neuf heures.`,
          o: ["soit", "serait", "sera", "être"], a: 2,
          quote: "« Nous espérons que le train <b>sera</b> à l'heure demain, car notre réunion commence à neuf heures. »",
          why: "<i>Espérer que</i> est suivi de l'<b>indicatif</b>, pas du subjonctif. L'action se passe <i>demain</i>, donc on met le futur : <i>le train <b>sera</b></i>.",
          wrong: [
            "A : <i>soit</i> est au subjonctif. <b>Piège</b> classique : <i>souhaiter que</i> + subjonctif, mais <i>espérer que</i> + indicatif.",
            "B : <i>serait</i> est au conditionnel. On l'emploie après <i>espérer</i> au passé (<i>nous espérions qu'il serait à l'heure</i>), pas après <i>nous espérons</i> au présent.",
            "D : <i>être</i> est un infinitif : après <i>que</i> + sujet (<i>le train</i>), il faut un verbe conjugué."
          ],
          tip: "<i>Espérer que</i> → indicatif (souvent le futur) ; <i>souhaiter que, vouloir que</i> → subjonctif. Moyen mnémotechnique : l'espoir regarde un futur « réel » → indicatif." },

        { id: 9, lvl: "B1", point: "Si + imparfait → conditionnel présent",
          q: `Si Thomas <span class="gap"></span> plus de temps libre, il prendrait des cours de guitare le soir.`,
          o: ["avait", "aurait", "a", "aura"], a: 0,
          quote: "« Si Thomas <b>avait</b> plus de temps libre, il prendrait des cours de guitare le soir. »",
          why: "C'est une hypothèse sur le présent (Thomas n'a pas beaucoup de temps). La conséquence est au conditionnel (<i>il prendrait</i>), donc après <i>si</i> on met l'<b>imparfait</b> : <i>si Thomas <b>avait</b></i>.",
          wrong: [
            "B : <i>aurait</i> est au conditionnel. <b>Piège</b> : on ne met jamais le conditionnel juste après le <i>si</i> d'hypothèse (pas de <i>si il aurait</i>).",
            "C : <i>a</i> est au présent : <i>si</i> + présent appelle le futur (<i>s'il a du temps, il prendra des cours</i>), pas le conditionnel <i>prendrait</i>.",
            "D : <i>aura</i> est au futur, qui ne s'emploie pas après le <i>si</i> d'hypothèse."
          ],
          tip: "<i>Si</i> + présent → futur (possible) · <i>si</i> + imparfait → conditionnel présent (imaginé) · <i>si</i> + plus-que-parfait → conditionnel passé (regret). Les « -rait » ne vont jamais avec <i>si</i>." },

        { id: 10, lvl: "B1", point: "Accord du participe passé avec être",
          q: `<span class="inst">Quelle phrase est correcte ?</span>`,
          o: [
            "Samedi dernier, mes deux sœurs sont parti au cinéma ensemble.",
            "Samedi dernier, mes deux sœurs sont parties au cinéma ensemble.",
            "Samedi dernier, mes deux sœurs ont parties au cinéma ensemble.",
            "Samedi dernier, mes deux sœurs sont partis au cinéma ensemble."
          ], a: 1,
          quote: "« Samedi dernier, mes deux sœurs sont <b>parties</b> au cinéma ensemble. »",
          why: "<i>Partir</i> se conjugue avec <b>être</b> au passé composé. Avec <i>être</i>, le participe passé s'accorde avec le sujet. Le sujet <i>mes deux sœurs</i> est féminin pluriel : <i>elles sont <b>parties</b></i> (+ <i>e</i> + <i>s</i>).",
          wrong: [
            "A : <i>parti</i> n'est pas accordé. Avec <i>être</i>, il faut accorder avec le sujet féminin pluriel.",
            "C : <i>partir</i> se conjugue avec <i>être</i>, pas avec <i>avoir</i>. Et avec <i>avoir</i>, on n'accorde pas avec le sujet.",
            "D : <i>partis</i> est au masculin pluriel. <b>Piège</b> : il manque le <i>e</i> du féminin, car le sujet est <i>mes sœurs</i>."
          ],
          tip: "Les verbes de mouvement et de changement (<i>aller, venir, partir, arriver, naître, mourir, rester…</i>) et les verbes pronominaux prennent <i>être</i>. Avec <i>être</i> : accord avec le sujet (<i>elle est venue, ils sont restés</i>)." },

        { id: 11, lvl: "B1", point: "Pronom possessif (le mien)",
          q: `<span class="dlg">— Mon ordinateur est en panne. Je peux utiliser ton ordinateur ce soir ?</span><span class="dlg">— Bien sûr, prends <span class="gap"></span>, je n'en ai pas besoin.</span>`,
          o: ["le tien", "la mienne", "les miens", "le mien"], a: 3,
          quote: "« Bien sûr, prends <b>le mien</b>, je n'en ai pas besoin. »",
          why: "La personne qui répond prête <b>son propre</b> ordinateur : c'est l'ordinateur à moi → pronom possessif de la 1<sup>re</sup> personne. <i>Ordinateur</i> est masculin singulier : <i><b>le mien</b></i>.",
          wrong: [
            "A : <i>le tien</i> = ton ordinateur, celui de l'autre personne. <b>Piège</b> : son ordinateur est justement en panne ; c'est pour cela qu'elle demande.",
            "B : <i>la mienne</i> est au féminin. <i>Ordinateur</i> est masculin.",
            "C : <i>les miens</i> est au pluriel. Il y a un seul ordinateur."
          ],
          tip: "Le pronom possessif s'accorde avec l'<b>objet</b> possédé, pas avec la personne : <i>mon livre → le mien</i>, <i>ma voiture → la mienne</i>, <i>mes clés → les miennes</i>." },

        { id: 12, lvl: "B1", point: "Cause négative : à cause de vs grâce à",
          q: `<span class="gap"></span> la grève des transports, beaucoup d'employés sont arrivés en retard au bureau ce matin.`,
          o: ["Grâce à", "Malgré", "À cause de", "Pour"], a: 2,
          quote: "« <b>À cause de</b> la grève des transports, beaucoup d'employés sont arrivés en retard au bureau ce matin. »",
          why: "La grève est la <b>cause</b> d'un résultat négatif (le retard). Pour une cause négative, on emploie <i><b>à cause de</b></i> + nom.",
          wrong: [
            "A : <i>grâce à</i> introduit aussi une cause, mais une cause <b>positive</b> (<i>grâce au métro, je suis arrivé à l'heure</i>). <b>Piège</b> : un retard n'est pas un résultat positif.",
            "B : <i>malgré</i> exprime une opposition : le résultat arrive alors qu'on attendait le contraire. Or une grève provoque normalement des retards.",
            "D : <i>pour</i> + nom exprime surtout le but ou la destination ; on ne l'emploie pas pour présenter une cause en début de phrase comme ici."
          ],
          tip: "Cause positive → <i>grâce à</i> · cause négative ou neutre → <i>à cause de</i> · opposition → <i>malgré</i>. Tous les trois sont suivis d'un <b>nom</b> (<i>à cause de la pluie</i>)." },

        { id: 13, lvl: "B1", point: "Discours indirect au présent (question fermée : si)",
          q: `<span class="dlg">— Qu'est-ce que ta mère te demande au téléphone ?</span><span class="dlg">— Elle me demande <span class="gap"></span> je viens dîner chez elle dimanche.</span>`,
          o: ["si", "que", "ce que", "qu'est-ce que"], a: 0,
          quote: "« Elle me demande <b>si</b> je viens dîner chez elle dimanche. »",
          why: "La question de la mère est une question fermée (réponse oui / non) : <i>« Tu viens dîner dimanche ? »</i>. Au discours indirect, une question fermée est introduite par <i><b>si</b></i>.",
          wrong: [
            "B : <i>que</i> introduit une phrase déclarative rapportée (<i>elle dit que je viens</i>), pas une question.",
            "C : <i>ce que</i> rapporte une question sur une chose (<i>« Qu'est-ce que tu fais ? »</i> → <i>elle demande ce que je fais</i>). Ici, la question n'est pas « quoi ? », mais « oui ou non ? ».",
            "D : <i>qu'est-ce que</i> est une forme de question directe. <b>Piège</b> : au discours indirect, <i>qu'est-ce que</i> devient <i>ce que</i>, et on ne l'utilise pas pour une question oui / non."
          ],
          tip: "Discours indirect : question oui / non → <i>si</i> · <i>qu'est-ce que ?</i> → <i>ce que</i> · <i>qu'est-ce qui ?</i> → <i>ce qui</i> · <i>où, quand, comment, pourquoi</i> restent les mêmes." },

        { id: 14, lvl: "B2", point: "Subjonctif après bien que",
          q: `Bien que Nadia <span class="gap"></span> très fatiguée ce soir, elle va aider sa voisine à déménager.`,
          o: ["est", "soit", "sera", "serait"], a: 1,
          quote: "« Bien que Nadia <b>soit</b> très fatiguée ce soir, elle va aider sa voisine à déménager. »",
          why: "<i>Bien que</i> exprime une concession (une opposition). Il est toujours suivi du <b>subjonctif</b> : <i>bien qu'elle <b>soit</b></i>.",
          wrong: [
            "A : <i>est</i> est au présent de l'indicatif. <b>Piège</b> : le sens est réel (elle est vraiment fatiguée), mais <i>bien que</i> impose le subjonctif.",
            "C : <i>sera</i> est au futur de l'indicatif : impossible après <i>bien que</i>.",
            "D : <i>serait</i> est au conditionnel : impossible après <i>bien que</i>."
          ],
          tip: "Toujours + subjonctif : <i>bien que, quoique, pour que, afin que, à condition que, avant que, sans que, à moins que</i>. Mais <i>même si</i> et <i>alors que</i> + indicatif (<i>même si elle est fatiguée</i>)." },

        { id: 15, lvl: "B2", point: "Ordre des doubles pronoms (le lui)",
          q: `<span class="inst">Quelle phrase est correcte ?</span>`,
          o: [
            "Le dictionnaire de Paul ? Je lui l'ai rendu hier.",
            "Le dictionnaire de Paul ? Je l'ai lui rendu hier.",
            "Le dictionnaire de Paul ? J'ai le lui rendu hier.",
            "Le dictionnaire de Paul ? Je le lui ai rendu hier."
          ], a: 3,
          quote: "« Le dictionnaire de Paul ? Je <b>le lui</b> ai rendu hier. »",
          why: "<i>Rendre quelque chose à quelqu'un</i> : <i>le</i> remplace <i>le dictionnaire</i> (COD), <i>lui</i> remplace <i>à Paul</i> (COI). Avec <i>le, la, les</i> + <i>lui, leur</i>, l'ordre est <b>COD avant COI</b>, et les deux pronoms se placent <b>avant l'auxiliaire</b> : <i>je <b>le lui</b> ai rendu</i>.",
          wrong: [
            "A : l'ordre des pronoms est inversé. <b>Piège</b> : avec <i>me, te, nous, vous</i>, ces pronoms passent en premier (<i>il me l'a rendu</i>), mais avec <i>lui / leur</i>, c'est <i>le lui</i>, <i>la leur</i>.",
            "B : <i>lui</i> est placé après l'auxiliaire. Les pronoms compléments se placent tous les deux avant l'auxiliaire au passé composé.",
            "C : les pronoms sont placés entre l'auxiliaire et le participe. Ils doivent venir avant <i>ai</i>."
          ],
          tip: "Ordre des pronoms : <i>me / te / nous / vous</i> → <i>le / la / les</i> → <i>lui / leur</i> → <i>y</i> → <i>en</i>. Au passé composé, tout le groupe se place avant l'auxiliaire : <i>je le lui ai dit</i>, <i>il me l'a donné</i>." },

        { id: 16, lvl: "B2", point: "Si + plus-que-parfait → conditionnel passé",
          q: `Si nous <span class="gap"></span> plus tôt, nous n'aurions pas raté le dernier train pour Marseille.`,
          o: ["partions", "serions partis", "étions partis", "sommes partis"], a: 2,
          quote: "« Si nous <b>étions partis</b> plus tôt, nous n'aurions pas raté le dernier train pour Marseille. »",
          why: "C'est une hypothèse sur le passé, un regret : la conséquence est au conditionnel passé (<i>nous n'aurions pas raté</i>). Après <i>si</i>, on met donc le <b>plus-que-parfait</b> : <i>si nous <b>étions partis</b></i> (<i>partir</i> → auxiliaire <i>être</i>).",
          wrong: [
            "A : <i>partions</i> est à l'imparfait : <i>si</i> + imparfait appelle le conditionnel présent (<i>nous ne raterions pas</i>), pas le conditionnel passé.",
            "B : <i>serions partis</i> est au conditionnel passé. <b>Piège</b> : jamais de conditionnel après le <i>si</i> d'hypothèse, même au passé.",
            "D : <i>sommes partis</i> est au passé composé : ce temps ne s'emploie pas dans une hypothèse irréelle sur le passé."
          ],
          tip: "Regret sur le passé : <i>si</i> + plus-que-parfait (<i>si j'avais su, si nous étions partis</i>) → conditionnel passé (<i>je serais venu, nous n'aurions pas raté</i>). Gardez le bon auxiliaire du verbe." },

        { id: 17, lvl: "B2", point: "Collocation : entrer en vigueur",
          q: `Le nouveau règlement de la résidence universitaire <span class="gap"></span> en vigueur au début du mois prochain.`,
          o: ["entrera", "prendra", "mettra", "viendra"], a: 0,
          quote: "« Le nouveau règlement de la résidence universitaire <b>entrera</b> en vigueur au début du mois prochain. »",
          why: "L'expression figée est <i><b>entrer en vigueur</b></i> : une loi ou un règlement commence à s'appliquer. On ne peut pas changer le verbe.",
          wrong: [
            "B : <i>prendre</i> s'emploie dans <i>prendre effet</i> (même sens), mais pas avec <i>en vigueur</i>. <b>Piège</b> : mélange de deux expressions.",
            "C : <i>mettre</i> a besoin d'un complément : c'est <b>quelqu'un</b> qui met un règlement en place (<i>la direction mettra le règlement en place</i>). Ici, le règlement est sujet, donc <i>il mettra en vigueur</i> est incomplet.",
            "D : <i>venir en vigueur</i> n'existe pas en français."
          ],
          tip: "Apprenez les expressions administratives en bloc : <i>entrer en vigueur</i>, <i>prendre effet</i>, <i>mettre en place</i>, <i>remplir un formulaire</i>, <i>déposer un dossier</i>, <i>prendre rendez-vous</i>." },

        { id: 18, lvl: "B2", point: "Synonyme : néanmoins = cependant",
          q: `Le loyer est un peu cher ; l'appartement est <b>néanmoins</b> lumineux et très bien situé.<span class="inst" style="margin-top:8px">Quel mot peut remplacer le mot en gras sans changer le sens de la phrase ?</span>`,
          o: ["donc", "cependant", "ainsi", "puisque"], a: 1,
          quote: "« Le loyer est un peu cher ; l'appartement est <b>cependant</b> lumineux et très bien situé. »",
          why: "<i>Néanmoins</i> exprime une <b>opposition</b> : un point négatif (le loyer cher), puis un point positif (lumineux, bien situé). <i><b>Cependant</b></i> a le même sens et la même place dans la phrase.",
          wrong: [
            "A : <i>donc</i> exprime une conséquence. <b>Piège</b> : la luminosité n'est pas la conséquence du loyer cher ; ici, on oppose deux idées.",
            "C : <i>ainsi</i> exprime une conséquence ou une manière (= de cette façon), pas une opposition.",
            "D : <i>puisque</i> exprime une cause et doit introduire une proposition (<i>puisque le loyer est cher…</i>) ; il ne peut pas se placer après le verbe comme ici."
          ],
          tip: "Mots d'opposition interchangeables : <i>mais, pourtant, cependant, toutefois, néanmoins</i>. Mots de conséquence : <i>donc, alors, ainsi, c'est pourquoi</i>. Mots de cause : <i>parce que, puisque, car, comme</i>." }
      ]
    }
  ]
};
