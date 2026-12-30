// The guide and print card read their text from here. No build step.
// Everything here is public. Keep personal details and private access instructions out.
// Use a plain string for shared values, or t("English", "Italiano", "Deutsch", "Français", "Español").
function guideContent(language) {
  const t = (en, it, de, fr, es) => ({ en, it, de, fr, es })[language];
  const pending = "[TBD]";

  const property = {
    name: "Villa Gabi",
    address: "Via Vecchia Pesciatina 57/F, 55012 Capannori (LU), " + t("Italy", "Italia", "Italien", "Italie", "Italia"),
    maps: "https://maps.google.com/?q=Via+Vecchia+Pesciatina+57%2FF,+55012+Capannori+LU,+Italy",
    phone: "+39 353 435 1383",
    email: "villagabilucca@gmail.com",
    registration: "CIN IT046007C2BRXEY43M · CIR 046007LTN0792",
    // The print QR in assets/guide-qr.svg encodes this exact URL.
    url: "https://albertoguiggiani.github.io/villa-gabi/",
  };

  const waste = recyclingContent(t);
  return {
    property,
    languages: { en: "English", it: "Italiano", de: "Deutsch", fr: "Français", es: "Español" },
    language: t("Language", "Lingua", "Sprache", "Langue", "Idioma"),
    title: t("Guest guide", "Guida per gli ospiti", "Gästeführer", "Guide de séjour", "Guía para huéspedes"),
    welcome: t("Welcome to", "Benvenuti a", "Willkommen in der", "Bienvenue à la", "Bienvenidos a"),
    location: t(
      "Capannori, Lucca · Tuscany",
      "Capannori, Lucca · Toscana",
      "Capannori, Lucca · Toskana",
      "Capannori, Lucca · Toscane",
      "Capannori, Lucca · Toscana"
    ),
    actions: t("Quick actions", "Azioni rapide", "Schnellzugriff", "Accès rapide", "Accesos rápidos"),
    whatsapp: "WhatsApp",
    message: t(
      "Contact us on WhatsApp",
      "Contattateci su WhatsApp",
      "Schreiben Sie uns per WhatsApp",
      "Écrivez-nous sur WhatsApp",
      "Escríbannos por WhatsApp"
    ),
    call: t("Call", "Chiama", "Anrufen", "Appeler", "Llamar"),
    directions: t("Directions", "Indicazioni", "Anfahrt", "Itinéraire", "Cómo llegar"),
    maps: "Google Maps",
    stay: t("Your stay", "Il soggiorno", "Ihr Aufenthalt", "Votre séjour", "Su estancia"),
    contact: t("Contact us", "Contatti", "Kontakt", "Nous contacter", "Contacto"),
    back: t("Back to top", "Torna su", "Nach oben", "Haut de page", "Volver arriba"),

    wifi: {
      title: t("Wi-Fi", "Wi-Fi", "WLAN", "Wi-Fi", "Wi-Fi"),
      provider: "Starlink",
      network: "VillaGabi",
      networkLabel: t("Network", "Rete", "Netzwerk", "Réseau", "Red"),
      instructions: t(
        "Scan the Wi-Fi QR code on the printed guide in the villa to connect. The password is printed there too.",
        "Per connettervi, scansionate il codice QR del Wi-Fi sulla guida stampata in villa. Lì trovate anche la password.",
        "Scannen Sie den WLAN-QR-Code auf dem gedruckten Infoblatt in der Villa. Dort finden Sie auch das Passwort.",
        "Pour vous connecter, scannez le code QR du Wi-Fi sur la fiche imprimée dans la villa. Le mot de passe y figure aussi.",
        "Para conectarse, escaneen el código QR del Wi-Fi en la hoja impresa de la villa. Allí también encontrarán la contraseña."
      ),
      copy: t(
        "Copy network name",
        "Copia nome della rete",
        "Netzwerknamen kopieren",
        "Copier le nom du réseau",
        "Copiar el nombre de la red"
      ),
      copied: t("Copied", "Copiato", "Kopiert", "Nom copié", "Nombre copiado"),
      manual: t(
        "Select the network name and copy it manually.",
        "Selezionate il nome della rete e copiatelo manualmente.",
        "Bitte den Netzwerknamen markieren und manuell kopieren.",
        "Sélectionnez le nom du réseau et copiez-le manuellement.",
        "Seleccionen el nombre de la red y cópienlo manualmente."
      ),
      help: t("Need help?", "Serve aiuto?", "Fragen?", "Besoin d’aide ?", "¿Necesitan ayuda?"),
      close: t("Close", "Chiudi", "Schließen", "Fermer", "Cerrar"),
    },

    house: {
      title: t("House essentials", "La casa", "Rund ums Haus", "La maison", "La casa"),
      subtitle: t(
        "Water, climate & appliances",
        "Acqua, clima ed elettrodomestici",
        "Wasser, Raumklima und Geräte",
        "Eau, climatisation et équipements",
        "Agua, climatización y electrodomésticos"
      ),
      water: t("Drinking water", "Acqua potabile", "Trinkwasser", "Eau potable", "Agua potable"),
      indoors: t(
        "Indoor tap water is safe to drink.",
        "L’acqua dei rubinetti interni è potabile.",
        "Das Leitungswasser im Haus ist trinkbar.",
        "L’eau des robinets à l’intérieur de la maison est potable.",
        "El agua de los grifos del interior de la casa es potable."
      ),
      outdoors: t(
        "Water from outdoor and garden taps is not potable. Please don’t drink it.",
        "L’acqua dei rubinetti esterni e del giardino non è potabile. Non bevetela.",
        "Das Wasser aus den Außen- und Gartenhähnen ist kein Trinkwasser. Bitte nicht trinken.",
        "L’eau des robinets extérieurs, y compris ceux du jardin, n’est pas potable. Ne la buvez pas.",
        "El agua de los grifos exteriores, incluidos los del jardín, no es potable. No la beban."
      ),
      instructions: [
        [t(
          "Air conditioning & heating",
          "Climatizzazione e riscaldamento",
          "Klimaanlage und Heizung",
          "Climatisation et chauffage",
          "Aire acondicionado y calefacción"
        ), pending],
        [t(
          "Kitchen & appliances",
          "Cucina ed elettrodomestici",
          "Küche und Geräte",
          "Cuisine et électroménager",
          "Cocina y electrodomésticos"
        ), pending],
        [t(
          "Electrical panel & main switches",
          "Quadro elettrico e interruttori generali",
          "Sicherungskasten und Hauptschalter",
          "Tableau électrique et interrupteurs principaux",
          "Cuadro eléctrico e interruptores generales"
        ), pending],
      ],
    },

    pool: {
      title: t("Pool & garden", "Piscina e giardino", "Pool und Garten", "Piscine et jardin", "Piscina y jardín"),
      subtitle: t(
        "Pool rules, towels & outdoor dining",
        "Regole, teli e pasti all’aperto",
        "Baderegeln, Handtücher und Grill",
        "Règles de la piscine, serviettes et repas en plein air",
        "Normas de la piscina, toallas y comidas al aire libre"
      ),
      rules: [
        t(
          "Always supervise children around the pool.",
          "Sorvegliate sempre i bambini in piscina e nei dintorni.",
          "Beaufsichtigen Sie Kinder am und im Pool jederzeit.",
          "Surveillez toujours les enfants dans la piscine et à proximité.",
          "Vigilen siempre a los niños dentro y alrededor de la piscina."
        ),
        t(
          "Please shower before swimming.",
          "Fate la doccia prima di entrare in acqua.",
          "Bitte duschen Sie vor dem Baden.",
          "Merci de vous doucher avant la baignade.",
          "Dúchense antes de entrar en la piscina."
        ),
        t(
          "Keep glass away from the pool.",
          "Non portate oggetti di vetro a bordo piscina.",
          "Bitte kein Glas am Pool.",
          "N’apportez aucun objet en verre au bord de la piscine.",
          "No lleven objetos de vidrio a la zona de la piscina."
        ),
      ],
      instructions: [
        [t("Pool hours", "Orari della piscina", "Öffnungszeiten des Pools", "Horaires de la piscine", "Horario de la piscina"), pending],
        [t("Pool towels", "Teli da piscina", "Poolhandtücher", "Serviettes de piscine", "Toallas de piscina"), pending],
        [t(
          "Outdoor dining, BBQ & garden",
          "Pasti all’aperto, barbecue e giardino",
          "Essen im Freien, Grill und Garten",
          "Repas en plein air, barbecue et jardin",
          "Comidas al aire libre, barbacoa y jardín"
        ), pending],
      ],
    },

    waste,

    arrival: {
      title: t("Check-in & check-out", "Check-in e check-out", "An- und Abreise", "Arrivée et départ", "Llegada y salida"),
      subtitle: t(
        "Arrival times & departure checklist",
        "Orari e promemoria per la partenza",
        "Zeiten und Checkliste zur Abreise",
        "Horaires et préparatifs de départ",
        "Horarios y tareas antes de salir"
      ),
      times: [
        [t("Check-in", "Check-in", "Anreise", "Arrivée", "Llegada"), pending],
        [t("Check-out", "Check-out", "Abreise", "Départ", "Salida"), pending],
      ],
      id: t(
        "Please have an ID ready for each guest. To meet Italian identification requirements, we check everyone’s ID in person at check-in.",
        "Tenete a portata di mano un documento per ogni ospite. Al check-in verifichiamo di persona l’identità di tutti, come previsto dalla normativa italiana.",
        "Bitte halten Sie für jeden Gast einen Ausweis bereit. Zur Erfüllung der italienischen Meldepflicht prüfen wir die Ausweise beim Check-in persönlich.",
        "Préparez une pièce d’identité pour chaque personne. Conformément à la réglementation italienne, nous vérifions l’identité de chacun en personne à l’arrivée.",
        "Tengan a mano un documento de identidad de cada huésped. Para cumplir la normativa italiana, verificamos en persona la identidad de todos a la llegada."
      ),
      before: t("Before you leave", "Prima di partire", "Vor der Abreise", "Avant de partir", "Antes de salir"),
      checklist: [
        waste.leftovers,
        t(
          "Turn off the AC and lights.",
          "Spegnete il climatizzatore e le luci.",
          "Schalten Sie Klimaanlage und Licht aus.",
          "Éteignez la climatisation et les lumières.",
          "Apaguen el aire acondicionado y las luces."
        ),
        t(
          "Close all windows and doors.",
          "Chiudete tutte le finestre e le porte.",
          "Schließen Sie alle Fenster und Türen.",
          "Fermez toutes les fenêtres et les portes.",
          "Cierren todas las ventanas y puertas."
        ),
        t("Return the keys", "Riconsegnate le chiavi", "Schlüsselrückgabe", "Remettez les clés", "Devuelvan las llaves") + " · " + pending,
      ],
    },

    local: {
      title: t("Explore the area", "Nei dintorni", "Die Umgebung", "Aux alentours", "Por la zona"),
      subtitle: t(
        "Local shops, restaurants & day trips",
        "Negozi, ristoranti e gite",
        "Einkaufen, Essen und Ausflüge",
        "Commerces, restaurants et excursions",
        "Tiendas, restaurantes y excursiones"
      ),
      nearby: t("Everyday essentials", "Servizi vicini", "In der Nähe", "Commerces et services", "Servicios cercanos"),
      food: t(
        "Where to eat & drink",
        "Dove mangiare e bere",
        "Essen und Trinken",
        "Où manger et boire un verre",
        "Dónde comer y tomar algo"
      ),
      trips: t("Day trips", "Gite in giornata", "Tagesausflüge", "Excursions à la journée", "Excursiones de un día"),
      // Each entry is [label, recommendation, Google Maps search or full Maps URL].
      // Until confirmed, these are area searches, not claims about the nearest venue.
      shops: [
        [t("Supermarket", "Supermercato", "Supermarkt", "Supermarché", "Supermercado"), pending, "Supermercato Capannori LU"],
        [t("Bakery", "Panificio", "Bäckerei", "Boulangerie", "Panadería"), pending, "Panificio Capannori LU"],
        [t("Pharmacy", "Farmacia", "Apotheke", "Pharmacie", "Farmacia"), pending, "Farmacia Capannori LU"],
      ],
      dining: [
        [t("Restaurants", "Ristoranti", "Restaurants", "Restaurants", "Restaurantes"), pending, "Ristoranti Capannori LU"],
        [t("Pizzerias", "Pizzerie", "Pizzerien", "Pizzerias", "Pizzerías"), pending, "Pizzerie Capannori LU"],
        [t("Gelato", "Gelaterie", "Eisdielen", "Glaciers", "Heladerías"), pending, "Gelaterie Capannori LU"],
        [t("Wineries", "Cantine", "Weingüter", "Domaines viticoles", "Bodegas"), pending, "Cantine Montecarlo LU"],
      ],
      destinations: [
        [t(
          "Lucca historic center",
          "Centro storico di Lucca",
          "Altstadt von Lucca",
          "Centre historique de Lucques",
          "Centro histórico de Lucca"
        ), t("About 15 min", "Circa 15 min", "Ca. 15 Min.", "Environ 15 min", "Unos 15 min"), "Centro storico Lucca"],
        [t("Pisa", "Pisa", "Pisa", "Pise", "Pisa"), "", "Piazza dei Miracoli Pisa"],
        [t(
          "Montecarlo wine hills",
          "Colline di Montecarlo",
          "Weinhügel von Montecarlo",
          "Vignobles de Montecarlo",
          "Viñedos de Montecarlo"
        ), "", "Montecarlo LU Toscana"],
        [t(
          "Versilia beaches",
          "Spiagge della Versilia",
          "Strände der Versilia",
          "Plages de la Versilia",
          "Playas de la Versilia"
        ), "", "Spiaggia della Versilia Toscana"],
        [t("Florence", "Firenze", "Florenz", "Florence", "Florencia"), "", "Centro storico Firenze"],
      ],
    },

    emergency: {
      title: t("Emergencies", "Emergenze", "Notfälle", "Urgences", "Emergencias"),
      subtitle: t(
        "112, hospital & useful numbers",
        "112, ospedale e numeri utili",
        "112, Krankenhaus und Kontakte",
        "112, hôpital et numéros utiles",
        "112, hospital y teléfonos útiles"
      ),
      number: "112",
      service: t(
        "European emergency number",
        "Numero unico europeo di emergenza",
        "Europäischer Notruf",
        "Numéro d’urgence européen",
        "Número europeo de emergencias"
      ),
      help: t(
        "Police, ambulance or fire brigade",
        "Polizia, ambulanza o vigili del fuoco",
        "Polizei, Rettungsdienst oder Feuerwehr",
        "Police, ambulance ou pompiers",
        "Policía, ambulancia o bomberos"
      ),
      address: t("Your address", "Il vostro indirizzo", "Ihre Adresse", "Votre adresse", "Su dirección"),
      hospital: t(
        "Nearest hospital",
        "Ospedale più vicino",
        "Nächstes Krankenhaus",
        "Hôpital le plus proche",
        "Hospital más cercano"
      ),
      hospitalName: "Ospedale San Luca, Lucca",
      hospitalAddress: "Via Guglielmo Lippi Francesconi, 55100 Lucca",
    },

    print: {
      lines: {
        en: "Scan for the Villa Gabi Guest Guide",
        it: "Scansiona per la Guida",
        de: "Scannen für den Gästeführer",
        fr: "Scannez pour ouvrir le guide",
        es: "Escaneen para abrir la guía",
      },
      button: t("Print", "Stampa", "Drucken", "Imprimer", "Imprimir"),
    },
  };
}

