// The guide and print card read their text from here. No build step.
// Everything here is public. Keep personal details and private access instructions out.
// Use a plain string for shared values, or t("English", "Italiano", "Deutsch").
function guideContent(language) {
  const t = (en, it, de) => ({ en, it, de })[language];
  const pending = "[TBD]";

  const property = {
    name: "Villa Gabi",
    address: "Via Vecchia Pesciatina 57/F, 55012 Capannori (LU), " + t("Italy", "Italia", "Italien"),
    maps: "https://maps.google.com/?q=Via+Vecchia+Pesciatina+57%2FF,+55012+Capannori+LU,+Italy",
    host: "Gianni",
    phone: "+39 353 435 1383",
    email: "villagabilucca@gmail.com",
    registration: "CIN IT046007C2BRXEY43M · CIR 046007LTN0792",
    // The print QR in assets/guide-qr.svg encodes this exact URL.
    url: "https://albertoguiggiani.github.io/villa-gabi/",
  };

  const waste = recyclingContent(t);
  return {
    property,
    languages: { en: "English", it: "Italiano", de: "Deutsch" },
    language: t("Language", "Lingua", "Sprache"),
    title: t("Guest guide", "Guida per gli ospiti", "Gästeführer"),
    welcome: t("Welcome to", "Benvenuti a", "Willkommen in der"),
    location: t("Capannori, Lucca · Tuscany", "Capannori, Lucca · Toscana", "Capannori, Lucca · Toskana"),
    actions: t("Quick actions", "Azioni rapide", "Schnellzugriff"),
    whatsapp: "WhatsApp",
    call: t("Call", "Chiama", "Anrufen"),
    directions: t("Directions", "Indicazioni", "Anfahrt"),
    maps: "Google Maps",
    stay: t("Your stay", "Il soggiorno", "Ihr Aufenthalt"),
    contact: t("Your local host", "Il vostro referente", "Ihr Ansprechpartner vor Ort"),
    back: t("Back to top", "Torna su", "Nach oben"),

    wifi: {
      title: t("Wi-Fi", "Wi-Fi", "WLAN"),
      provider: "Starlink",
      network: "VillaGabi",
      networkLabel: t("Network", "Rete", "Netzwerk"),
      instructions: t(
        "Scan the Wi-Fi QR code on the printed guide in the villa to connect. The password is printed there too.",
        "Per connettervi, scansionate il codice QR del Wi-Fi sulla guida stampata in villa. Lì trovate anche la password.",
        "Scannen Sie den WLAN-QR-Code auf dem gedruckten Infoblatt in der Villa. Dort finden Sie auch das Passwort."
      ),
      copy: t("Copy network name", "Copia nome della rete", "Netzwerknamen kopieren"),
      copied: t("Copied", "Copiato", "Kopiert"),
      manual: t("Select the network name and copy it manually.", "Selezionate il nome della rete e copiatelo manualmente.", "Bitte den Netzwerknamen markieren und manuell kopieren."),
      help: t("Need help? Message Gianni", "Serve aiuto? Scrivete a Gianni", "Fragen? Schreiben Sie Gianni"),
      close: t("Close", "Chiudi", "Schließen"),
    },

    house: {
      title: t("House essentials", "La casa", "Rund ums Haus"),
      subtitle: t("Water, climate & appliances", "Acqua, clima ed elettrodomestici", "Wasser, Raumklima und Geräte"),
      water: t("Drinking water", "Acqua potabile", "Trinkwasser"),
      indoors: t("Indoor tap water is safe to drink.", "L’acqua dei rubinetti interni è potabile.", "Das Leitungswasser im Haus ist trinkbar."),
      outdoors: t("Water from outdoor and garden taps is not potable. Please don’t drink it.", "L’acqua dei rubinetti esterni e del giardino non è potabile. Non bevetela.", "Das Wasser aus den Außen- und Gartenhähnen ist kein Trinkwasser. Bitte nicht trinken."),
      instructions: [
        [t("Air conditioning & heating", "Climatizzazione e riscaldamento", "Klimaanlage und Heizung"), pending],
        [t("Kitchen & appliances", "Cucina ed elettrodomestici", "Küche und Geräte"), pending],
        [t("Electrical panel & main switches", "Quadro elettrico e interruttori generali", "Sicherungskasten und Hauptschalter"), pending],
      ],
    },

    pool: {
      title: t("Pool & garden", "Piscina e giardino", "Pool und Garten"),
      subtitle: t("Pool rules, towels & outdoor dining", "Regole, teli e pasti all’aperto", "Baderegeln, Handtücher und Grill"),
      rules: [
        t("Always supervise children around the pool.", "Sorvegliate sempre i bambini in piscina e nei dintorni.", "Beaufsichtigen Sie Kinder am und im Pool jederzeit."),
        t("Please shower before swimming.", "Fate la doccia prima di entrare in acqua.", "Bitte duschen Sie vor dem Baden."),
        t("Keep glass away from the pool.", "Non portate oggetti di vetro a bordo piscina.", "Bitte kein Glas am Pool."),
      ],
      instructions: [
        [t("Pool hours", "Orari della piscina", "Öffnungszeiten des Pools"), pending],
        [t("Pool towels", "Teli da piscina", "Poolhandtücher"), pending],
        [t("Outdoor dining, BBQ & garden", "Pasti all’aperto, barbecue e giardino", "Essen im Freien, Grill und Garten"), pending],
      ],
    },

    waste,

    arrival: {
      title: t("Check-in & check-out", "Check-in e check-out", "An- und Abreise"),
      subtitle: t("Arrival times & departure checklist", "Orari e promemoria per la partenza", "Zeiten und Checkliste zur Abreise"),
      times: [
        [t("Check-in", "Check-in", "Anreise"), pending],
        [t("Check-out", "Check-out", "Abreise"), pending],
      ],
      id: t(
        "Please have an ID ready for each guest. To meet Italian identification requirements, we check everyone’s ID in person at check-in.",
        "Tenete a portata di mano un documento per ogni ospite. Al check-in verifichiamo di persona l’identità di tutti, come previsto dalla normativa italiana.",
        "Bitte halten Sie für jeden Gast einen Ausweis bereit. Zur Erfüllung der italienischen Meldepflicht prüfen wir die Ausweise beim Check-in persönlich."
      ),
      before: t("Before you leave", "Prima di partire", "Vor der Abreise"),
      checklist: [
        waste.leftovers,
        t("Turn off the AC and lights.", "Spegnete il climatizzatore e le luci.", "Schalten Sie Klimaanlage und Licht aus."),
        t("Close all windows and doors.", "Chiudete tutte le finestre e le porte.", "Schließen Sie alle Fenster und Türen."),
        t("Return the keys", "Riconsegnate le chiavi", "Schlüsselrückgabe") + " · " + pending,
      ],
    },

    local: {
      title: t("Explore the area", "Nei dintorni", "Die Umgebung"),
      subtitle: t("Local shops, restaurants & day trips", "Negozi, ristoranti e gite", "Einkaufen, Essen und Ausflüge"),
      nearby: t("Everyday essentials", "Servizi vicini", "In der Nähe"),
      food: t("Where to eat & drink", "Dove mangiare e bere", "Essen und Trinken"),
      trips: t("Day trips", "Gite in giornata", "Tagesausflüge"),
      // Each entry is [label, recommendation, Google Maps search or full Maps URL].
      // Until confirmed, these are area searches, not claims about the nearest venue.
      shops: [
        [t("Supermarket", "Supermercato", "Supermarkt"), pending, "Supermercato Capannori LU"],
        [t("Bakery", "Panificio", "Bäckerei"), pending, "Panificio Capannori LU"],
        [t("Pharmacy", "Farmacia", "Apotheke"), pending, "Farmacia Capannori LU"],
      ],
      dining: [
        [t("Restaurants", "Ristoranti", "Restaurants"), pending, "Ristoranti Capannori LU"],
        [t("Pizzerias", "Pizzerie", "Pizzerien"), pending, "Pizzerie Capannori LU"],
        [t("Gelato", "Gelaterie", "Eisdielen"), pending, "Gelaterie Capannori LU"],
        [t("Wineries", "Cantine", "Weingüter"), pending, "Cantine Montecarlo LU"],
      ],
      destinations: [
        [t("Lucca historic center", "Centro storico di Lucca", "Altstadt von Lucca"), t("About 15 min", "Circa 15 min", "Ca. 15 Min."), "Centro storico Lucca"],
        ["Pisa", "", "Piazza dei Miracoli Pisa"],
        [t("Montecarlo wine hills", "Colline di Montecarlo", "Weinhügel von Montecarlo"), "", "Montecarlo LU Toscana"],
        [t("Versilia beaches", "Spiagge della Versilia", "Strände der Versilia"), "", "Spiaggia della Versilia Toscana"],
        [t("Florence", "Firenze", "Florenz"), "", "Centro storico Firenze"],
      ],
    },

    emergency: {
      title: t("Emergencies", "Emergenze", "Notfälle"),
      subtitle: t("112, hospital & useful numbers", "112, ospedale e numeri utili", "112, Krankenhaus und Kontakte"),
      number: "112",
      service: t("European emergency number", "Numero unico europeo di emergenza", "Europäischer Notruf"),
      help: t("Police, ambulance or fire brigade", "Polizia, ambulanza o vigili del fuoco", "Polizei, Rettungsdienst oder Feuerwehr"),
      address: t("Your address", "Il vostro indirizzo", "Ihre Adresse"),
      hospital: t("Nearest hospital", "Ospedale più vicino", "Nächstes Krankenhaus"),
      hospitalName: "Ospedale San Luca, Lucca",
      hospitalAddress: "Via Guglielmo Lippi Francesconi, 55100 Lucca",
    },

    print: {
      lines: {
        en: "Scan for the Villa Gabi Guest Guide",
        it: "Scansiona per la Guida",
        de: "Scannen für den Gästeführer",
      },
      button: "Print · Stampa · Drucken",
    },
  };
}

