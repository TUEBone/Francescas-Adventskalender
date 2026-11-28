const dailySayings = [
  {
    "text": "Weihnachten ist die Zeit, in der Kekse offiziell als Frühstück gelten."
  },
  {
    "credit": "Theodor Storm",
    "text": "Von drauß’ vom Walde komm ich her;\nIch muss euch sagen, es weihnachtet sehr!\nAllüberall auf den Tannenspitzen\nSah ich goldene Lichtlein sitzen."
  },
  {
    "text": "Wie nennt man einen alten Schneemann? Pfütze."
  },
  {
    "credit": "Albert Einstein",
    "text": "„Fantasie ist wichtiger als Wissen.“"
  },
  {
    "image": "comic-05.jpg",
    "alt": "Weihnachtsmann und Wolf im Schnee"
  },
  {
    "text": "Was sagt der Nikolaus, wenn er gegen eine Tür läuft? Ho, ho, aua!"
  },
  {
    "text": "Nicht jeder Tag ist wunderbar, doch jeder Tag kann etwas Wunderbares enthalten."
  },
  {
    "text": "„Zieh dich warm an“, sagten alle. Jetzt kann ich meine Arme nur noch auf Schulterhöhe halten. Aber warm ist mir."
  },
  {
    "credit": "Joseph von Eichendorff",
    "text": "Markt und Straßen stehn verlassen,\nStill erleuchtet jedes Haus,\nSinnend geh ich durch die Gassen,\nAlles sieht so festlich aus."
  },
  {
    "text": "„Papa, ich wünsche mir zu Weihnachten ein Pony.“ „Na gut, dann gehen wir morgen zum Friseur.“"
  },
  {
    "credit": "Hedwig Haberkern",
    "text": "Schneeflöckchen, Weißröckchen,\nwann kommst du geschneit?\nDu wohnst in den Wolken,\ndein Weg ist so weit."
  },
  {
    "image": "comic-12.jpg",
    "alt": "Comic am geschmückten Weihnachtsbaum"
  },
  {
    "text": "Ich bin bereit für Weihnachten. Mein Zimmer leider noch nicht."
  },
  {
    "credit": "Anita Menger",
    "text": "Auf der Suche nach dem Chor\nschaut Petrus durch das Himmelstor.\nPlatsch! – Oh je, du glaubst es nicht:\nVoller Schnee ist sein Gesicht!\nDenn die Engel sind hier oben\nkeineswegs nur brav am Proben.\nHeut tobt eine Schneeballschlacht …\nHört ihr wie das Christkind lacht?"
  },
  {
    "text": "Wo macht der Weihnachtsmann Urlaub? Im Ho-Ho-Hotel."
  },
  {
    "text": "Im Dezember\nträgt das Rotkehlchen\nden Morgen\nauf seiner Brust.",
    "image": "rotkehlchen.jpg",
    "alt": "Aquarell eines Rotkehlchens mit roter Brust auf einem verschneiten Ast"
  },
  {
    "text": "Warum hat der Weihnachtsmann einen so dicken Bauch? Weil er bei jeder Familie eine Kleinigkeit isst."
  },
  {
    "credit": "Eduard Ebel",
    "text": "Leise rieselt der Schnee,\nStill und starr liegt der See,\nWeihnachtlich glänzet der Wald:\nFreue dich, Christkind kommt bald."
  },
  {
    "text": "Mein Adventskalender hat ein Problem: Er öffnet sich viel zu langsam."
  },
  {
    "image": "comic-20.jpg",
    "alt": "Weihnachtscomic mit der Schnecke"
  },
  {
    "text": "Ich wollte heute nur ein Plätzchen essen. Das hat ungefähr zehnmal funktioniert."
  },
  {
    "text": "Auch der kleinste Stern kann in der dunkelsten Nacht leuchten. Unterschätze niemals, was du bewirken kannst."
  },
  {
    "text": "„Du riechst auch nach Karotte.“",
    "image": "schneemaenner.jpg",
    "alt": "Zwei lachende Schneemänner mit Karottennasen"
  },
  {
    "text": "Am Abend leuchtet Haus für Haus.\nDie Sterne sehen näher aus.\nUnd irgendwo fällt leis und sacht\nein letzter Wunsch in diese Nacht."
  }
];

function showDailySaying(day) {
  const section = document.getElementById('daily-saying');
  const entry = dailySayings[day - 1];
  section.hidden = !entry;
  while (section.children.length > 1) section.lastElementChild.remove();
  if (!entry) return;
  if (entry.text) {
    const text = document.createElement('p');
    text.textContent = entry.text;
    section.append(text);
  }
  if (entry.credit) {
    const credit = document.createElement('cite');
    credit.textContent = entry.credit;
    section.append(credit);
  }
  if (entry.image) {
    const illustration = document.createElement('img');
    illustration.src = './tagesspruch-bilder/' + entry.image;
    illustration.alt = entry.alt;
    section.append(illustration);
  }
}