// These are the collections guests handle at Villa Gabi. Use Italian local time.
// Weekdays run from 1 (Monday) to 7 (Sunday). Only put guest pickups in schedule.
function recyclingContent(t) {
  const evening = 20;
  const deadline = 6;
  const clock = hour => String(hour).padStart(2, "0") + ":00";
  const bag = t("Bag only", "Solo sacco", "Nur den Sack", "Sac seul", "Solo la bolsa");
  const bin = t("Whole bin", "Bidone intero", "Ganze Tonne", "Bac entier", "Cubo entero");
  return {
    title: t("Trash & recycling", "Raccolta differenziata", "Mülltrennung", "Tri des déchets", "Residuos y reciclaje"),
    service: "Capannori · ASCIT",
    guide: t("Back to the guide", "Torna alla guida", "Zurück zum Gästeführer", "Retour au guide", "Volver a la guía"),
    sorting: t("Sorting", "Come separare", "Abfall sortieren", "Tri", "Cómo separar"),
    matches: count => t(
      `Matching categories: ${count}`,
      `Categorie trovate: ${count}`,
      `Passende Kategorien: ${count}`,
      `Catégories trouvées : ${count}`,
      `Categorías encontradas: ${count}`
    ),
    days: t("Collection days", "Giorni di raccolta", "Abholtage", "Jours de collecte", "Días de recogida"),
    day: t("Day", "Giorno", "Tag", "Jour", "Día"),
    material: t("Waste", "Rifiuti", "Abfallart", "Déchets", "Residuos"),
    how: t("Put out", "Da esporre", "Bereitstellen", "À sortir", "Qué sacar"),
    next: t("Next", "Prossimo ritiro", "Als Nächstes", "À venir", "Próxima"),
    deadline,
    nextBy: day => t(
      `By ${day} at ${clock(deadline)}`,
      `Entro le ${clock(deadline)} di ${day.toLowerCase()}`,
      `Bis ${day}, ${clock(deadline)} Uhr`,
      `${day} avant ${clock(deadline)}`,
      `${day}, hasta las ${clock(deadline)}`
    ),
    schedule: [
      [1, t("Monday", "Lunedì", "Montag", "Lundi", "Lunes"), "mixed"],
      [2, t("Tuesday", "Martedì", "Dienstag", "Mardi", "Martes"), "organic"],
      [4, t("Thursday", "Giovedì", "Donnerstag", "Jeudi", "Jueves"), "paper"],
      [6, t("Saturday", "Sabato", "Samstag", "Samedi", "Sábado"), "organic"],
    ],
    timing: t(
      `Put waste out after ${clock(evening)} the evening before or by ${clock(deadline)} on collection day.`,
      `Esponete i rifiuti dopo le ${clock(evening)} della sera prima o entro le ${clock(deadline)} del giorno di raccolta.`,
      `Stellen Sie den Abfall am Vorabend nach ${clock(evening)} Uhr oder am Abholtag bis ${clock(deadline)} Uhr bereit.`,
      `Sortez les déchets la veille après ${clock(evening)} ou le jour de la collecte au plus tard à ${clock(deadline)}.`,
      `Saquen los residuos la víspera después de las ${clock(evening)} o, como muy tarde, a las ${clock(deadline)} del día de recogida.`
    ),
    returnBins: t(
      "Please bring emptied bins back onto the property.",
      "Dopo lo svuotamento riportate i bidoni all’interno della proprietà.",
      "Bitte holen Sie die leeren Tonnen wieder aufs Grundstück.",
      "Une fois les bacs vidés, merci de les rapporter à la villa.",
      "Una vez vacíos, vuelvan a llevar los cubos a la villa."
    ),
    hosts: t(
      "Put glass in the outdoor glass bin and keep non-recyclables in the kitchen bins. We’ll take care of collection for both.",
      "Mettete il vetro nel bidone esterno dedicato e lasciate il non riciclabile nei cestini in cucina. Al ritiro di entrambi pensiamo noi.",
      "Glas kommt in die Glastonne draußen, Restmüll bleibt in den Eimern in der Küche. Um die Abholung von beidem kümmern wir uns.",
      "Déposez le verre dans le bac à verre à l’extérieur et laissez les déchets non recyclables dans les poubelles de la cuisine. Nous nous occupons de la collecte des deux.",
      "Depositen el vidrio en su contenedor exterior y dejen los residuos no reciclables en los cubos de la cocina. Nosotros nos encargamos de recoger ambos."
    ),
    where: t("Collection point", "Punto di raccolta", "Abholstelle", "Point de collecte", "Punto de recogida"),
    location: t(
      "At the top of the private lane",
      "In cima alla strada privata",
      "Am oberen Ende der Privatstraße",
      "En haut du chemin privé",
      "En la parte alta del camino privado"
    ),
    landmark: t(
      "Leave bags or bins by the low wall shown here. Please don’t leave them at the villa gate.",
      "Lasciate sacchi o bidoni accanto al muretto nella foto. Non lasciateli davanti al cancello della villa.",
      "Stellen Sie Säcke oder Tonnen an die niedrige Mauer im Bild. Bitte nichts vor das Tor der Villa stellen.",
      "Déposez les sacs ou les bacs le long du muret visible sur la photo. Ne les laissez pas devant le portail de la villa.",
      "Dejen las bolsas o los cubos junto al muro bajo que aparece en la foto. No los dejen frente al portón de la villa."
    ),
    photo: t(
      "The collection spot by the low wall, to the left of the white utility cabinets.",
      "Il punto di raccolta accanto al muretto, a sinistra degli armadietti bianchi.",
      "Abholstelle an der niedrigen Mauer links von den weißen Versorgungskästen.",
      "Le point de collecte se trouve le long du muret, à gauche des coffrets blancs.",
      "Punto de recogida junto al muro bajo, a la izquierda de los armarios blancos de suministros."
    ),
    enlarge: t("Enlarge photo", "Ingrandisci la foto", "Bild vergrößern", "Agrandir la photo", "Ampliar la foto"),
    sort: t("What goes where?", "Dove si butta?", "Was gehört wohin?", "Dans quel bac ?", "¿Dónde va cada cosa?"),
    kitchen: t(
      "In the kitchen cupboard there are two bins for food waste and two for non-recyclables.",
      "Nel mobile della cucina trovate due bidoni per l’organico e due per il non riciclabile.",
      "Im Küchenschrank stehen zwei Eimer für Bioabfall und zwei für Restmüll.",
      "Dans le placard de la cuisine, vous trouverez deux poubelles pour les biodéchets et deux pour les déchets non recyclables.",
      "En el armario de la cocina hay dos cubos para residuos orgánicos y dos para los no reciclables."
    ),
    outside: t(
      "Outside you’ll find bins for glass, mixed packaging, paper and food waste.",
      "All’esterno trovate i bidoni per vetro, multimateriale, carta e organico.",
      "Draußen stehen die Tonnen für Glas, Verpackungen, Papier und Bioabfall.",
      "À l’extérieur, vous trouverez des bacs pour le verre, les emballages, le papier et les biodéchets.",
      "Fuera hay contenedores para el vidrio, los envases, el papel y los residuos orgánicos."
    ),
    junker: {
      title: t("Junker app", "App Junker", "Junker-App", "Appli Junker", "App Junker"),
      tip: t(
        "Select Capannori, then scan a barcode or search by name to find the right bin.",
        "Scegliete Capannori. Per trovare il bidone giusto, scansionate il codice a barre o cercate il prodotto per nome.",
        "Wählen Sie Capannori. Per Barcode-Scan oder Produktsuche finden Sie die richtige Tonne.",
        "Choisissez Capannori. Pour trouver le bon bac, scannez le code-barres ou cherchez le produit par son nom.",
        "Elijan Capannori. Para encontrar el contenedor adecuado, escaneen el código de barras o busquen por nombre."
      ),
      stores: [
        ["App Store", "https://apps.apple.com/app/id982194860"],
        ["Google Play", "https://play.google.com/store/apps/details?id=it.giunko.junker"],
      ],
    },
    search: t("Find an item", "Cerca un rifiuto", "Abfall suchen", "Rechercher un déchet", "Buscar un residuo"),
    example: t(
      "Try “pizza” or “foil”",
      "Es. pizza o stagnola",
      "Z. B. Pizza oder Alufolie",
      "Ex. pizza ou aluminium",
      "Ej. pizza o aluminio"
    ),
    noResults: t(
      "No match in the guide.",
      "Nessun risultato nella guida.",
      "Kein Eintrag im Ratgeber.",
      "Aucun résultat dans le guide.",
      "No hay resultados en la guía."
    ),
    excluded: t(
      "Keep this item out of the bins shown below.",
      "Non mettete questo rifiuto nei bidoni indicati qui sotto.",
      "Dieser Abfall gehört nicht in die unten gezeigten Tonnen.",
      "Ne mettez pas ce déchet dans les bacs indiqués ci-dessous.",
      "No depositen este residuo en los contenedores que aparecen a continuación."
    ),
    yes: t("Yes", "Sì", "Ja", "Oui", "Sí"),
    no: t("No", "No", "Nein", "Non", "No"),
    checkout: t("At check-out", "Al check-out", "Bei der Abreise", "Au départ", "Al salir"),
    leftovers: t(
      "Tie up any remaining food waste in compostable bags and leave them in the outdoor organic bin.",
      "Chiudete l’organico rimasto in sacchetti compostabili e lasciateli nel bidone esterno dell’organico.",
      "Verschließen Sie den restlichen Bioabfall in kompostierbaren Beuteln und legen Sie diese in die Biotonne draußen.",
      "Fermez bien les sacs compostables contenant les restes alimentaires et déposez-les dans le bac à biodéchets à l’extérieur.",
      "Cierren bien las bolsas compostables con los restos de comida y déjenlas en el contenedor exterior de residuos orgánicos."
    ),
    special: t(
      "Nappies, diapers & incontinence products",
      "Pannolini e pannoloni",
      "Windeln und Inkontinenzprodukte",
      "Couches et protections pour incontinence",
      "Pañales y productos para la incontinencia"
    ),
    specialNote: t(
      "Please keep these out of the household bins. We can arrange a separate collection on request.",
      "Non vanno nei bidoni di casa. Possiamo organizzare una raccolta dedicata su richiesta.",
      "Bitte nicht in die Hausmülltonnen werfen. Auf Anfrage organisieren wir eine separate Abholung.",
      "Ne les jetez pas dans les poubelles de la maison. Nous pouvons organiser une collecte séparée sur demande.",
      "No los tiren en los cubos de la casa. Podemos organizar una recogida aparte si nos lo piden."
    ),

    // The Italian labels and colors match the bin guide in the villa.
    bins: {
      organic: {
        name: t("Organic waste", "Organico", "Bioabfall", "Biodéchets", "Orgánicos"),
        label: "Organico",
        putOut: bin,
        yes: t(
          "Raw and cooked food scraps, fish, meat, bones, coffee grounds, tea bags, tissues, paper napkins and greasy paper, compostable cutlery, dishes and bags, corks and cold ash.",
          "Avanzi di cucina cotti e crudi, pesce, carne, ossa, fondi di caffè, filtri di tè, fazzoletti e tovaglioli di carta anche unti, carta unta, posate, stoviglie e sacchetti compostabili, tappi di sughero e cenere fredda.",
          "Rohe und gekochte Speisereste, Fisch, Fleisch, Knochen, Kaffeesatz, Teebeutel, Papiertaschentücher, Servietten und fettiges Papier, kompostierbares Besteck und Geschirr, kompostierbare Beutel, Korken und kalte Asche.",
          "Restes de repas crus ou cuits, poisson, viande, os, marc de café, sachets de thé, mouchoirs et serviettes en papier même gras, papier gras, couverts, vaisselle et sacs compostables, bouchons en liège et cendres froides.",
          "Restos de comida crudos o cocinados, pescado, carne, huesos, posos de café, bolsitas de té, pañuelos y servilletas de papel aunque tengan grasa, papel grasiento, cubiertos, vajilla y bolsas compostables, tapones de corcho y cenizas frías."
        ),
        no: t(
          "Wet wipes, cigarette butts and non-compostable plastic bags.",
          "Salviette umidificate, mozziconi di sigaretta e sacchetti di plastica non compostabili.",
          "Feuchttücher, Zigarettenstummel und nicht kompostierbare Plastiktüten.",
          "Lingettes humides, mégots de cigarette et sacs en plastique non compostables.",
          "Toallitas húmedas, colillas de cigarrillos y bolsas de plástico no compostables."
        ),
      },
      mixed: {
        name: t("Mixed packaging", "Multimateriale", "Verpackungen", "Emballages", "Envases"),
        label: "Multimateriale",
        putOut: bag,
        yes: t(
          "Plastic bottles, detergent and shampoo bottles, cans, metal tins, metal and plastic caps, drink cartons (Tetra Pak), aluminium foil, plastic bags, disposable plastic plates and cups, tubes, plastic and polystyrene trays.",
          "Bottiglie di plastica, flaconi di detersivo e shampoo, lattine, barattoli di metallo, tappi di metallo o plastica, Tetra Pak, carta stagnola, buste di plastica, piatti e bicchieri di plastica monouso, tubetti, vaschette di plastica o polistirolo.",
          "Plastikflaschen, Waschmittel- und Shampooflaschen, Dosen, Deckel und Verschlüsse aus Metall oder Kunststoff, Getränkekartons (Tetra Pak), Alufolie, Plastiktüten, Einwegteller und -becher aus Plastik, Tuben, Kunststoff- und Styroporschalen.",
          "Bouteilles en plastique, flacons de lessive ou de shampoing, canettes, boîtes de conserve, bouchons et couvercles en métal ou en plastique, briques alimentaires (Tetra Pak), papier aluminium, sacs en plastique, assiettes et gobelets en plastique jetables, tubes, barquettes en plastique ou en polystyrène.",
          "Botellas de plástico, envases de detergente o champú, latas de bebidas y conservas, tapas y tapones de metal o plástico, briks de leche o zumo (Tetra Pak), papel de aluminio, bolsas de plástico, platos y vasos de plástico desechables, tubos y bandejas de plástico o poliestireno."
        ),
        no: t(
          "Objects that aren’t packaging, biodegradable or compostable plastic.",
          "Oggetti che non sono imballaggi, plastica biodegradabile o compostabile.",
          "Gegenstände, die keine Verpackung sind, biologisch abbaubare oder kompostierbare Kunststoffe.",
          "Objets qui ne sont pas des emballages et plastiques biodégradables ou compostables.",
          "Objetos que no sean envases y plásticos biodegradables o compostables."
        ),
      },
      paper: {
        name: t("Paper & cardboard", "Carta", "Papier und Pappe", "Papier et carton", "Papel y cartón"),
        label: "Carta",
        putOut: bin,
        yes: t(
          "Scrap paper, newspapers, books, notebooks, paper bags, cardboard packaging and pizza boxes. Please flatten all packaging.",
          "Carta straccia, giornali, libri, quaderni, sacchetti di carta, imballaggi di cartone e cartoni per pizza. Schiacciate sempre gli imballaggi.",
          "Altpapier, Zeitungen, Bücher, Hefte, Papiertüten, Kartonverpackungen und Pizzakartons. Bitte alle Verpackungen flach drücken.",
          "Papier usagé, journaux, livres, cahiers, sacs en papier, emballages en carton et boîtes à pizza. Aplatissez tous les emballages.",
          "Papel usado, periódicos, libros, cuadernos, bolsas de papel, embalajes de cartón y cajas de pizza. Aplasten siempre los embalajes."
        ),
        no: t(
          "Plastic-coated paper, baking paper, greaseproof paper, aluminium foil or drink cartons (Tetra Pak).",
          "Carta plastificata, carta da forno, carta oleata, carta stagnola e Tetra Pak.",
          "Kunststoffbeschichtetes Papier, Backpapier, Butterbrotpapier, Alufolie und Getränkekartons (Tetra Pak).",
          "Papier plastifié, papier cuisson, papier ingraissable, papier aluminium et briques alimentaires (Tetra Pak).",
          "Papel plastificado, papel de horno, papel encerado, papel de aluminio y briks (Tetra Pak)."
        ),
      },
      glass: {
        name: t("Glass", "Vetro", "Glas", "Verre", "Vidrio"),
        label: "Vetro",
        putOut: t("Outdoor glass bin", "Bidone esterno", "Glastonne draußen", "Bac à verre extérieur", "Contenedor exterior"),
        yes: t(
          "Glass bottles, jars, flasks and glass containers.",
          "Bottiglie, vasetti, fiaschi e barattoli di vetro.",
          "Glasflaschen, Einmachgläser, Glasflakons und Glasbehälter.",
          "Bouteilles, pots, flacons et bocaux en verre.",
          "Botellas, tarros, frascos y otros recipientes de vidrio."
        ),
        no: t(
          "Drinking glasses, crystal, ceramics, porcelain, light bulbs, fluorescent tubes, mirrors, demijohns or Pyrex dishes.",
          "Bicchieri, cristallo, ceramica, porcellana, lampadine, tubi al neon, specchi, damigiane e pirofile in Pyrex.",
          "Trinkgläser, Kristallglas, Keramik, Porzellan, Glühlampen, Leuchtstoffröhren, Spiegel, Glasballons und Pyrex-Formen.",
          "Verres à boire, cristal, céramique, porcelaine, ampoules, tubes fluorescents, miroirs, dames-jeannes et plats en Pyrex.",
          "Vasos, copas, cristal, cerámica, porcelana, bombillas, tubos fluorescentes, espejos, damajuanas y fuentes de Pyrex."
        ),
        note: t(
          "Remove lids and caps. Plastic and metal go with mixed packaging, cork with organic waste.",
          "Togliete tappi e coperchi. Plastica e metallo nel multimateriale, sughero nell’organico.",
          "Deckel und Verschlüsse abnehmen. Kunststoff und Metall kommen zu den Verpackungen, Kork zum Bioabfall.",
          "Retirez les bouchons et les couvercles. Mettez ceux en plastique ou en métal avec les emballages et ceux en liège avec les biodéchets.",
          "Retiren las tapas y los tapones. Los de plástico o metal van con los envases y los de corcho con los residuos orgánicos."
        ),
      },
      residual: {
        name: t("Non-recyclables", "Non riciclabile", "Restmüll", "Non recyclables", "No reciclables"),
        label: "Non riciclabile",
        putOut: t("Keep indoors", "Solo in casa", "Bleibt im Haus", "Dans la maison", "Dentro de casa"),
        yes: t(
          "Plastic-coated paper, CDs, DVDs, VHS tapes, ceramics, porcelain, crystal, cosmetics, cotton buds, small rigid plastic objects, razor blades, adhesive tape, pens, toothbrushes, sponges, cigarette butts, plastic and metal cutlery.",
          "Carta plastificata, CD, DVD, VHS, ceramica, porcellana, cristallo, cosmetici, cotton fioc, piccoli oggetti di plastica rigida, lamette da barba, nastro adesivo, penne, spazzolini, spugne, mozziconi di sigaretta, posate di plastica o metallo.",
          "Kunststoffbeschichtetes Papier, CDs, DVDs, VHS-Kassetten, Keramik, Porzellan, Kristallglas, Kosmetik, Wattestäbchen, kleine Hartplastikgegenstände, Rasierklingen, Klebeband, Stifte, Zahnbürsten, Schwämme, Zigarettenstummel, Plastik- und Metallbesteck.",
          "Papier plastifié, CD, DVD, cassettes VHS, céramique, porcelaine, cristal, cosmétiques, cotons-tiges, petits objets en plastique rigide, lames de rasoir, ruban adhésif, stylos, brosses à dents, éponges, mégots de cigarette et couverts en plastique ou en métal.",
          "Papel plastificado, CD, DVD, cintas VHS, cerámica, porcelana, cristal, cosméticos, bastoncillos de algodón, objetos pequeños de plástico rígido, cuchillas de afeitar, cinta adhesiva, bolígrafos, cepillos de dientes, esponjas, colillas de cigarrillos y cubiertos de plástico o metal."
        ),
        no: t(
          "Anything that belongs in the other bins.",
          "Tutto ciò che si può differenziare.",
          "Alles, was in die anderen Tonnen gehört.",
          "Tout ce qui va dans les autres bacs.",
          "Todo lo que corresponda a los demás contenedores."
        ),
      },
    },
  };
}
