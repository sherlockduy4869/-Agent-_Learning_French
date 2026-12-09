// TCF tout public — Maîtrise des structures de la langue — niveau B1 — Sujet 5
// Built with: node tools/build_exam.js TCF_Grammar/B1/26-11-2026/TCF_B1_005.data.js
module.exports = {
  test: "TCF",
  level: "B1",
  epreuve: "Maîtrise des structures de la langue",
  sujet: 5,
  durationMin: 15,
  storeKey: "tcf-b1-msl-sujet5",
  exercises: [
    {
      title: "Questions 1 à 18",
      kind: "Grammaire, formulation et vocabulaire",
      theme: "Expression de la durée, interrogation, déterminants possessifs, superlatif, hypothèse, subjonctif, place des pronoms, négation, concession, discours indirect, accord du participe passé, collocations, concordance des temps, doubles pronoms, pronoms relatifs composés, faux amis",
      points: 18,
      consigne: "Choisissez la bonne réponse. Les questions sont classées par ordre de difficulté croissante.",
      questions: [
        { id: 1, lvl: "A2", point: "Pendant + durée (action terminée)",
          q: `Après son long voyage en avion, Emma a dormi <span class="gap"></span> dix heures sans se réveiller.`,
          o: ["depuis", "en", "pendant", "dans"], a: 2,
          quote: "« Après son long voyage en avion, Emma a dormi <b>pendant</b> dix heures sans se réveiller. »",
          why: "Pour donner la <b>durée d'une action terminée</b>, on utilise <i><b>pendant</b></i> + durée. Ici, le verbe est au passé composé (<i>a dormi</i>) : l'action est finie, elle a duré dix heures → <i>elle a dormi <b>pendant</b> dix heures</i>.",
          wrong: [
            "A : <i>depuis</i> s'emploie pour une action qui <b>continue</b> encore aujourd'hui, avec le présent : <i>elle dort depuis dix heures</i> (elle dort encore). <b>Piège</b> : avec <i>a dormi</i>, l'action est terminée.",
            "B : <i>en</i> + durée indique le temps <b>nécessaire pour finir</b> quelque chose : <i>elle a lu ce livre en deux jours</i>. Dormir n'est pas une tâche à terminer.",
            "D : <i>dans</i> + durée indique un moment dans le <b>futur</b> : <i>elle part dans dix heures</i>. Ici, on parle du passé."
          ],
          tip: "Petit tableau de la durée : <i><b>pendant</b></i> = durée d'une action (<i>j'ai travaillé pendant deux heures</i>) ; <i><b>depuis</b></i> = action qui continue (<i>je travaille depuis deux heures</i>) ; <i><b>il y a</b></i> = moment passé (<i>je suis arrivé il y a deux heures</i>) ; <i><b>dans</b></i> = futur ; <i><b>en</b></i> = temps pour finir." },

        { id: 2, lvl: "A2", point: "Adjectif interrogatif quel (accord avec un nom féminin)",
          q: `<span class="dlg">— Ce soir, je vais au cinéma avec Léo pour voir le nouveau film de science-fiction.</span><span class="dlg">— Ah bon ? À <span class="gap"></span> heure commence la séance ?</span>`,
          o: ["quel", "quelle", "quels", "quelles"], a: 1,
          quote: "« À <b>quelle</b> heure commence la séance ? »",
          why: "<i>Quel</i> est un adjectif : il s'accorde avec le nom qui le suit. Le mot <i>heure</i> est <b>féminin singulier</b> (<i>une heure</i>) → <i>à <b>quelle</b> heure ?</i>",
          wrong: [
            "A : <i>quel</i> est la forme du <b>masculin</b> singulier (<i>quel jour ?</i>, <i>quel film ?</i>). <b>Piège</b> : <i>heure</i> commence par un <i>h</i> muet, mais il est féminin : <i>une heure</i>.",
            "C : <i>quels</i> est la forme du masculin <b>pluriel</b> (<i>quels films ?</i>). Ici, il y a une seule heure, et le nom est féminin.",
            "D : <i>quelles</i> est la forme du féminin <b>pluriel</b> (<i>quelles séances ?</i>). Ici, <i>heure</i> est au singulier."
          ],
          tip: "Pour choisir la forme de <i>quel</i>, regardez le nom juste après : <i>quel</i> (masc. sing.), <i>quelle</i> (fém. sing.), <i>quels</i> (masc. plur.), <i>quelles</i> (fém. plur.). À l'oral, les quatre formes se prononcent pareil : seule l'écriture change." },

        { id: 3, lvl: "A2", point: "Adjectif possessif pluriel leurs (plusieurs possesseurs)",
          q: `Mes voisins Paul et Anne sont partis en vacances en Bretagne avec <span class="gap"></span> trois enfants.`,
          o: ["leurs", "leur", "ses", "son"], a: 0,
          quote: "« Mes voisins Paul et Anne sont partis en vacances en Bretagne avec <b>leurs</b> trois enfants. »",
          why: "Il y a <b>plusieurs possesseurs</b> (Paul et Anne = <i>ils</i>) et <b>plusieurs objets</b> (trois enfants). On utilise donc <i><b>leurs</b></i>, avec un <i>s</i>.",
          wrong: [
            "B : <i>leur</i> (sans <i>s</i>) s'emploie avec plusieurs possesseurs mais <b>un seul</b> objet : <i>leur maison</i>, <i>leur fils</i>. <b>Piège</b> : ici, il y a <i>trois</i> enfants, donc pluriel.",
            "C : <i>ses</i> s'emploie quand il y a <b>un seul possesseur</b> (<i>il</i> ou <i>elle</i>) : <i>Paul part avec ses enfants</i>. Ici, le sujet est <i>Paul et Anne</i>.",
            "D : <i>son</i> s'emploie avec un seul possesseur et un seul objet masculin : <i>son fils</i>. Ici, il y a deux possesseurs et trois enfants."
          ],
          tip: "Méthode en deux questions : 1) Combien de possesseurs ? Un → <i>son / sa / ses</i> ; plusieurs → <i>leur / leurs</i>. 2) Combien d'objets ? Un → <i>leur</i> ; plusieurs → <i>leurs</i>." },

        { id: 4, lvl: "A2", point: "Superlatif irrégulier de bon (le meilleur)",
          q: `Ce petit restaurant italien est <span class="gap"></span> restaurant du quartier : ses pizzas sont délicieuses.`,
          o: ["le plus bon", "le mieux", "le plus meilleur", "le meilleur"], a: 3,
          quote: "« Ce petit restaurant italien est <b>le meilleur</b> restaurant du quartier : ses pizzas sont délicieuses. »",
          why: "L'adjectif <i>bon</i> a un superlatif <b>irrégulier</b> : <i>le plus bon</i> n'existe pas, on dit <i><b>le meilleur</b></i>. Ici, <i>restaurant</i> est un nom : il faut un adjectif → <i>le meilleur restaurant</i>.",
          wrong: [
            "A : <i>le plus bon</i> est une faute très fréquente. <b>Piège</b> : avec <i>bon</i>, on ne dit pas <i>plus bon</i> mais <i>meilleur</i>.",
            "B : <i>le mieux</i> est le superlatif de l'adverbe <i>bien</i> (<i>c'est ici qu'on mange le mieux</i>). Devant un nom, il faut un adjectif : <i>le meilleur</i>.",
            "C : <i>meilleur</i> contient déjà l'idée de « plus ». <i>Le plus meilleur</i> répète deux fois la même idée : c'est incorrect."
          ],
          tip: "À retenir : <i>bon → meilleur → le meilleur</i> (adjectif, avec un nom) ; <i>bien → mieux → le mieux</i> (adverbe, avec un verbe). Exemple : <i>C'est le <b>meilleur</b> gâteau, il est <b>mieux</b> cuit.</i>" },

        { id: 5, lvl: "B1", point: "Si + présent → futur simple (condition réelle)",
          q: `<span class="dlg">— On va pique-niquer au bord du lac dimanche. Tu viens avec nous ?</span><span class="dlg">— Oui, s'il fait beau, je <span class="gap"></span> avec plaisir !</span>`,
          o: ["viendrais", "viendrai", "venais", "serais venu"], a: 1,
          quote: "« Oui, s'il fait beau, je <b>viendrai</b> avec plaisir ! »",
          why: "Après <i>si</i> + <b>présent</b> (<i>s'il fait beau</i>), la condition est possible et réelle : la conséquence se met au <b>futur simple</b> → <i>je <b>viendrai</b></i> (verbe <i>venir</i>, futur irrégulier : <i>je viendr-ai</i>).",
          wrong: [
            "A : <i>viendrais</i> est au <b>conditionnel</b>. On l'utilise après <i>si</i> + imparfait (<i>s'il faisait beau, je viendrais</i>). <b>Piège</b> : à l'oral, <i>viendrai</i> et <i>viendrais</i> se ressemblent beaucoup ; regardez le temps après <i>si</i>.",
            "C : <i>venais</i> est à l'<b>imparfait</b>. Ce temps va dans la partie avec <i>si</i>, pas dans la conséquence.",
            "D : <i>serais venu</i> est au <b>conditionnel passé</b> : il exprime un regret sur le passé (<i>s'il avait fait beau, je serais venu</i>). Ici, on parle de dimanche prochain."
          ],
          tip: "Les trois phrases avec <i>si</i> : <i>si</i> + présent → futur (<i>s'il fait beau, je viendrai</i>) ; <i>si</i> + imparfait → conditionnel présent (<i>s'il faisait beau, je viendrais</i>) ; <i>si</i> + plus-que-parfait → conditionnel passé (<i>s'il avait fait beau, je serais venu</i>)." },

        { id: 6, lvl: "B1", point: "Subjonctif après souhaiter que (être)",
          q: `Nous souhaitons vraiment que notre fille <span class="gap"></span> heureuse dans sa nouvelle école.`,
          o: ["est", "sera", "soit", "serait"], a: 2,
          quote: "« Nous souhaitons vraiment que notre fille <b>soit</b> heureuse dans sa nouvelle école. »",
          why: "<i>Souhaiter que</i> exprime un <b>désir</b>, un vœu. Après les verbes de volonté et de souhait, on utilise le <b>subjonctif</b> : <i>que notre fille <b>soit</b></i> (subjonctif de <i>être</i> : <i>que je sois, que tu sois, qu'elle soit</i>).",
          wrong: [
            "A : <i>est</i> est au présent de l'<b>indicatif</b>. Après <i>souhaiter que</i>, l'indicatif est incorrect.",
            "B : <i>sera</i> est au <b>futur</b> de l'indicatif. <b>Piège</b> : on dit <i>j'espère qu'elle <b>sera</b> heureuse</i>, mais <i>je souhaite qu'elle <b>soit</b> heureuse</i>. <i>Espérer</i> et <i>souhaiter</i> ont un sens proche, mais pas la même construction.",
            "D : <i>serait</i> est au <b>conditionnel</b>. Après <i>souhaiter que</i>, on ne met pas le conditionnel."
          ],
          tip: "Le couple à connaître : <i><b>espérer que</b></i> + indicatif (<i>j'espère que tu <b>vas</b> bien</i>) ; <i><b>souhaiter que</b>, vouloir que, aimer que</i> + subjonctif (<i>je souhaite que tu <b>ailles</b> bien</i>)." },

        { id: 7, lvl: "B1", point: "Place du pronom COI avec aller + infinitif",
          q: `<span class="inst">Quelle phrase est correcte ?</span>`,
          o: [
            "Pour son anniversaire, je vais lui envoyer une jolie carte.",
            "Pour son anniversaire, je lui vais envoyer une jolie carte.",
            "Pour son anniversaire, je vais envoyer lui une jolie carte.",
            "Pour son anniversaire, je vais envoyer-lui une jolie carte."
          ], a: 0,
          quote: "« Pour son anniversaire, je vais <b>lui envoyer</b> une jolie carte. »",
          why: "Quand il y a deux verbes (<i>aller</i> + infinitif), le pronom se place <b>devant le verbe dont il est le complément</b>. On envoie une carte <b>à</b> quelqu'un : <i>lui</i> est le complément de <i>envoyer</i> → <i>je vais <b>lui envoyer</b></i>.",
          wrong: [
            "B : <i>je lui vais</i> place le pronom devant <i>aller</i>. <b>Piège</b> : on ne « va » pas à quelqu'un ici, on <i>envoie</i> à quelqu'un ; le pronom va devant <i>envoyer</i>.",
            "C : en français, le pronom complément ne se place jamais <b>après</b> l'infinitif (<i>envoyer lui</i>) : c'est un calque de l'anglais (<i>send him</i>).",
            "D : le trait d'union (<i>envoyer-lui</i>) existe seulement avec l'<b>impératif</b> affirmatif (<i>envoie-lui une carte !</i>), pas avec un infinitif."
          ],
          tip: "Avec <i>aller, pouvoir, vouloir, devoir</i> + infinitif, le pronom se colle à l'infinitif : <i>je vais <b>lui</b> écrire, tu peux <b>le</b> prendre, nous voulons <b>y</b> aller</i>." },

        { id: 8, lvl: "B1", point: "Négation ne… aucun(e) (accord avec le nom)",
          q: `Je cherche un appartement depuis deux mois, mais je n'ai trouvé <span class="gap"></span> annonce intéressante.`,
          o: ["aucun", "pas d'", "aucunes", "aucune"], a: 3,
          quote: "« Je cherche un appartement depuis deux mois, mais je n'ai trouvé <b>aucune</b> annonce intéressante. »",
          why: "<i>Ne… aucun</i> veut dire « pas un seul ». <i>Aucun</i> s'accorde avec le nom : <i>annonce</i> est <b>féminin</b> (<i>une annonce</i>) → <i><b>aucune</b> annonce</i>. Il reste au <b>singulier</b>.",
          wrong: [
            "A : <i>aucun</i> est la forme du <b>masculin</b> (<i>aucun appartement</i>). <b>Piège</b> : <i>annonce</i> commence par une voyelle, mais il est féminin.",
            "B : <i>pas</i> se place <b>avant</b> le participe passé : <i>je n'ai <b>pas</b> trouvé <b>d'</b>annonce</i>. Après <i>trouvé</i>, <i>pas d'</i> est mal placé.",
            "C : <i>aucun(e)</i> veut dire « zéro, pas un seul » : il se met normalement au <b>singulier</b>. <i>Aucunes annonces</i> est incorrect."
          ],
          tip: "Avec le passé composé : <i>ne… pas / plus / jamais / rien</i> entourent l'auxiliaire (<i>je n'ai <b>pas</b> trouvé</i>), mais <i>aucun(e)</i> se place devant le nom, après le participe (<i>je n'ai trouvé <b>aucune</b> annonce</i>). <i>Aucun</i> s'accorde en genre et reste au singulier." },

        { id: 9, lvl: "B1", point: "Concession : même si + indicatif",
          q: `Même si Léa <span class="gap"></span> très occupée cette semaine, elle viendra à ton anniversaire samedi.`,
          o: ["soit", "est", "serait", "sera"], a: 1,
          quote: "« Même si Léa <b>est</b> très occupée cette semaine, elle viendra à ton anniversaire samedi. »",
          why: "<i>Même si</i> exprime une <b>concession</b> (un obstacle qui ne change pas le résultat). Il se construit comme <i>si</i> : il est suivi de l'<b>indicatif</b>, ici le présent → <i>même si Léa <b>est</b> occupée</i>.",
          wrong: [
            "A : <i>soit</i> est au <b>subjonctif</b>. <b>Piège</b> : on dit <i>bien qu'elle <b>soit</b> occupée</i> (subjonctif), mais <i>même si elle <b>est</b> occupée</i> (indicatif).",
            "C : <i>serait</i> est au <b>conditionnel</b>. Comme après <i>si</i>, on ne met jamais le conditionnel juste après <i>même si</i>.",
            "D : <i>sera</i> est au <b>futur</b>. Après <i>si</i> et <i>même si</i>, on ne met pas le futur (le futur va dans l'autre partie : <i>elle <b>viendra</b></i>)."
          ],
          tip: "Deux façons de dire la concession : <i><b>même si</b></i> + indicatif (<i>même s'il pleut</i>) ; <i><b>bien que</b></i> + subjonctif (<i>bien qu'il pleuve</i>). Après <i>si</i> et <i>même si</i> : jamais de futur ni de conditionnel." },

        { id: 10, lvl: "B1", point: "Discours indirect au présent (impératif → de + infinitif)",
          q: `<span class="dlg">— Qu'est-ce que le professeur écrit dans son e-mail ?</span><span class="dlg">— Il nous demande <span class="gap"></span> nos exposés avant vendredi midi.</span>`,
          o: ["de rendre", "rendez", "que nous rendons", "rendre"], a: 0,
          quote: "« Il nous demande <b>de rendre</b> nos exposés avant vendredi midi. »",
          why: "Dans l'e-mail, le professeur donne un ordre à l'<b>impératif</b> : <i>« Rendez vos exposés ! »</i>. Au <b>discours indirect</b>, l'impératif devient <i><b>de</b> + infinitif</i> : <i>il nous demande <b>de rendre</b></i> (on dit <i>demander <b>de</b> faire quelque chose</i>).",
          wrong: [
            "B : <i>rendez</i> garde l'<b>impératif</b> du discours direct. <b>Piège</b> : au discours indirect, l'impératif disparaît et devient <i>de</i> + infinitif.",
            "C : <i>que nous rendons</i> est à l'indicatif. Pour rapporter un ordre, on n'utilise pas <i>que</i> + indicatif après <i>demander</i>.",
            "D : <i>rendre</i> sans <i>de</i> est incorrect : le verbe <i>demander</i> se construit avec <i>de</i> devant un infinitif (<i>demander <b>de</b> venir</i>)."
          ],
          tip: "Pour rapporter un ordre : <i>« Ferme la porte ! »</i> → <i>Il me <b>dit de</b> fermer la porte</i> / <i>il me <b>demande de</b> fermer la porte</i>. À la forme négative : <i>« Ne crie pas ! »</i> → <i>il me demande <b>de ne pas</b> crier</i>." },

        { id: 11, lvl: "B1", point: "Concession : malgré + nom",
          q: `<span class="gap"></span> la pluie, les enfants ont joué dans le jardin tout l'après-midi.`,
          o: ["Bien que", "Même si", "Malgré", "Pourtant"], a: 2,
          quote: "« <b>Malgré</b> la pluie, les enfants ont joué dans le jardin tout l'après-midi. »",
          why: "Après le blanc, il y a un <b>nom</b> (<i>la pluie</i>), sans verbe. Pour exprimer une concession devant un nom, on utilise la préposition <i><b>malgré</b></i> : <i><b>malgré</b> la pluie</i>.",
          wrong: [
            "A : <i>bien que</i> est une conjonction : il doit être suivi d'un <b>verbe</b> au subjonctif (<i>bien qu'il pleuve</i>), pas d'un nom seul.",
            "B : <i>même si</i> doit aussi être suivi d'un <b>verbe</b> (<i>même s'il pleut</i>). <b>Piège</b> : le sens est bon, mais la construction est fausse devant un nom.",
            "D : <i>pourtant</i> est un adverbe qui relie deux phrases complètes : <i>Il pleuvait ; <b>pourtant</b>, les enfants ont joué dehors.</i> Il ne se met pas devant un nom."
          ],
          tip: "Regardez ce qui suit : un <b>nom</b> → <i>malgré</i> (<i>malgré le froid</i>) ; un <b>verbe conjugué</b> → <i>bien que</i> + subjonctif ou <i>même si</i> + indicatif ; une <b>nouvelle phrase</b> → <i>pourtant, cependant</i>." },

        { id: 12, lvl: "B1", point: "Accord du participe passé d'un verbe pronominal (se lever)",
          q: `<span class="inst">Quelle phrase est correcte ?</span>`,
          o: [
            "Hier, mes deux sœurs se sont levé très tôt pour prendre l'avion.",
            "Hier, mes deux sœurs se sont levés très tôt pour prendre l'avion.",
            "Hier, mes deux sœurs s'ont levées très tôt pour prendre l'avion.",
            "Hier, mes deux sœurs se sont levées très tôt pour prendre l'avion."
          ], a: 3,
          quote: "« Hier, mes deux sœurs se sont <b>levées</b> très tôt pour prendre l'avion. »",
          why: "Les verbes <b>pronominaux</b> (<i>se lever, se laver, se promener</i>) se conjuguent toujours avec <b>être</b> au passé composé. Ici, le participe s'accorde avec le sujet : <i>mes deux sœurs</i> = <b>féminin pluriel</b> → <i>se sont <b>levées</b></i> (+ <i>e</i> + <i>s</i>).",
          wrong: [
            "A : <i>levé</i> n'a <b>aucun accord</b>. Avec <i>se lever</i>, le participe s'accorde avec le sujet féminin pluriel.",
            "B : <i>levés</i> est au masculin pluriel. <b>Piège</b> : il manque le <i>e</i> du féminin, car <i>sœurs</i> est féminin.",
            "C : <i>s'ont</i> utilise l'auxiliaire <b>avoir</b>. Les verbes pronominaux prennent toujours <i>être</i> : <i>elles se <b>sont</b> levées</i>."
          ],
          tip: "Verbe pronominal = auxiliaire <i>être</i>. Dans les cas simples (<i>se lever, se réveiller, s'habiller, se promener</i>), accordez le participe avec le sujet : <i>elle s'est levé<b>e</b>, ils se sont levé<b>s</b>, elles se sont levé<b>es</b></i>." },

        { id: 13, lvl: "B1", point: "Collocation : avoir lieu",
          q: `Le mariage de ma cousine <span class="gap"></span> lieu le 14 juin dans un petit village près de Lyon.`,
          o: ["fera", "aura", "prendra", "sera"], a: 1,
          quote: "« Le mariage de ma cousine <b>aura</b> lieu le 14 juin dans un petit village près de Lyon. »",
          why: "Pour dire qu'un événement se passe à une date ou dans un lieu, l'expression fixe est <i><b>avoir lieu</b></i> : <i>le mariage <b>aura lieu</b> le 14 juin</i> (futur de <i>avoir</i>).",
          wrong: [
            "A : <i>faire lieu</i> n'existe pas en français. On dit <i>avoir lieu</i>.",
            "C : <i>prendre lieu</i> est un <b>calque de l'anglais</b> (<i>to take place</i>). <b>Piège</b> classique : en français, c'est toujours <i>avoir lieu</i>.",
            "D : <i>être lieu</i> n'existe pas. Le verbe de l'expression est <i>avoir</i>."
          ],
          tip: "Retenez l'expression entière : <i>une réunion / une fête / un concert <b>a lieu</b></i> (= se passe, se déroule). Ne traduisez pas mot à mot l'anglais <i>take place</i>." },

        { id: 14, lvl: "B2", point: "Concordance des temps : conditionnel présent (futur dans le passé)",
          q: `Le mois dernier, Karim m'a promis qu'il <span class="gap"></span> m'aider pour mon déménagement, mais il n'est jamais venu.`,
          o: ["viendrait", "viendra", "vienne", "était venu"], a: 0,
          quote: "« Le mois dernier, Karim m'a promis qu'il <b>viendrait</b> m'aider pour mon déménagement, mais il n'est jamais venu. »",
          why: "Le verbe introducteur est au <b>passé</b> (<i>m'a promis</i>). Au discours rapporté dans le passé, une action <b>future</b> par rapport à ce moment passé se met au <b>conditionnel présent</b> : c'est le « futur dans le passé » → <i>il m'a promis qu'il <b>viendrait</b></i>.",
          wrong: [
            "B : <i>viendra</i> est au futur simple. <b>Piège</b> : on dit <i>il me promet qu'il <b>viendra</b></i> (présent), mais <i>il m'a promis qu'il <b>viendrait</b></i> (passé). Ici, le déménagement est déjà passé (<i>il n'est jamais venu</i>).",
            "C : <i>vienne</i> est au <b>subjonctif</b>. <i>Promettre que</i> est suivi de l'indicatif ou du conditionnel, jamais du subjonctif.",
            "D : <i>était venu</i> est au plus-que-parfait : il exprime une action <b>antérieure</b> à la promesse. Or, l'aide devait venir <b>après</b> la promesse."
          ],
          tip: "Concordance avec un verbe introducteur au passé : présent → imparfait ; passé composé → plus-que-parfait ; <b>futur → conditionnel présent</b> (<i>« Je viendrai »</i> → <i>il a dit qu'il viendrait</i>)." },

        { id: 15, lvl: "B2", point: "Subjonctif après sans que (être)",
          q: `Mon colocataire a pris ma voiture tout le week-end sans que je <span class="gap"></span> au courant.`,
          o: ["suis", "étais", "serais", "sois"], a: 3,
          quote: "« Mon colocataire a pris ma voiture tout le week-end sans que je <b>sois</b> au courant. »",
          why: "La conjonction <i><b>sans que</b></i> est toujours suivie du <b>subjonctif</b> : <i>sans que je <b>sois</b> au courant</i> (subjonctif de <i>être</i>). Le temps du verbe principal (passé composé) ne change pas cette règle.",
          wrong: [
            "A : <i>suis</i> est au présent de l'<b>indicatif</b>. Après <i>sans que</i>, l'indicatif est incorrect.",
            "B : <i>étais</i> est à l'<b>imparfait</b>. <b>Piège</b> : la phrase est au passé, mais après <i>sans que</i> on garde le subjonctif présent.",
            "C : <i>serais</i> est au <b>conditionnel</b>. Il ne s'emploie pas après <i>sans que</i>."
          ],
          tip: "Conjonctions toujours suivies du subjonctif : <i>bien que, pour que, afin que, avant que, à condition que, <b>sans que</b>, à moins que</i>. Si le sujet est le même, on préfère <i>sans</i> + infinitif : <i>il est parti <b>sans dire</b> au revoir</i>." },

        { id: 16, lvl: "B2", point: "Doubles pronoms : te + en (t'en)",
          q: `<span class="dlg">— Tu as encore des feuilles blanches ? J'en ai besoin pour l'examen.</span><span class="dlg">— Oui, attends une seconde, je <span class="gap"></span> donne trois.</span>`,
          o: ["en te", "te les", "t'en", "lui en"], a: 2,
          quote: "« Oui, attends une seconde, je <b>t'en</b> donne trois. »",
          why: "Il faut deux pronoms : <i>te</i> (= à toi, la personne qui reçoit) et <i>en</i> (= des feuilles, avec une quantité : <i>trois</i>). L'ordre est toujours <i>me / te / nous / vous</i> <b>avant</b> <i>en</i>, et <i>te</i> devient <i>t'</i> devant une voyelle → <i>je <b>t'en</b> donne trois</i>.",
          wrong: [
            "A : <i>en te</i> est dans le <b>mauvais ordre</b>. <i>En</i> se place toujours en dernier dans le groupe de pronoms.",
            "B : <i>les</i> remplace un nom défini (<i>les feuilles</i>). <b>Piège</b> : avec une quantité (<i>trois</i>) ou après <i>des</i>, on utilise <i>en</i> : <i>j'en donne trois</i>.",
            "D : <i>lui</i> désigne une <b>autre personne</b> (<i>à lui</i>, <i>à elle</i>). Ici, on parle à la personne directement (<i>tu</i>) → <i>te</i>."
          ],
          tip: "Ordre des pronoms devant le verbe : <i>me / te / se / nous / vous</i> → <i>le / la / les</i> → <i>lui / leur</i> → <i>y</i> → <i>en</i>. Exemples : <i>il <b>m'en</b> parle</i>, <i>je <b>vous en</b> prie</i>, <i>je <b>la lui</b> donne</i>." },

        { id: 17, lvl: "B2", point: "Relatif composé après locution prépositive (près duquel)",
          q: `Le grand parc près <span class="gap"></span> nous habitons sera fermé pour travaux jusqu'au mois de mai.`,
          o: ["duquel", "dont", "de qui", "auquel"], a: 0,
          quote: "« Le grand parc près <b>duquel</b> nous habitons sera fermé pour travaux jusqu'au mois de mai. »",
          why: "On dit <i>habiter <b>près de</b> quelque chose</i>. Après une locution qui finit par <i>de</i> (<i>près de, à côté de, en face de, au milieu de</i>), on utilise <i>lequel</i> + <i>de</i> = <b><i>duquel</i></b>. <i>Le parc</i> est masculin singulier → <i>près <b>duquel</b></i>.",
          wrong: [
            "B : <i>dont</i> ne peut <b>pas</b> se placer après une préposition ou une locution comme <i>près</i>. <b>Piège</b> : on pense à <i>de</i> → <i>dont</i>, mais <i>près dont</i> est incorrect.",
            "C : <i>de qui</i> s'emploie seulement pour une <b>personne</b> (<i>l'ami près de qui je suis assis</i>). Ici, l'antécédent est une chose : <i>le parc</i>.",
            "D : <i>auquel</i> = <i>à</i> + <i>lequel</i>. On ne dit pas <i>près à</i> mais <i>près <b>de</b></i>."
          ],
          tip: "<i>Dont</i> remplace <i>de</i> + nom après un verbe ou un nom (<i>le livre dont je parle</i>). Mais après une locution (<i>près de, à côté de, en face de, à cause de</i>), il faut <i>duquel / de laquelle / desquels / desquelles</i>." },

        { id: 18, lvl: "B2", point: "Faux ami : éventuellement (= peut-être)",
          q: `Si le client n'est pas disponible mardi, nous pourrons <b>éventuellement</b> déplacer la réunion à jeudi.<span class="inst" style="margin-top:8px">Quel mot peut remplacer le mot en gras sans changer le sens de la phrase ?</span>`,
          o: ["finalement", "peut-être", "évidemment", "forcément"], a: 1,
          quote: "« Si le client n'est pas disponible mardi, nous pourrons <b>peut-être</b> déplacer la réunion à jeudi. »",
          why: "En français, <i>éventuellement</i> veut dire « <b>si c'est nécessaire</b>, si l'occasion se présente » : c'est une simple <b>possibilité</b>. Dans cette phrase, on peut le remplacer par <i><b>peut-être</b></i> : déplacer la réunion est une solution possible, pas sûre.",
          wrong: [
            "A : <i>finalement</i> veut dire « à la fin, après tout ». <b>Piège</b> : c'est le sens de l'anglais <i>eventually</i>, mais pas du français <i>éventuellement</i> (faux ami).",
            "C : <i>évidemment</i> veut dire « bien sûr, c'est certain ». Le sens est contraire : <i>éventuellement</i> exprime un doute, une possibilité.",
            "D : <i>forcément</i> veut dire « obligatoirement, sans autre choix ». Là aussi, c'est une certitude, pas une possibilité."
          ],
          tip: "Faux amis fréquents avec l'anglais : <i>éventuellement</i> (= peut-être, ≠ <i>eventually</i> = finalement) ; <i>actuellement</i> (= maintenant, ≠ <i>actually</i> = en fait) ; <i>une librairie</i> (on achète des livres, ≠ <i>library</i> = bibliothèque)." }
      ]
    }
  ]
};