// These are the collections guests handle at Villa Gabi. Use Italian local time.
// Weekdays run from 1 (Monday) to 7 (Sunday). Only put guest pickups in schedule.
function recyclingContent(t) {
  const evening = 20;
  const deadline = 6;
  const clock = hour => String(hour).padStart(2, "0") + ":00";
  const bag = t("Bag only", "Solo sacco", "Nur den Sack");
  const bin = t("Whole bin", "Bidone intero", "Ganze Tonne");
  return {
    title: t("Trash & recycling", "Raccolta differenziata", "Mülltrennung"),
    service: "Capannori · ASCIT",
    guide: t("Back to the guide", "Torna alla guida", "Zurück zum Gästeführer"),
    sorting: t("Sorting", "Come separare", "Abfall sortieren"),
    matches: count => t(`Matching categories: ${count}`, `Categorie trovate: ${count}`, `Passende Kategorien: ${count}`),
    days: t("Collection days", "Giorni di raccolta", "Abholtage"),
    day: t("Day", "Giorno", "Tag"),
    material: t("Waste", "Rifiuti", "Abfallart"),
    how: t("Put out", "Da esporre", "Bereitstellen"),
    next: t("Next", "Prossimo ritiro", "Als Nächstes"),
    deadline,
    nextBy: day => t(
      `By ${day} at ${clock(deadline)}`,
      `Entro le ${clock(deadline)} di ${day.toLowerCase()}`,
      `Bis ${day}, ${clock(deadline)} Uhr`
    ),
    schedule: [
      [1, t("Monday", "Lunedì", "Montag"), "mixed"],
      [2, t("Tuesday", "Martedì", "Dienstag"), "organic"],
      [4, t("Thursday", "Giovedì", "Donnerstag"), "paper"],
      [6, t("Saturday", "Sabato", "Samstag"), "organic"],
    ],
    timing: t(
      `Put waste out after ${clock(evening)} the evening before or by ${clock(deadline)} on collection day.`,
      `Esponete i rifiuti dopo le ${clock(evening)} della sera prima o entro le ${clock(deadline)} del giorno di raccolta.`,
      `Stellen Sie den Abfall am Vorabend nach ${clock(evening)} Uhr oder am Abholtag bis ${clock(deadline)} Uhr bereit.`
    ),
    returnBins: t(
      "Please bring emptied bins back onto the property.",
      "Dopo lo svuotamento riportate i bidoni all’interno della proprietà.",
      "Bitte holen Sie die leeren Tonnen wieder aufs Grundstück."
    ),
    hosts: t(
      "Put glass in the outdoor glass bin and keep non-recyclables in the kitchen bins. We’ll take care of collection for both.",
      "Mettete il vetro nel bidone esterno dedicato e lasciate il non riciclabile nei cestini in cucina. Al ritiro di entrambi pensiamo noi.",
      "Glas kommt in die Glastonne draußen, Restmüll bleibt in den Eimern in der Küche. Um die Abholung von beidem kümmern wir uns."
    ),
    where: t("Collection point", "Punto di raccolta", "Abholstelle"),
    location: t("At the top of the private lane", "In cima alla strada privata", "Am oberen Ende der Privatstraße"),
    landmark: t(
      "Leave bags or bins by the low wall shown here. Please don’t leave them at the villa gate.",
      "Lasciate sacchi o bidoni accanto al muretto nella foto. Non lasciateli davanti al cancello della villa.",
      "Stellen Sie Säcke oder Tonnen an die niedrige Mauer im Bild. Bitte nichts vor das Tor der Villa stellen."
    ),
    photo: t(
      "The collection spot by the low wall, to the left of the white utility cabinets.",
      "Il punto di raccolta accanto al muretto, a sinistra degli armadietti bianchi.",
      "Abholstelle an der niedrigen Mauer links von den weißen Versorgungskästen."
    ),
    enlarge: t("Enlarge photo", "Ingrandisci la foto", "Bild vergrößern"),
    sort: t("What goes where?", "Dove si butta?", "Was gehört wohin?"),
    kitchen: t(
      "In the kitchen cupboard there are two bins for food waste and two for non-recyclables.",
      "Nel mobile della cucina trovate due bidoni per l’organico e due per il non riciclabile.",
      "Im Küchenschrank stehen zwei Eimer für Bioabfall und zwei für Restmüll."
    ),
    outside: t(
      "Outside you’ll find bins for glass, mixed packaging, paper and food waste.",
      "All’esterno trovate i bidoni per vetro, multimateriale, carta e organico.",
      "Draußen stehen die Tonnen für Glas, Verpackungen, Papier und Bioabfall."
    ),
    search: t("Find an item", "Cerca un rifiuto", "Abfall suchen"),
    example: t("Try “pizza” or “foil”", "Es. pizza o stagnola", "Z. B. Pizza oder Alufolie"),
    noResults: t("No match in the guide.", "Nessun risultato nella guida.", "Kein Eintrag im Ratgeber."),
    excluded: t(
      "Keep this item out of the bins shown below.",
      "Non mettete questo rifiuto nei bidoni indicati qui sotto.",
      "Dieser Abfall gehört nicht in die unten gezeigten Tonnen."
    ),
    contact: t("Ask Gianni", "Chiedete a Gianni", "Gianni fragen"),
    yes: t("Yes", "Sì", "Ja"),
    no: t("No", "No", "Nein"),
    checkout: t("At check-out", "Al check-out", "Bei der Abreise"),
    leftovers: t(
      "Tie up any remaining food waste in compostable bags and leave them in the outdoor organic bin.",
      "Chiudete l’organico rimasto in sacchetti compostabili e lasciateli nel bidone esterno dell’organico.",
      "Verschließen Sie den restlichen Bioabfall in kompostierbaren Beuteln und legen Sie diese in die Biotonne draußen."
    ),
    special: t("Nappies, diapers & incontinence products", "Pannolini e pannoloni", "Windeln und Inkontinenzprodukte"),
    specialNote: t(
      "These need a separate collection on request. Please contact Gianni instead of using the household bins.",
      "Non vanno nei bidoni di casa. La raccolta è dedicata e su richiesta. Contattate Gianni per organizzarla.",
      "Bitte nicht in die Hausmülltonnen werfen. Wenden Sie sich für die separate Abholung an Gianni."
    ),

    // The Italian labels and colors match the bin guide in the villa.
    bins: {
      organic: {
        name: t("Organic waste", "Organico", "Bioabfall"),
        label: "Organico",
        putOut: bin,
        yes: t(
          "Raw and cooked food scraps, fish, meat, bones, coffee grounds, tea bags, tissues, paper napkins and greasy paper, compostable cutlery, dishes and bags, corks and cold ash.",
          "Avanzi di cucina cotti e crudi, pesce, carne, ossa, fondi di caffè, filtri di tè, fazzoletti e tovaglioli di carta anche unti, carta unta, posate, stoviglie e sacchetti compostabili, tappi di sughero e cenere fredda.",
          "Rohe und gekochte Speisereste, Fisch, Fleisch, Knochen, Kaffeesatz, Teebeutel, Papiertaschentücher, Servietten und fettiges Papier, kompostierbares Besteck und Geschirr, kompostierbare Beutel, Korken und kalte Asche."
        ),
        no: t(
          "Wet wipes, cigarette butts and non-compostable plastic bags.",
          "Salviette umidificate, mozziconi di sigaretta e sacchetti di plastica non compostabili.",
          "Feuchttücher, Zigarettenstummel und nicht kompostierbare Plastiktüten."
        ),
      },
      mixed: {
        name: t("Mixed packaging", "Multimateriale", "Verpackungen"),
        label: "Multimateriale",
        putOut: bag,
        yes: t(
          "Plastic bottles, detergent and shampoo bottles, cans, metal tins, metal and plastic caps, drink cartons (Tetra Pak), aluminium foil, plastic bags, disposable plastic plates and cups, tubes, plastic and polystyrene trays.",
          "Bottiglie di plastica, flaconi di detersivo e shampoo, lattine, barattoli di metallo, tappi di metallo o plastica, Tetra Pak, carta stagnola, buste di plastica, piatti e bicchieri di plastica monouso, tubetti, vaschette di plastica o polistirolo.",
          "Plastikflaschen, Waschmittel- und Shampooflaschen, Dosen, Deckel und Verschlüsse aus Metall oder Kunststoff, Getränkekartons (Tetra Pak), Alufolie, Plastiktüten, Einwegteller und -becher aus Plastik, Tuben, Kunststoff- und Styroporschalen."
        ),
        no: t(
          "Objects that aren’t packaging, biodegradable or compostable plastic.",
          "Oggetti che non sono imballaggi, plastica biodegradabile o compostabile.",
          "Gegenstände, die keine Verpackung sind, biologisch abbaubare oder kompostierbare Kunststoffe."
        ),
      },
      paper: {
        name: t("Paper & cardboard", "Carta", "Papier und Pappe"),
        label: "Carta",
        putOut: bin,
        yes: t(
          "Scrap paper, newspapers, books, notebooks, paper bags, cardboard packaging and pizza boxes. Please flatten all packaging.",
          "Carta straccia, giornali, libri, quaderni, sacchetti di carta, imballaggi di cartone e cartoni per pizza. Schiacciate sempre gli imballaggi.",
          "Altpapier, Zeitungen, Bücher, Hefte, Papiertüten, Kartonverpackungen und Pizzakartons. Bitte alle Verpackungen flach drücken."
        ),
        no: t(
          "Plastic-coated paper, baking paper, greaseproof paper, aluminium foil or drink cartons (Tetra Pak).",
          "Carta plastificata, carta da forno, carta oleata, carta stagnola e Tetra Pak.",
          "Kunststoffbeschichtetes Papier, Backpapier, Butterbrotpapier, Alufolie und Getränkekartons (Tetra Pak)."
        ),
      },
      glass: {
        name: t("Glass", "Vetro", "Glas"),
        label: "Vetro",
        putOut: t("Outdoor glass bin", "Bidone esterno", "Glastonne draußen"),
        yes: t("Glass bottles, jars, flasks and glass containers.", "Bottiglie, vasetti, fiaschi e barattoli di vetro.", "Glasflaschen, Einmachgläser, Glasflakons und Glasbehälter."),
        no: t(
          "Drinking glasses, crystal, ceramics, porcelain, light bulbs, fluorescent tubes, mirrors, demijohns or Pyrex dishes.",
          "Bicchieri, cristallo, ceramica, porcellana, lampadine, tubi al neon, specchi, damigiane e pirofile in Pyrex.",
          "Trinkgläser, Kristallglas, Keramik, Porzellan, Glühlampen, Leuchtstoffröhren, Spiegel, Glasballons und Pyrex-Formen."
        ),
        note: t(
          "Remove lids and caps. Plastic and metal go with mixed packaging, cork with organic waste.",
          "Togliete tappi e coperchi. Plastica e metallo nel multimateriale, sughero nell’organico.",
          "Deckel und Verschlüsse abnehmen. Kunststoff und Metall kommen zu den Verpackungen, Kork zum Bioabfall."
        ),
      },
      residual: {
        name: t("Non-recyclables", "Non riciclabile", "Restmüll"),
        label: "Non riciclabile",
        putOut: t("Keep indoors", "Solo in casa", "Bleibt im Haus"),
        yes: t(
          "Plastic-coated paper, CDs, DVDs, VHS tapes, ceramics, porcelain, crystal, cosmetics, cotton buds, small rigid plastic objects, razor blades, adhesive tape, pens, toothbrushes, sponges, cigarette butts, plastic and metal cutlery.",
          "Carta plastificata, CD, DVD, VHS, ceramica, porcellana, cristallo, cosmetici, cotton fioc, piccoli oggetti di plastica rigida, lamette da barba, nastro adesivo, penne, spazzolini, spugne, mozziconi di sigaretta, posate di plastica o metallo.",
          "Kunststoffbeschichtetes Papier, CDs, DVDs, VHS-Kassetten, Keramik, Porzellan, Kristallglas, Kosmetik, Wattestäbchen, kleine Hartplastikgegenstände, Rasierklingen, Klebeband, Stifte, Zahnbürsten, Schwämme, Zigarettenstummel, Plastik- und Metallbesteck."
        ),
        no: t("Anything that belongs in the other bins.", "Tutto ciò che si può differenziare.", "Alles, was in die anderen Tonnen gehört."),
      },
    },
  };
}
