// TCF tout public — Maîtrise des structures de la langue — niveau B1 — Sujet 2
// Built with: node tools/build_exam.js TCF_Grammar/B1/26-11-2026/TCF_B1_002.data.js
module.exports = {
  test: "TCF",
  level: "B1",
  epreuve: "Maîtrise des structures de la langue",
  sujet: 2,
  durationMin: 15,
  storeKey: "tcf-b1-msl-sujet2",
  exercises: [
    {
      title: "Questions 1 à 18",
      kind: "Grammaire, formulation et vocabulaire",
      theme: "Prépositions de lieu, comparatif, articles et négation, adjectifs possessifs, relatifs (simples et composés), pronom en, pronoms démonstratifs, subjonctif, conditionnel, futur, plus-que-parfait, négation, opposition, discours rapporté au passé, conséquence, se faire + infinitif, collocations",
      points: 18,
      consigne: "Choisissez la bonne réponse. Les questions sont classées par ordre de difficulté croissante.",
      questions: [
        { id: 1, lvl: "A2", point: "Préposition de lieu : à la + nom de magasin féminin",
          q: `Ce matin, Sophie est allée <span class="gap"></span> pharmacie pour acheter un médicament contre la toux.`,
          o: ["au", "à la", "chez la", "à"], a: 1,
          quote: "« Ce matin, Sophie est allée <b>à la</b> pharmacie pour acheter un médicament contre la toux. »",
          why: "Pour aller dans un magasin ou un lieu, on emploie <i>à</i> + article. <i>Pharmacie</i> est un nom féminin (<i>la pharmacie</i>) : <i>aller <b>à la</b> pharmacie</i>.",
          wrong: [
            "A : <i>au</i> = <i>à</i> + <i>le</i>, pour un nom masculin (<i>au supermarché</i>, <i>au marché</i>). <i>Pharmacie</i> est féminin.",
            "C : <i>chez</i> s'emploie devant une <b>personne</b> (<i>chez le pharmacien</i>, <i>chez Marie</i>), pas devant un magasin. <b>Piège</b> : on dit <i>chez le boulanger</i>, mais <i>à la boulangerie</i>.",
            "D : <i>à</i> seul s'emploie devant un nom de ville (<i>à Lyon</i>). Devant un nom commun comme <i>pharmacie</i>, il faut un article."
          ],
          tip: "Lieu ou magasin → <i>à la, au, à l'</i> (<i>à la poste, au cinéma, à l'hôpital</i>). Personne ou métier → <i>chez</i> (<i>chez le médecin, chez le coiffeur</i>)." },

        { id: 2, lvl: "A2", point: "Comparatif irrégulier de bien (mieux)",
          q: `Ma sœur parle anglais <span class="gap"></span> que moi, car elle a vécu trois ans à Londres.`,
          o: ["meilleur", "plus bon", "plus bien", "mieux"], a: 3,
          quote: "« Ma sœur parle anglais <b>mieux</b> que moi, car elle a vécu trois ans à Londres. »",
          why: "Ici, on compare la façon de faire une action : <i>parler</i> est un verbe. On dit <i>elle parle <b>bien</b></i> (adverbe). Le comparatif de <i>bien</i> est irrégulier : <i>bien</i> → <i><b>mieux</b></i>.",
          wrong: [
            "A : <i>meilleur</i> est le comparatif de l'adjectif <i>bon</i> ; il accompagne un nom (<i>elle a un meilleur accent que moi</i>). <b>Piège</b> : après un verbe comme <i>parler</i>, il faut l'adverbe <i>mieux</i>.",
            "B : <i>plus bon</i> n'existe pas : le comparatif de <i>bon</i> est <i>meilleur</i>. Et ici, il faut un adverbe, pas un adjectif.",
            "C : <i>plus bien</i> n'existe pas : le comparatif de <i>bien</i> est toujours <i>mieux</i>."
          ],
          tip: "Avec un nom → <i>bon / meilleur</i> (<i>un meilleur gâteau</i>). Avec un verbe → <i>bien / mieux</i> (<i>il cuisine mieux</i>). Jamais <i>plus bon</i> ni <i>plus bien</i>." },

        { id: 3, lvl: "A2", point: "Article après la négation (plus de)",
          q: `<span class="dlg">— Tu me prépares un chocolat chaud, s'il te plaît ?</span><span class="dlg">— Désolé, il n'y a plus <span class="gap"></span> lait dans le réfrigérateur.</span>`,
          o: ["de", "du", "le", "des"], a: 0,
          quote: "« Désolé, il n'y a plus <b>de</b> lait dans le réfrigérateur. »",
          why: "On parle d'une quantité (le lait qu'on a). À la forme affirmative, on dit <i>il y a <b>du</b> lait</i>. Après une négation (<i>ne… pas</i>, <i>ne… plus</i>), <i>du, de la, des</i> deviennent <i><b>de</b></i> : <i>il n'y a plus <b>de</b> lait</i>.",
          wrong: [
            "B : <i>du</i> est correct à la forme affirmative (<i>il y a du lait</i>). <b>Piège</b> : après <i>ne… plus</i>, <i>du</i> devient <i>de</i>.",
            "C : <i>le</i> est un article défini. Ici, on ne parle pas du lait en général, mais d'une quantité de lait : après la négation, on met <i>de</i>.",
            "D : <i>des</i> est un article pluriel ; <i>lait</i> est singulier. Et après la négation, <i>des</i> devient aussi <i>de</i>."
          ],
          tip: "Négation + quantité → toujours <i>de</i> (ou <i>d'</i>) : <i>je n'ai pas de voiture</i>, <i>il n'y a plus d'œufs</i>, <i>elle ne boit jamais de café</i>. Exception : avec <i>être</i> (<i>ce n'est pas du lait</i>)." },

        { id: 4, lvl: "A2", point: "Adjectif possessif devant un nom féminin à voyelle (mon amie)",
          q: `Ce week-end, je pars à la mer avec <span class="gap"></span> amie Clara et sa famille.`,
          o: ["ma", "m'", "mon", "mes"], a: 2,
          quote: "« Ce week-end, je pars à la mer avec <b>mon</b> amie Clara et sa famille. »",
          why: "<i>Amie</i> est féminin, mais il commence par une voyelle. Pour faciliter la prononciation, on remplace <i>ma</i> par <i><b>mon</b></i> devant une voyelle ou un <i>h</i> muet : <i><b>mon</b> amie</i>, <i>mon école</i>, <i>mon histoire</i>.",
          wrong: [
            "A : <i>ma</i> est la forme normale du féminin, mais pas devant une voyelle. <b>Piège</b> : <i>ma amie</i> est impossible à l'oral comme à l'écrit.",
            "B : on n'élide pas l'adjectif possessif : <i>m'amie</i> n'est pas correct en français moderne.",
            "D : <i>mes</i> est le pluriel. Il y a une seule amie, Clara."
          ],
          tip: "Devant une voyelle ou un <i>h</i> muet, <i>ma, ta, sa</i> deviennent <i>mon, ton, son</i> : <i>mon adresse, ton école, son idée</i>. Le nom reste féminin (<i>mon amie est gentille</i>)." },

        { id: 5, lvl: "B1", point: "Pronom relatif où (antécédent de temps)",
          q: `Je me souviens très bien du jour <span class="gap"></span> nous avons emménagé dans cet appartement.`,
          o: ["que", "dont", "où", "quand"], a: 2,
          quote: "« Je me souviens très bien du jour <b>où</b> nous avons emménagé dans cet appartement. »",
          why: "Le pronom relatif <i><b>où</b></i> remplace un <b>lieu</b>, mais aussi un <b>moment</b> (<i>le jour, l'année, le moment où</i>). Ici, l'antécédent est <i>le jour</i> : <i>nous avons emménagé <b>ce jour-là</b></i> → <i>le jour <b>où</b> nous avons emménagé</i>.",
          wrong: [
            "A : <i>que</i> remplace un COD (<i>le jour que j'ai choisi</i>). Or <i>emménager</i> n'a pas de COD : <i>le jour que nous avons emménagé</i> n'est pas correct en français standard.",
            "B : <i>dont</i> remplace un complément avec <i>de</i> dans la proposition relative. <b>Piège</b> : le <i>de</i> de <i>se souvenir du jour</i> appartient au verbe principal ; dans la relative, on dit <i>emménager ce jour-là</i>, pas <i>emménager de ce jour</i>.",
            "D : <i>quand</i> n'est pas un pronom relatif après un nom. <b>Piège</b> : c'est un calque de l'anglais « the day <i>when</i> » ; en français, on dit <i>le jour où</i>."
          ],
          tip: "Nom de temps (<i>le jour, le soir, l'année, l'époque, le moment</i>) + <i>où</i> : <i>l'année où je suis né</i>, <i>le moment où il est arrivé</i>. Jamais <i>le jour quand</i>." },

        { id: 6, lvl: "B1", point: "Pronom en (quantité)",
          q: `<span class="dlg">— Tu as acheté des tomates pour la salade de ce soir ?</span><span class="dlg">— Oui, <span class="gap"></span> ai acheté deux kilos, elles étaient très belles.</span>`,
          o: ["j'en", "je les", "j'y", "je leur"], a: 0,
          quote: "« Oui, <b>j'en</b> ai acheté deux kilos, elles étaient très belles. »",
          why: "Quand on reprend un nom avec une <b>quantité</b> (<i>deux kilos de tomates</i>), on utilise le pronom <i><b>en</b></i>, et on garde la quantité à la fin : <i>j'ai acheté deux kilos de tomates</i> → <i><b>j'en</b> ai acheté deux kilos</i>.",
          wrong: [
            "B : <i>les</i> remplace un COD précis et complet (<i>les tomates</i> → <i>je les ai achetées</i>). <b>Piège</b> : avec une quantité (<i>deux kilos</i>, <i>trois</i>, <i>beaucoup</i>), il faut <i>en</i>, pas <i>les</i>.",
            "C : <i>y</i> remplace un lieu ou <i>à</i> + chose (<i>j'y vais</i>, <i>j'y pense</i>). Ici, on ne parle pas d'un lieu.",
            "D : <i>leur</i> remplace <i>à</i> + plusieurs personnes (<i>je leur parle</i>). Les tomates ne sont pas des personnes."
          ],
          tip: "Nombre ou quantité (<i>un, deux, un kilo, beaucoup, un peu</i>) → <i>en</i> + la quantité à la fin : <i>des enfants ? J'en ai deux.</i> <i>Du pain ? J'en veux un peu.</i>" },

        { id: 7, lvl: "B1", point: "Pronom démonstratif celle de",
          q: `Cette valise rouge n'est pas à moi : c'est <span class="gap"></span> de ma sœur.`,
          o: ["celui", "cette", "celle-ci", "celle"], a: 3,
          quote: "« Cette valise rouge n'est pas à moi : c'est <b>celle</b> de ma sœur. »",
          why: "Pour ne pas répéter le nom (<i>la valise de ma sœur</i>), on emploie un pronom démonstratif. <i>Valise</i> est féminin singulier, et le pronom est suivi de <i>de</i> + possesseur : <i><b>celle</b> de ma sœur</i>.",
          wrong: [
            "A : <i>celui</i> est masculin (<i>le sac → celui de ma sœur</i>). <i>Valise</i> est féminin.",
            "B : <i>cette</i> est un adjectif démonstratif : il doit être suivi d'un nom (<i>cette valise</i>). Il ne peut pas remplacer le nom.",
            "C : <i>celle-ci</i> s'emploie seul, pour montrer un objet (<i>je prends celle-ci</i>). <b>Piège</b> : devant <i>de</i>, <i>qui</i> ou <i>que</i>, on emploie la forme simple <i>celle</i>, sans <i>-ci</i>."
          ],
          tip: "<i>celui</i> (masc.), <i>celle</i> (fém.), <i>ceux</i> (masc. plur.), <i>celles</i> (fém. plur.) + <i>de / qui / que</i> : <i>celle de Paul, ceux qui partent</i>. Seuls, ils prennent <i>-ci</i> ou <i>-là</i> : <i>celui-ci</i>." },

        { id: 8, lvl: "B1", point: "Subjonctif après avant que",
          q: `Je dois terminer ce rapport avant que ma directrice <span class="gap"></span> de sa réunion.`,
          o: ["revient", "revienne", "reviendra", "revenir"], a: 1,
          quote: "« Je dois terminer ce rapport avant que ma directrice <b>revienne</b> de sa réunion. »",
          why: "La conjonction <i>avant que</i> est toujours suivie du <b>subjonctif</b>. <i>Revenir</i> → <i>qu'elle <b>revienne</b></i> (radical de <i>ils reviennent</i> + <i>-e</i>).",
          wrong: [
            "A : <i>revient</i> est au présent de l'indicatif. Après <i>avant que</i>, l'indicatif est impossible.",
            "C : <i>reviendra</i> est au futur. <b>Piège</b> : l'action est dans l'avenir, mais <i>avant que</i> impose quand même le subjonctif.",
            "D : <i>revenir</i> est un infinitif. On peut dire <i>avant de revenir</i> quand le sujet est le même, mais après <i>avant que</i> + sujet (<i>ma directrice</i>), il faut un verbe conjugué."
          ],
          tip: "<i>avant que</i> + subjonctif (<i>avant qu'il parte</i>), mais <i>après que</i> + indicatif. Même sujet dans les deux parties → <i>avant de</i> + infinitif (<i>je mange avant de partir</i>)." },

        { id: 9, lvl: "B1", point: "Conditionnel présent pour donner un conseil (à ta place)",
          q: `<span class="dlg">— J'ai mal au dos depuis deux semaines, je ne sais pas quoi faire.</span><span class="dlg">— À ta place, je <span class="gap"></span> rendez-vous chez un médecin rapidement.</span>`,
          o: ["prendrais", "prendrai", "prenais", "prenne"], a: 0,
          quote: "« À ta place, je <b>prendrais</b> rendez-vous chez un médecin rapidement. »",
          why: "<i>À ta place</i> introduit une situation imaginaire (je ne suis pas toi) pour donner un <b>conseil</b>. On utilise le <b>conditionnel présent</b> : <i>je <b>prendrais</b></i> (radical du futur <i>prendr-</i> + terminaison de l'imparfait <i>-ais</i>).",
          wrong: [
            "B : <i>prendrai</i> est au futur simple : il annonce une action sûre, pas un conseil. <b>Piège</b> : <i>-rai</i> (futur) et <i>-rais</i> (conditionnel) se ressemblent beaucoup ; ici, il faut le <i>s</i>.",
            "C : <i>prenais</i> est à l'imparfait. On le trouve après <i>si</i> (<i>si j'étais toi…</i>), mais pas dans la phrase du conseil.",
            "D : <i>prenne</i> est au subjonctif ; il n'y a pas de <i>que</i> qui l'introduise."
          ],
          tip: "Pour conseiller : <i>à ta place, je + conditionnel</i>, <i>si j'étais toi, je + conditionnel</i>, <i>tu devrais + infinitif</i>. Conditionnel = radical du futur + <i>-ais, -ais, -ait, -ions, -iez, -aient</i>." },

        { id: 10, lvl: "B1", point: "Futur simple après quand (action future)",
          q: `Quand je <span class="gap"></span> à Rome l'été prochain, je visiterai le Colisée et le Vatican.`,
          o: ["suis", "serais", "étais", "serai"], a: 3,
          quote: "« Quand je <b>serai</b> à Rome l'été prochain, je visiterai le Colisée et le Vatican. »",
          why: "L'action se passe dans l'avenir (<i>l'été prochain</i>) et la phrase principale est au futur (<i>je visiterai</i>). En français, après <i>quand</i>, on met aussi le <b>futur</b> : <i>quand je <b>serai</b> à Rome</i>.",
          wrong: [
            "A : <i>suis</i> est au présent. <b>Piège</b> : c'est un calque de l'anglais « when I <i>am</i> in Rome » ; en français, une action future après <i>quand</i> se met au futur.",
            "B : <i>serais</i> est au conditionnel ; il ne correspond pas à un projet certain avec <i>je visiterai</i>.",
            "C : <i>étais</i> est à l'imparfait, un temps du passé : impossible avec <i>l'été prochain</i>."
          ],
          tip: "<i>Quand, lorsque, dès que, aussitôt que</i> + futur si l'action est future : <i>dès que tu arriveras, appelle-moi</i>. Le présent ne va qu'avec un présent (<i>quand il pleut, je prends le bus</i>)." },

        { id: 11, lvl: "B1", point: "Plus-que-parfait (action antérieure dans un récit au passé)",
          q: `Quand Marc est arrivé au cinéma, le film <span class="gap"></span> : il a raté le début.`,
          o: ["a déjà commencé", "commence déjà", "avait déjà commencé", "aura déjà commencé"], a: 2,
          quote: "« Quand Marc est arrivé au cinéma, le film <b>avait déjà commencé</b> : il a raté le début. »",
          why: "Le récit est au passé (<i>Marc est arrivé</i>). Le film a commencé <b>avant</b> son arrivée : pour une action passée qui a eu lieu avant une autre action passée, on emploie le <b>plus-que-parfait</b> (<i>avoir</i> à l'imparfait + participe passé) : <i>le film <b>avait</b> déjà <b>commencé</b></i>.",
          wrong: [
            "A : <i>a déjà commencé</i> est au passé composé, le même temps que <i>est arrivé</i>. <b>Piège</b> : il ne montre pas que le film a commencé <b>avant</b> l'arrivée de Marc.",
            "B : <i>commence</i> est au présent, alors que toute l'histoire est racontée au passé.",
            "D : <i>aura commencé</i> est au futur antérieur ; il concerne l'avenir, pas un récit passé."
          ],
          tip: "Dans un récit au passé, demandez-vous : « qu'est-ce qui s'est passé avant ? ». Cette action va au plus-que-parfait : <i>quand je suis arrivé, il était déjà parti / elle avait fini</i>." },

        { id: 12, lvl: "B1", point: "Négation ne… personne au passé composé",
          q: `<span class="inst">Quelle phrase est correcte ?</span>`,
          o: [
            "Hier soir, je n'ai personne vu au club de sport.",
            "Hier soir, je n'ai vu personne au club de sport.",
            "Hier soir, je n'ai pas vu personne au club de sport.",
            "Hier soir, je ne personne ai vu au club de sport."
          ], a: 1,
          quote: "« Hier soir, je <b>n'ai vu personne</b> au club de sport. »",
          why: "Avec <i>ne… pas</i> ou <i>ne… jamais</i>, le deuxième mot se place avant le participe (<i>je n'ai pas vu</i>). Mais <i><b>personne</b></i> est différent : au passé composé, il se place <b>après le participe passé</b>, comme un complément : <i>je <b>n'ai vu personne</b></i>.",
          wrong: [
            "A : <i>personne</i> est placé avant le participe. <b>Piège</b> : c'est la place de <i>pas</i> ou <i>jamais</i>, mais pas celle de <i>personne</i>.",
            "C : <i>pas</i> et <i>personne</i> ensemble, c'est une double négation : en français standard, <i>personne</i> remplace <i>pas</i>.",
            "D : <i>personne</i> est placé entre <i>ne</i> et l'auxiliaire. <i>Ne</i> se place bien avant l'auxiliaire, mais <i>personne</i> doit venir après le participe <i>vu</i>."
          ],
          tip: "Au passé composé : <i>ne + auxiliaire + pas / jamais / plus / rien + participe</i> (<i>je n'ai rien vu</i>), mais <i>ne + auxiliaire + participe + personne</i> (<i>je n'ai vu personne</i>)." },

        { id: 13, lvl: "B1", point: "Opposition : alors que + indicatif",
          q: `Mon frère adore les films d'horreur, <span class="gap"></span> moi, je les trouve beaucoup trop effrayants.`,
          o: ["alors que", "parce que", "pour que", "puisque"], a: 0,
          quote: "« Mon frère adore les films d'horreur, <b>alors que</b> moi, je les trouve beaucoup trop effrayants. »",
          why: "La phrase compare deux personnes qui ont des goûts contraires (<i>il adore</i> / <i>je les trouve trop effrayants</i>). Pour opposer deux faits, on emploie <i><b>alors que</b></i> + indicatif.",
          wrong: [
            "B : <i>parce que</i> exprime une cause. <b>Piège</b> : mon opinion n'explique pas pourquoi mon frère aime ces films ; les deux idées s'opposent.",
            "C : <i>pour que</i> exprime un but et demande le subjonctif ; le sens ne convient pas ici.",
            "D : <i>puisque</i> exprime aussi une cause (connue de tous). Ici, on ne donne pas de cause : on oppose deux goûts."
          ],
          tip: "Opposition entre deux faits : <i>alors que, tandis que</i> + indicatif (<i>il travaille alors que je me repose</i>). Cause : <i>parce que, puisque, comme</i>. But : <i>pour que</i> + subjonctif." },

        { id: 14, lvl: "B2", point: "Concordance des temps : imparfait dans le discours rapporté au passé",
          q: `<span class="dlg">— Pourquoi est-ce que Karim n'est pas venu à ta fête samedi ?</span><span class="dlg">— Il m'a dit qu'il <span class="gap"></span> trop fatigué et qu'il préférait rester chez lui.</span>`,
          o: ["est", "sera", "était", "soit"], a: 2,
          quote: "« Il m'a dit qu'il <b>était</b> trop fatigué et qu'il préférait rester chez lui. »",
          why: "Le verbe qui introduit les paroles est au passé (<i>il m'a dit</i>). Karim avait dit : « Je <i>suis</i> trop fatigué. » Au discours rapporté au passé, le présent devient l'<b>imparfait</b> : <i>il m'a dit qu'il <b>était</b> fatigué</i>, comme <i>qu'il <b>préférait</b></i> dans la suite de la phrase.",
          wrong: [
            "A : <i>est</i> est au présent : il garde le temps des paroles directes. <b>Piège</b> : après <i>il m'a dit que</i>, il faut faire la concordance des temps (présent → imparfait).",
            "B : <i>sera</i> est au futur. La fatigue concerne le moment de la fête, qui est passé ; et après un verbe au passé, le futur deviendrait conditionnel.",
            "D : <i>soit</i> est au subjonctif. <i>Dire que</i> rapporte un fait : il est suivi de l'indicatif."
          ],
          tip: "Discours rapporté avec un verbe au passé (<i>il a dit, elle a expliqué</i>) : présent → imparfait · passé composé → plus-que-parfait · futur → conditionnel. Exemple : « J'ai faim » → <i>il a dit qu'il avait faim</i>." },

        { id: 15, lvl: "B2", point: "Relatif composé après préposition (sur lequel)",
          q: `Le bureau sur <span class="gap"></span> je travaille chaque jour est trop petit pour mon nouvel ordinateur.`,
          o: ["quoi", "qui", "laquelle", "lequel"], a: 3,
          quote: "« Le bureau sur <b>lequel</b> je travaille chaque jour est trop petit pour mon nouvel ordinateur. »",
          why: "Après une préposition (<i>sur, avec, pour, dans…</i>) et un antécédent qui est une <b>chose</b>, on emploie <i>lequel, laquelle, lesquels, lesquelles</i>. Il s'accorde avec l'antécédent : <i>le bureau</i> est masculin singulier → <i>sur <b>lequel</b></i>.",
          wrong: [
            "A : <i>quoi</i> s'emploie après une préposition quand l'antécédent est vague (<i>ce</i>, <i>rien</i>, <i>quelque chose</i> : <i>ce sur quoi je travaille</i>). Avec un nom précis comme <i>le bureau</i>, il faut <i>lequel</i>.",
            "B : <i>qui</i> après une préposition remplace une <b>personne</b> (<i>la collègue avec qui je travaille</i>). Un bureau n'est pas une personne.",
            "C : <i>laquelle</i> est féminin. <b>Piège</b> : <i>bureau</i> est masculin, donc <i>lequel</i>."
          ],
          tip: "Préposition + chose → <i>lequel / laquelle / lesquels / lesquelles</i>. Préposition + personne → <i>qui</i> (ou <i>lequel</i>). Avec <i>à</i> et <i>de</i>, attention aux contractions : <i>auquel, duquel</i>." },

        { id: 16, lvl: "B2", point: "Conséquence : si bien que + indicatif",
          q: `Il a beaucoup neigé pendant la nuit, <span class="gap"></span> toutes les écoles du village sont fermées aujourd'hui.`,
          o: ["bien que", "si bien que", "afin que", "tandis que"], a: 1,
          quote: "« Il a beaucoup neigé pendant la nuit, <b>si bien que</b> toutes les écoles du village sont fermées aujourd'hui. »",
          why: "La fermeture des écoles est la <b>conséquence</b> de la neige. <i><b>Si bien que</b></i> introduit une conséquence et il est suivi de l'indicatif : <i>si bien que les écoles <b>sont</b> fermées</i>.",
          wrong: [
            "A : <i>bien que</i> exprime une concession (une opposition) et demande le subjonctif. <b>Piège</b> : <i>bien que</i> et <i>si bien que</i> se ressemblent, mais ils ont des sens contraires.",
            "C : <i>afin que</i> exprime un but et demande le subjonctif. La neige n'est pas tombée « dans le but » de fermer les écoles.",
            "D : <i>tandis que</i> oppose deux faits ou exprime la simultanéité. Ici, il n'y a pas d'opposition : la deuxième idée est le résultat de la première."
          ],
          tip: "Conséquence + indicatif : <i>si bien que, de sorte que, c'est pourquoi, donc</i>. Ne confondez pas avec <i>bien que</i> (concession + subjonctif) et <i>afin que / pour que</i> (but + subjonctif)." },

        { id: 17, lvl: "B2", point: "Se faire + infinitif (fait invariable)",
          q: `<span class="inst">Quelle phrase est correcte ?</span>`,
          o: [
            "Ma voisine s'est fait voler son vélo devant la gare hier soir.",
            "Ma voisine s'est faite voler son vélo devant la gare hier soir.",
            "Ma voisine a été volée son vélo devant la gare hier soir.",
            "Ma voisine s'est fait volé son vélo devant la gare hier soir."
          ], a: 0,
          quote: "« Ma voisine <b>s'est fait voler</b> son vélo devant la gare hier soir. »",
          why: "Pour dire qu'une personne subit une action (quelqu'un lui a volé son vélo), on emploie <i>se faire</i> + <b>infinitif</b>. Au passé composé, <i>fait</i> suivi d'un infinitif reste <b>invariable</b>, même avec un sujet féminin : <i>elle <b>s'est fait voler</b></i>.",
          wrong: [
            "B : <i>faite</i> est accordé au féminin. <b>Piège</b> très fréquent : devant un infinitif, <i>fait</i> ne s'accorde jamais (<i>elle s'est fait couper les cheveux</i>).",
            "C : au passif, le sujet est la chose volée (<i>son vélo a été volé</i>), pas la personne. On ne peut pas dire <i>elle a été volée son vélo</i>.",
            "D : après <i>se faire</i>, il faut l'infinitif <i>voler</i>, pas le participe passé <i>volé</i>."
          ],
          tip: "<i>Se faire</i> + infinitif = subir une action ou la faire faire par quelqu'un : <i>il s'est fait opérer</i>, <i>elles se sont fait expliquer la règle</i>. Le participe <i>fait</i> + infinitif reste toujours invariable." },

        { id: 18, lvl: "B2", point: "Collocation : tenir compte de",
          q: `Avant de signer le contrat de location, il faut bien <span class="gap"></span> compte de toutes les charges.`,
          o: ["prendre", "faire", "tenir", "mettre"], a: 2,
          quote: "« Avant de signer le contrat de location, il faut bien <b>tenir</b> compte de toutes les charges. »",
          why: "L'expression figée est <i><b>tenir compte de</b></i> quelque chose : penser à cet élément avant de décider. Le verbe de cette expression ne peut pas être changé.",
          wrong: [
            "A : on dit <i>prendre <b>en</b> compte</i> les charges (même sens), mais pas <i>prendre compte de</i>. <b>Piège</b> : mélange de deux expressions.",
            "B : <i>faire compte de</i> n'existe pas en français. On dit <i>faire attention à</i>, mais <i>tenir compte de</i>.",
            "D : <i>mettre compte de</i> n'existe pas en français."
          ],
          tip: "Deux expressions, même sens : <i>tenir compte <b>de</b> quelque chose</i> et <i>prendre <b>en</b> compte quelque chose</i>. Autres expressions utiles : <i>se rendre compte de</i> (= remarquer), <i>rendre compte de</i> (= faire un rapport)." }
      ]
    }
  ]
};
