// TCF tout public — Maîtrise des structures de la langue — niveau B2 — Sujet 2
// Built with: node tools/build_exam.js TCF_Grammar/B2/26-11-2026/TCF_B2_001.data.js
module.exports = {
  test: "TCF",
  level: "B2",
  epreuve: "Maîtrise des structures de la langue",
  sujet: 2,
  durationMin: 15,
  storeKey: "tcf-b2-msl-sujet2",
  exercises: [
    {
      title: "Questions 1 à 18",
      kind: "Grammaire, formulation et vocabulaire",
      theme: "Expression de la durée, comparatif, pronoms (y, démonstratif, double pronom à l'impératif), espérer que, plus-que-parfait, douter que, après que, relatif composé, faire + infinitif, adjectif verbal, cause, faux amis, quel que soit, mise en relief, verbes pronominaux, connecteur soutenu",
      points: 18,
      consigne: "Choisissez la bonne réponse. Les questions sont classées par ordre de difficulté croissante.",
      questions: [
        { id: 1, lvl: "A2", point: "Expression de la durée : depuis + présent",
          q: `Mathilde travaille dans cette start-up <span class="gap"></span> trois ans : elle a été embauchée juste après ses études.`,
          o: ["il y a", "pendant", "depuis", "dans"], a: 2,
          quote: "« Mathilde travaille dans cette start-up <b>depuis</b> trois ans : elle a été embauchée juste après ses études. »",
          why: "L'action a commencé dans le passé (<i>elle a été embauchée</i>) et elle <b>continue aujourd'hui</b> : le verbe est au présent (<i>travaille</i>). Pour exprimer cette durée qui dure encore, on emploie <i><b>depuis</b></i> + présent.",
          wrong: [
            "A : <i>il y a</i> + durée situe un moment précis du passé et s'emploie avec un temps du passé (<i>elle a été embauchée il y a trois ans</i>), pas avec un présent qui continue.",
            "B : <i>pendant</i> indique une durée délimitée, en général terminée (<i>elle a travaillé là pendant trois ans</i>). <b>Piège</b> : calque de l'anglais <i>for</i> ; avec le présent <i>travaille</i>, il ne dit pas que l'action continue.",
            "D : <i>dans</i> + durée situe une action dans le futur (<i>dans trois ans</i>) ; or Mathilde a déjà été embauchée."
          ],
          tip: "Présent + <i>depuis</i> = action commencée dans le passé qui continue. Passé + <i>il y a</i> = moment passé. <i>Pendant</i> = durée limitée. <i>Dans</i> = futur." },

        { id: 2, lvl: "A2", point: "Comparatif de l'adverbe bien : mieux (vs meilleur)",
          q: `<span class="dlg">— Pourquoi avez-vous changé de logiciel de comptabilité ?</span><span class="dlg">— Parce que le nouveau fonctionne beaucoup <span class="gap"></span> que l'ancien.</span>`,
          o: ["plus bien", "meilleur", "plus bon", "mieux"], a: 3,
          quote: "« Parce que le nouveau fonctionne beaucoup <b>mieux</b> que l'ancien. »",
          why: "Le mot comparé porte sur le verbe <i>fonctionner</i> : c'est l'adverbe <i>bien</i> (<i>il fonctionne bien</i>). Son comparatif de supériorité est irrégulier : <i>bien</i> → <i><b>mieux</b></i>.",
          wrong: [
            "A : <i>plus bien</i> n'existe pas : le comparatif de l'adverbe <i>bien</i> est toujours <i>mieux</i>.",
            "B : <i>meilleur</i> est le comparatif de l'adjectif <i>bon</i> ; il qualifie un nom (<i>un meilleur logiciel</i>), pas un verbe. <b>Piège</b> classique : confusion adjectif / adverbe.",
            "C : <i>plus bon</i> n'existe pas : le comparatif de <i>bon</i> est <i>meilleur</i> ; et ici il faut de toute façon un adverbe."
          ],
          tip: "Adjectif <i>bon</i> (avec un nom) → <i>meilleur</i>. Adverbe <i>bien</i> (avec un verbe) → <i>mieux</i>. Test : <i>il fonctionne bien</i> → <i>il fonctionne mieux</i>." },

        { id: 3, lvl: "B1", point: "Pronom y (assister à quelque chose)",
          q: `<span class="dlg">— Vous allez assister à la réunion du comité jeudi ?</span><span class="dlg">— Non, je <span class="gap"></span> assisterai pas : je serai en déplacement à Lyon.</span>`,
          o: ["n'y", "n'en", "ne lui", "ne l'"], a: 0,
          quote: "« Non, je <b>n'y</b> assisterai pas : je serai en déplacement à Lyon. »",
          why: "On dit <i>assister <b>à</b> quelque chose</i> (= être présent). Le complément <i>à la réunion</i> désigne une chose : il est remplacé par <i><b>y</b></i>. Avec la négation : <i>je <b>n'y</b> assisterai pas</i>.",
          wrong: [
            "B : <i>en</i> remplace un complément introduit par <i>de</i> ; or le verbe se construit avec <i>à</i>.",
            "C : <i>lui</i> remplace <i>à</i> + <b>personne</b> ; ici, <i>la réunion</i> est une chose.",
            "D : <i>l'</i> est un pronom COD ; <i>assister quelqu'un</i> (sans préposition) signifie « aider », ce qui ne convient pas à une réunion. <b>Piège</b> : ne pas vérifier la préposition du verbe."
          ],
          tip: "Verbe + <i>à</i> + chose → <i>y</i> (<i>assister à, participer à, penser à, s'intéresser à</i>). Verbe + <i>à</i> + personne → <i>lui / leur</i>. Verbe + <i>de</i> → <i>en</i>." },

        { id: 4, lvl: "B1", point: "Espérer que + indicatif",
          q: `Les élus espèrent que le nouveau tramway <span class="gap"></span> de réduire la pollution dès l'année prochaine.`,
          o: ["permette", "permettra", "ait permis", "permettait"], a: 1,
          quote: "« Les élus espèrent que le nouveau tramway <b>permettra</b> de réduire la pollution dès l'année prochaine. »",
          why: "À la forme affirmative, <i>espérer que</i> est suivi de l'<b>indicatif</b>. L'indice <i>dès l'année prochaine</i> situe l'action dans l'avenir : on emploie le futur, <i>il <b>permettra</b></i>.",
          wrong: [
            "A : <i>permette</i> est au subjonctif. <b>Piège</b> : on pense à <i>souhaiter que</i> (+ subjonctif), mais <i>espérer que</i> prend l'indicatif.",
            "C : <i>ait permis</i> est au subjonctif passé : mauvais mode, et il présente l'action comme déjà accomplie.",
            "D : <i>permettait</i> est à l'imparfait, un temps du passé incompatible avec <i>dès l'année prochaine</i>."
          ],
          tip: "<i>J'espère que</i> + indicatif (souvent le futur) ; <i>je souhaite que</i> + subjonctif. Moyen mnémotechnique : « l'espoir croit en la réalité, le souhait reste un désir »." },

        { id: 5, lvl: "B1", point: "Plus-que-parfait (antériorité dans le passé)",
          q: `Lorsque les journalistes sont arrivés à la mairie, le maire <span class="gap"></span> les lieux par une porte de service.`,
          o: ["avait déjà quitté", "a déjà quitté", "quitte déjà", "aura déjà quitté"], a: 0,
          quote: "« Lorsque les journalistes sont arrivés à la mairie, le maire <b>avait déjà quitté</b> les lieux par une porte de service. »",
          why: "Le récit est au passé (<i>sont arrivés</i>) et le départ du maire a eu lieu <b>avant</b> l'arrivée des journalistes (indice : <i>déjà</i>). Une action antérieure à une autre action passée se met au <b>plus-que-parfait</b> : <i>il <b>avait déjà quitté</b></i>.",
          wrong: [
            "B : <i>a déjà quitté</i> (passé composé) place les deux actions au même niveau ; il ne marque pas que le départ précède l'arrivée des journalistes. <b>Piège</b> : à l'oral, on entend ce raccourci, mais l'écrit exige le plus-que-parfait.",
            "C : <i>quitte</i> est au présent, impossible dans un récit au passé.",
            "D : <i>aura quitté</i> est au futur antérieur : il exprime l'antériorité dans le <b>futur</b>, pas dans le passé."
          ],
          tip: "Antériorité : dans le passé → plus-que-parfait (<i>il était parti quand je suis arrivé</i>) ; dans le futur → futur antérieur (<i>il sera parti quand j'arriverai</i>)." },

        { id: 6, lvl: "B1", point: "Pronom démonstratif celle de",
          q: `Parmi toutes les candidatures reçues, <span class="gap"></span> de Julie était de loin la plus complète.`,
          o: ["celui", "cette", "celle-ci", "celle"], a: 3,
          quote: "« Parmi toutes les candidatures reçues, <b>celle</b> de Julie était de loin la plus complète. »",
          why: "Le pronom remplace <i>la candidature</i> (féminin singulier) et il est suivi d'un complément introduit par <i>de</i>. Dans ce cas, on emploie le pronom démonstratif simple : <i><b>celle</b> de Julie</i>.",
          wrong: [
            "A : <i>celui</i> est masculin ; il remplacerait un nom masculin (<i>le dossier</i> → <i>celui de Julie</i>), pas <i>candidature</i>.",
            "B : <i>cette</i> est un adjectif démonstratif : il doit être suivi d'un nom (<i>cette candidature</i>) ; il ne peut pas s'employer seul.",
            "C : <i>celle-ci</i> (forme composée) s'emploie seul, sans complément ; on ne dit pas <i>celle-ci de Julie</i>. <b>Piège</b> : forme composée et forme simple n'ont pas le même emploi."
          ],
          tip: "Forme simple <i>celui / celle / ceux / celles</i> + <i>de</i>, <i>qui</i>, <i>que</i>, <i>dont</i> (<i>celle de Julie, celle qui</i>). Forme composée <i>celui-ci / celle-là</i> → employée seule." },

        { id: 7, lvl: "B2", point: "Subjonctif après douter que",
          q: `<span class="dlg">— Le gouvernement affirme que cette mesure va relancer l'économie.</span><span class="dlg">— Beaucoup d'économistes doutent pourtant qu'elle <span class="gap"></span> suffisante.</span>`,
          o: ["est", "sera", "soit", "était"], a: 2,
          quote: "« Beaucoup d'économistes doutent pourtant qu'elle <b>soit</b> suffisante. »",
          why: "<i>Douter que</i> exprime une incertitude : la proposition qui suit n'est pas présentée comme un fait réel. Il est donc suivi du <b>subjonctif</b> : <i>ils doutent qu'elle <b>soit</b> suffisante</i>.",
          wrong: [
            "A : <i>est</i> est à l'indicatif présent : l'indicatif présente le fait comme certain, ce qui contredit l'idée de doute.",
            "B : <i>sera</i> est au futur de l'indicatif. <b>Piège</b> : l'idée d'avenir ne change rien, après <i>douter que</i> on garde le subjonctif.",
            "D : <i>était</i> est à l'imparfait de l'indicatif : mauvais mode, et ce temps du passé ne correspond pas au présent <i>doutent</i>."
          ],
          tip: "Doute et refus de la réalité → subjonctif : <i>douter que, il est peu probable que, il n'est pas certain que, nier que</i>. À l'inverse, <i>se douter que</i> (= deviner) prend l'indicatif." },

        { id: 8, lvl: "B2", point: "Après que + indicatif (futur antérieur)",
          q: `Les résultats du concours seront publiés en ligne après que le jury <span class="gap"></span> toutes les copies.`,
          o: ["ait corrigé", "aura corrigé", "corrigerait", "corrigeait"], a: 1,
          quote: "« Les résultats du concours seront publiés en ligne après que le jury <b>aura corrigé</b> toutes les copies. »",
          why: "<i>Après que</i> introduit un fait présenté comme réel : il est suivi de l'<b>indicatif</b>. La principale est au futur (<i>seront publiés</i>) et la correction aura lieu avant la publication : l'antériorité dans le futur s'exprime au <b>futur antérieur</b>, <i>après que le jury <b>aura corrigé</b></i>.",
          wrong: [
            "A : <i>ait corrigé</i> est au subjonctif passé. <b>Piège</b> très fréquent, même chez les francophones, par analogie avec <i>avant que</i> + subjonctif ; mais la norme impose l'indicatif après <i>après que</i>.",
            "C : <i>corrigerait</i> est au conditionnel : il ne convient ni au mode (fait réel) ni au temps (futur).",
            "D : <i>corrigeait</i> est à l'imparfait, un temps du passé incompatible avec le futur <i>seront publiés</i>."
          ],
          tip: "<i>Avant que</i> + subjonctif (le fait n'a pas encore eu lieu) ; <i>après que</i> + indicatif (le fait est accompli). Futur dans la principale → futur antérieur après <i>après que</i>." },

        { id: 9, lvl: "B2", point: "Relatif composé duquel (au centre de)",
          q: `Le parc, au centre <span class="gap"></span> se trouve une fontaine du XVIII<sup>e</sup> siècle, sera entièrement rénové l'an prochain.`,
          o: ["duquel", "dont", "auquel", "lequel"], a: 0,
          quote: "« Le parc, au centre <b>duquel</b> se trouve une fontaine du XVIII<sup>e</sup> siècle, sera entièrement rénové l'an prochain. »",
          why: "La phrase simple est : <i>une fontaine se trouve au centre <b>du</b> parc</i>. Le relatif complète une locution qui se termine par <i>de</i> (<i>au centre de</i>) : on emploie <i>de + lequel</i> = <i><b>duquel</b></i>, accordé avec <i>le parc</i> (masculin singulier).",
          wrong: [
            "B : <i>dont</i> ne peut pas compléter un nom précédé d'une préposition (<i>au centre</i>). <b>Piège</b> : on pense à <i>de</i> → <i>dont</i>, mais après une locution prépositive, il faut <i>duquel</i>.",
            "C : <i>auquel</i> = <i>à + lequel</i> ; or on dit <i>au centre de</i>, pas <i>au centre à</i>.",
            "D : <i>lequel</i> sans préposition ne peut pas remplacer un complément introduit par <i>de</i>."
          ],
          tip: "Après <i>au centre de, à côté de, près de, au cours de, à l'issue de</i>… → <i>duquel, de laquelle, desquels, desquelles</i>. <i>Dont</i> s'emploie directement après l'antécédent, sans préposition devant." },

        { id: 10, lvl: "B2", point: "Double pronom à l'impératif affirmatif (m'en)",
          q: `<span class="inst">Quelle phrase est correcte ?</span>`,
          o: [
            "Si vous recevez de nouveaux chiffres, envoyez-moi-en dès que possible.",
            "Si vous recevez de nouveaux chiffres, envoyez-en-moi dès que possible.",
            "Si vous recevez de nouveaux chiffres, envoyez-m'en dès que possible.",
            "Si vous recevez de nouveaux chiffres, m'en envoyez dès que possible."
          ], a: 2,
          quote: "« Si vous recevez de nouveaux chiffres, <b>envoyez-m'en</b> dès que possible. »",
          why: "À l'impératif affirmatif, les pronoms se placent <b>après le verbe</b>, reliés par des traits d'union. Le pronom de la 1<sup>re</sup> personne se place avant <i>en</i>, et <i>moi</i> devient <i>m'</i> devant <i>en</i> (élision) : <i><b>envoyez-m'en</b></i>.",
          wrong: [
            "A : <i>envoyez-moi-en</i> est très répandu à l'oral, mais incorrect à l'écrit. <b>Piège</b> : devant <i>en</i>, <i>moi</i> s'élide obligatoirement en <i>m'</i>.",
            "B : <i>en</i> se place toujours en dernier ; l'ordre <i>en-moi</i> est impossible.",
            "D : les pronoms placés devant le verbe sans sujet correspondent à l'impératif négatif (<i>ne m'en envoyez pas</i>) ; à l'impératif affirmatif, ils suivent le verbe."
          ],
          tip: "Impératif affirmatif : verbe + COD + COI + <i>y</i> / <i>en</i> (<i>donne-le-moi</i>, <i>donne-m'en</i>, <i>va-t'en</i>). Impératif négatif : ordre habituel devant le verbe (<i>ne me le donne pas</i>)." },

        { id: 11, lvl: "B2", point: "Faire + infinitif : participe fait invariable",
          q: `<span class="inst">Quelle phrase est correcte ?</span>`,
          o: [
            "Cette décision, la présidente l'a faite annoncer par son porte-parole.",
            "Cette décision, la présidente l'a fait annoncer par son porte-parole.",
            "Cette décision, la présidente l'a fait annoncée par son porte-parole.",
            "Cette décision, la présidente l'a faite annoncée par son porte-parole."
          ], a: 1,
          quote: "« Cette décision, la présidente l'a <b>fait annoncer</b> par son porte-parole. »",
          why: "Dans la construction causative <i>faire + infinitif</i> (= demander à quelqu'un de faire l'action), le participe <i>fait</i> reste <b>toujours invariable</b>, même avec un COD placé avant (<i>l'</i> = <i>cette décision</i>). Le second verbe reste à l'<b>infinitif</b> : <i>l'a <b>fait annoncer</b></i>.",
          wrong: [
            "A : <i>faite</i> accorde le participe avec le COD <i>l'</i>. <b>Piège</b> : on applique la règle du COD placé avant, mais elle ne s'applique pas à <i>fait</i> suivi d'un infinitif.",
            "C : <i>annoncée</i> est un participe passé ; après <i>faire</i>, le second verbe est toujours à l'infinitif.",
            "D : cumule les deux erreurs : accord de <i>fait</i> et participe à la place de l'infinitif."
          ],
          tip: "<i>Fait</i> + infinitif = toujours invariable : <i>les maisons qu'il a fait construire</i>, <i>elle s'est fait opérer</i>. Test : si vous pouvez dire « demander à quelqu'un de… », ne touchez pas à <i>fait</i>." },

        { id: 12, lvl: "B2", point: "Adjectif verbal vs participe présent (convaincant)",
          q: `Les arguments présentés par la jeune avocate étaient si <span class="gap"></span> que le jury l'a félicitée.`,
          o: ["convainquants", "convaincant", "convainquant", "convaincants"], a: 3,
          quote: "« Les arguments présentés par la jeune avocate étaient si <b>convaincants</b> que le jury l'a félicitée. »",
          why: "Le mot est attribut du sujet après <i>étaient</i> et modifié par <i>si</i> : il exprime une <b>qualité</b>, c'est un <b>adjectif verbal</b>. Il s'accorde donc avec <i>les arguments</i> (masculin pluriel) et s'écrit avec <i>-cant</i> : <i><b>convaincants</b></i>.",
          wrong: [
            "A : <i>convainquants</i> mélange l'orthographe du participe présent (<i>-quant</i>) et l'accord de l'adjectif ; cette forme n'existe pas.",
            "B : <i>convaincant</i> a la bonne orthographe, mais l'adjectif doit s'accorder avec <i>les arguments</i> (pluriel).",
            "C : <i>convainquant</i> est le participe présent : il exprime une action et reste invariable (<i>convainquant le jury, elle a gagné</i>). <b>Piège</b> : adjectif et participe se prononcent pareil mais s'écrivent différemment."
          ],
          tip: "Participe présent (action, invariable, souvent suivi d'un complément) : <i>convainquant, fatiguant, provoquant, négligeant</i>. Adjectif verbal (qualité, s'accorde) : <i>convaincant, fatigant, provocant, négligent</i>." },

        { id: 13, lvl: "B2", point: "Cause : faute de + nom (manque)",
          q: `<span class="gap"></span> moyens suffisants, l'association a dû annuler le festival qu'elle organisait chaque été.`,
          o: ["Faute de", "Grâce à", "À cause de", "En raison de"], a: 0,
          quote: "« <b>Faute de</b> moyens suffisants, l'association a dû annuler le festival qu'elle organisait chaque été. »",
          why: "La cause de l'annulation est un <b>manque</b> : l'association n'avait pas de moyens suffisants. <i><b>Faute de</b></i> (= par manque de) exprime précisément une cause négative ; il est suivi d'un nom <b>sans article</b>.",
          wrong: [
            "B : <i>grâce à</i> introduit une cause positive qui produit un résultat heureux ; il ne peut pas expliquer une annulation.",
            "C : <i>à cause de</i> introduit une cause négative, mais il présenterait les moyens suffisants eux-mêmes comme la cause du problème, ce qui est illogique. <b>Piège</b> : il faudrait <i>à cause du manque de moyens</i>.",
            "D : <i>en raison de</i> a le même défaut : il fait des moyens suffisants la cause de l'annulation ; seul <i>faute de</i> contient l'idée de manque."
          ],
          tip: "Cause par manque → <i>faute de</i> + nom sans article (<i>faute de temps, faute de preuves</i>). Cause positive → <i>grâce à</i>. Cause neutre ou négative → <i>à cause de, en raison de, du fait de</i>." },

        { id: 14, lvl: "B2", point: "Faux ami : éventuellement",
          q: `Si le rapport n'est pas prêt, nous pourrions <b>éventuellement</b> reporter la réunion à jeudi.<span class="inst" style="margin-top:8px">Quelle expression peut remplacer le mot en gras sans changer le sens de la phrase ?</span>`,
          o: ["finalement", "enfin", "à terme", "peut-être"], a: 3,
          quote: "« Si le rapport n'est pas prêt, nous pourrions <b>peut-être</b> reporter la réunion à jeudi. »",
          why: "En français, <i>éventuellement</i> signifie « si l'occasion se présente, le cas échéant » : il exprime une <b>possibilité</b>. Dans cette phrase (<i>si le rapport n'est pas prêt</i>, <i>nous pourrions</i>), il peut être remplacé par <i><b>peut-être</b></i>.",
          wrong: [
            "A : <i>finalement</i> signifie « en fin de compte » et présente une conclusion. <b>Piège</b> : c'est la traduction de l'anglais <i>eventually</i>, un faux ami.",
            "B : <i>enfin</i> marque la fin d'une attente ou d'une énumération ; il n'exprime pas une possibilité.",
            "C : <i>à terme</i> signifie « au bout d'un certain temps » ; c'est une autre traduction d'<i>eventually</i>, qui ne correspond pas au sens de <i>éventuellement</i>."
          ],
          tip: "Faux amis fréquents : <i>éventuellement</i> = possibly (≠ eventually = finalement) ; <i>actuellement</i> = currently (≠ actually = en fait) ; <i>librairie</i> = bookshop (≠ library = bibliothèque)." },

        { id: 15, lvl: "C1", point: "Quel que soit : accord avec le sujet",
          q: `<span class="gap"></span> les raisons de son départ, la directrice laisse une entreprise en bien meilleure santé qu'à son arrivée.`,
          o: ["Quels que soient", "Quelles que soient", "Quelle que soit", "Quoi que soient"], a: 1,
          quote: "« <b>Quelles que soient</b> les raisons de son départ, la directrice laisse une entreprise en bien meilleure santé qu'à son arrivée. »",
          why: "<i>Quel que soit</i> + nom exprime la concession (= peu importe). <i>Quel</i> est attribut du sujet placé après le verbe (<i>les raisons</i>) : il s'accorde avec lui en genre et en nombre, et <i>être</i> se conjugue au subjonctif pluriel : <i><b>quelles que soient</b> les raisons</i> (féminin pluriel).",
          wrong: [
            "A : <i>quels</i> est au masculin pluriel ; or <i>raisons</i> est féminin.",
            "C : <i>quelle que soit</i> est au singulier ; il ne s'accorde ni avec <i>les raisons</i> ni avec le verbe, qui doit être au pluriel.",
            "D : <i>quoi que</i> s'emploie devant un verbe autre que <i>être</i>, quand il manque un complément (<i>quoi qu'elle dise</i>). <b>Piège</b> : devant <i>être</i> + nom, on emploie toujours <i>quel que</i> accordé."
          ],
          tip: "<i>Quel que soit</i> + nom : accordez <i>quel</i> et <i>être</i> avec le nom qui suit (<i>quelle que soit l'heure, quels que soient les risques, quelles que soient les difficultés</i>)." },

        { id: 16, lvl: "C1", point: "Mise en relief : ce dont… c'est de",
          q: `<span class="gap"></span> les jeunes chercheurs ont le plus besoin, c'est d'un financement stable sur plusieurs années.`,
          o: ["Ce que", "Ce qui", "Ce dont", "Ce à quoi"], a: 2,
          quote: "« <b>Ce dont</b> les jeunes chercheurs ont le plus besoin, c'est d'un financement stable sur plusieurs années. »",
          why: "La phrase met en relief un complément du verbe <i>avoir besoin <b>de</b></i>. Pour reprendre un complément introduit par <i>de</i>, on emploie <i><b>ce dont</b></i>. L'indice est aussi dans la seconde partie : <i>c'est <b>d'</b>un financement</i>, où la préposition <i>de</i> réapparaît.",
          wrong: [
            "A : <i>ce que</i> reprend un COD ; or on ne dit pas <i>avoir besoin quelque chose</i>. <b>Piège</b> : <i>ce que</i> est le choix « par défaut », mais la préposition <i>de</i> l'exclut.",
            "B : <i>ce qui</i> reprend un sujet ; or le sujet de <i>ont besoin</i> est déjà <i>les jeunes chercheurs</i>.",
            "D : <i>ce à quoi</i> reprend un complément introduit par <i>à</i> (<i>ce à quoi ils pensent</i>), pas par <i>de</i>."
          ],
          tip: "Mise en relief : regardez la construction du verbe. Sujet → <i>ce qui</i> ; COD → <i>ce que</i> ; <i>de</i> → <i>ce dont</i> ; <i>à</i> → <i>ce à quoi</i>. La préposition se répète souvent après <i>c'est</i>." },

        { id: 17, lvl: "C1", point: "Participe passé des verbes pronominaux (se parler, se serrer la main)",
          q: `<span class="inst">Quelle phrase est correcte ?</span>`,
          o: [
            "À la fin du sommet, les deux ministres se sont parlés longuement, puis se sont serrés la main.",
            "À la fin du sommet, les deux ministres se sont parlé longuement, puis se sont serrés la main.",
            "À la fin du sommet, les deux ministres se sont parlés longuement, puis se sont serré la main.",
            "À la fin du sommet, les deux ministres se sont parlé longuement, puis se sont serré la main."
          ], a: 3,
          quote: "« À la fin du sommet, les deux ministres se sont <b>parlé</b> longuement, puis se sont <b>serré</b> la main. »",
          why: "Le participe d'un verbe pronominal s'accorde avec le pronom <i>se</i> seulement si celui-ci est <b>COD</b>. <i>Parler <b>à</b> quelqu'un</i> : <i>se</i> est COI, donc <i><b>parlé</b></i> reste invariable. <i>Serrer la main <b>à</b> quelqu'un</i> : <i>se</i> est COI et le COD (<i>la main</i>) est placé après le verbe, donc <i><b>serré</b></i> reste invariable.",
          wrong: [
            "A : accorde les deux participes avec le sujet. <b>Piège</b> : avec l'auxiliaire <i>être</i>, on croit que l'accord est automatique, mais la règle des pronominaux dépend de la fonction de <i>se</i>.",
            "B : <i>parlé</i> est juste, mais <i>serrés</i> ne doit pas s'accorder : le COD est <i>la main</i>, placé après le verbe.",
            "C : <i>serré</i> est juste, mais <i>parlés</i> ne doit pas s'accorder : on parle <i>à</i> quelqu'un, <i>se</i> est COI."
          ],
          tip: "Remplacez <i>être</i> par <i>avoir</i> et cherchez le COD : <i>ils ont parlé <b>à</b> eux-mêmes</i> (pas de COD → invariable) ; <i>ils ont serré la main</i> (COD après → invariable) ; <i>elles se sont regardées</i> (= ont regardé elles-mêmes, COD avant → accord)." },

        { id: 18, lvl: "C1", point: "Connecteur soutenu : nonobstant (concession)",
          q: `<b>Nonobstant</b> l'avis défavorable de la commission, le conseil municipal a adopté le projet.<span class="inst" style="margin-top:8px">Quelle expression peut remplacer le mot en gras sans changer le sens de la phrase ?</span>`,
          o: ["Conformément à", "Malgré", "En raison de", "À la suite de"], a: 1,
          quote: "« <b>Malgré</b> l'avis défavorable de la commission, le conseil municipal a adopté le projet. »",
          why: "<i>Nonobstant</i> est une préposition de registre soutenu, surtout administratif et juridique, qui exprime la <b>concession</b> : le projet est adopté alors que l'avis était défavorable. Elle équivaut à <i><b>malgré</b></i> ou <i>en dépit de</i>.",
          wrong: [
            "A : <i>conformément à</i> signifie « en accord avec » ; or le conseil a fait le contraire de ce que recommandait l'avis défavorable.",
            "C : <i>en raison de</i> exprime la cause : un avis défavorable ne peut pas être la raison de l'adoption du projet. <b>Piège</b> : le mot rare évoque un lien logique, mais c'est une opposition.",
            "D : <i>à la suite de</i> exprime la succession ou la conséquence ; il fait disparaître l'idée d'opposition."
          ],
          tip: "Concession devant un nom, du plus courant au plus soutenu : <i>malgré</i> → <i>en dépit de</i> → <i>nonobstant</i>. Repérez la contradiction entre les deux parties de la phrase (avis défavorable / adoption)." }
      ]
    }
  ]
};
