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

    waste: {
      title: t("Trash & recycling", "Raccolta differenziata", "Mülltrennung"),
      subtitle: t("Bins & collection days", "Contenitori e giorni di raccolta", "Tonnen und Abholtage"),
      service: "Capannori · ASCIT",
      bin: t("Bin", "Rifiuto", "Abfallart"),
      day: t("Pickup day", "Giorno di ritiro", "Abholtag"),
      // Each row is the translated description, Italian bin label and pickup day.
      // Replace pending with e.g. t("Monday", "Lunedì", "Montag") when confirmed.
      bins: [
        [t("Organic", "Organico", "Bioabfall"), "Organico", pending],
        [t("Paper", "Carta", "Papier"), "Carta", pending],
        [t("Plastic & cans", "Plastica e lattine", "Kunststoff und Dosen"), "Multimateriale", pending],
        [t("Glass", "Vetro", "Glas"), "Vetro", pending],
        [t("Residual", "Indifferenziato", "Restmüll"), "Indifferenziato", pending],
      ],
      dropOff: [t("Where to leave the bins", "Dove lasciare i contenitori", "Abstellort der Tonnen"), pending],
    },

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
        t("Take out the trash and recycling.", "Portate fuori i rifiuti già separati.", "Bringen Sie den getrennten Müll hinaus."),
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
