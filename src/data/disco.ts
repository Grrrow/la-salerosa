// Contenido de la web del disco «La Salerosa».
// Todo lo editable está aquí para poder pasarlo a Storyblok más adelante.

// Las 15 obras del disco, en el orden del libreto
export const tracks = [
	{ t: "La Macarena", es: "Canción española", en: "Spanish song", by: "Mariano Pina" },
	{ t: "La Salerosa", es: "Canción española", en: "Spanish song", by: "Manuel Cano y Cueto y Manuel del Palacio" },
	{ t: "Soledad", es: "Bolero", en: "Bolero", by: "Antonio Hurtado" },
	{ t: "El tres por ciento", es: "Habanera", en: "Habanera", by: "Eduardo Vidal Valenciano" },
	{ t: "La hamaca", es: "Habanera", en: "Habanera", by: "" },
	{ t: "¿Te acuerdas?", es: "Canción española", en: "Spanish song", by: "Eusebio Blasco" },
	{ t: "Me acuerdo", es: "Canción española", en: "Spanish song", by: "Eusebio Blasco" },
	{ t: "La pajarita", es: "Canción española", en: "Spanish song", by: "Eusebio Blasco" },
	{ t: "El mareíto", es: "Canción española", en: "Spanish song", by: "Eusebio Blasco" },
	{ t: "La huevera de Fuencarral", es: "Canción española", en: "Spanish song", by: "Ramón de Valladares y Saavedra" },
	{ t: "El torero Rozicler", es: "Canción andaluza", en: "Andalusian song", by: "Ramón de Valladares y Saavedra" },
	{ t: "Nueva rondalla aragonesa", es: "Jota · «Entre bobos anda el juego»", en: "Jota · «Entre bobos anda el juego»", by: "" },
	{ t: "Ojos negros y ojos azules", es: "Jota estudiantina · Carnaval de 1862", en: "Student jota · 1862 Carnival", by: "" },
	{ t: "Malagueña", es: "Romanza · «Nadie se muere hasta que Dios quiere»", en: "Romanza · «Nadie se muere hasta que Dios quiere»", by: "Narciso Serra", zarzuela: true },
	{ t: "Fugaz ventura", es: "Romanza · «El estudiante de Salamanca»", en: "Romanza · «El estudiante de Salamanca»", by: "Luis Rivera", zarzuela: true },
];

export const songs = tracks.map((x) => x.t);

// Spotify: cuando el álbum tenga ID, ponerlo en PUBLIC_SPOTIFY_ALBUM_ID.
// Mientras tanto se muestra el single «Soledad».
export const spotifyEmbed = import.meta.env.PUBLIC_SPOTIFY_ALBUM_ID
	? `https://open.spotify.com/embed/album/${import.meta.env.PUBLIC_SPOTIFY_ALBUM_ID}`
	: "https://open.spotify.com/embed/track/20hmJoNcYDmd3Y0RjTyREB";

// Plataformas (por ahora, enlaces del single «Soledad»; cambiar a los del álbum el 15 de enero)
export const platforms = [
	{ name: "Spotify", url: "https://open.spotify.com/track/20hmJoNcYDmd3Y0RjTyREB" },
	{ name: "Apple Music", url: "https://music.apple.com/es/album/soledad-bolero/6823244464?i=6823244468" },
	{ name: "YouTube", url: "https://www.youtube.com/watch?v=kUyPsEXSTcQ" },
	{ name: "Tidal", url: "https://tidal.com/album/570152733" },
	{ name: "Qobuz", url: "https://www.qobuz.com/es-es/album/soledad-bolero-mar-moran-aurelio-viribay/q5l7oey01is4h" },
	{ name: "Deezer", url: "https://www.deezer.com/album/1122385702" },
];

// Conciertos 2027. url: enlace de entradas (vacío = sin enlace todavía).
export const concerts = [
	{ date: "2027-01-15", es: "15 ene", en: "Jan 15", venue: "Teatro de la Zarzuela", placeEs: "Madrid · Presentación del disco", placeEn: "Madrid · Album launch", url: "" },
	{ date: "2027-02-14", es: "14 feb", en: "Feb 14", venue: "Santo Domingo de la Calzada", placeEs: "La Rioja", placeEn: "La Rioja", url: "" },
	{ date: "2027-02-19", es: "19 feb", en: "Feb 19", venue: "Mérida", placeEs: "Extremadura", placeEn: "Extremadura", url: "" },
	{ date: "2027-02-26", es: "26 feb", en: "Feb 26", venue: "Badajoz", placeEs: "Extremadura", placeEn: "Extremadura", url: "" },
	{ date: "2027-02-27", es: "27 feb", en: "Feb 27", venue: "Zafra", placeEs: "Extremadura", placeEn: "Extremadura", url: "" },
	{ date: "2027-04-22", es: "22 abr", en: "Apr 22", venue: "Teatro Colón", placeEs: "Salón Dorado", placeEn: "Salón Dorado", url: "" },
	{ date: "2027-10", es: "Oct", en: "Oct", venue: "Ambigú · Teatro de la Zarzuela", placeEs: "Madrid · Fecha por anunciar", placeEn: "Madrid · Date TBA", url: "", tba: true },
	{ date: "2027-11-06", es: "6 nov", en: "Nov 6", venue: "Montijo", placeEs: "Extremadura", placeEn: "Extremadura", url: "" },
];

// Línea de tiempo de Oudrid (datos del libreto: notas de José Prieto Marugán)
export const timeline = [
	{ year: "1825", es: "Nace en Badajoz Cristóbal Oudrid Segura.", en: "Cristóbal Oudrid Segura is born in Badajoz." },
	{ year: "1856", es: "Se inaugura el Teatro de la Zarzuela, levantado por la Sociedad Lírica Española de la que formó parte con Barbieri, Gaztambide, Hernando e Inzenga.", en: "The Teatro de la Zarzuela opens, built by the Sociedad Lírica Española, which he formed with Barbieri, Gaztambide, Hernando and Inzenga." },
	{ year: "1862", es: "Ojos negros y ojos azules, nueva jota estudiantina para el Carnaval.", en: "Ojos negros y ojos azules, a new student jota for the Carnival." },
	{ year: "1875", es: "El mareíto, premiado en la Exposición de París.", en: "El mareíto wins a prize at the Paris Exhibition." },
	{ year: "1877", es: "Muere en Madrid, tras dirigir las orquestas del Teatro de la Zarzuela y del Teatro Real.", en: "Dies in Madrid, having conducted the orchestras of the Teatro de la Zarzuela and the Teatro Real." },
	{ year: "2025", es: "Bicentenario de su nacimiento.", en: "Bicentenary of his birth." },
	{ year: "2027", es: "150 años de su muerte. Sus canciones vuelven a sonar en este disco.", en: "150 years since his death. His songs are heard again on this album." },
];

// Cifras de su obra (libreto, José Prieto Marugán)
export const figures = [
	{ n: 100, pre: "≈", es: "zarzuelas", en: "zarzuelas" },
	{ n: 153, pre: "", es: "romanzas", en: "romanzas" },
	{ n: 50, pre: "", es: "canciones", en: "songs" },
	{ n: 50, pre: "", es: "bailes", en: "dances" },
];

// Discografía de Mar Morán con Aurelio Viribay (libreto)
export const discography = [
	{ t: "Luna clara", by: "Jesús García Leoz", label: "Odradek Records" },
	{ t: "Luna muerta", by: "Manuel Palau", label: "Cezanne Producciones" },
	{ t: "Mientras se borra el mundo", by: "Borja Mariño", label: "Cezanne Producciones" },
	{ t: "La Salerosa", by: "Cristóbal Oudrid", label: "2027" },
];

// Colaboradores (créditos del libreto)
export const crew = [
	{ es: "Producción musical", en: "Music producer", name: "Javier Monteverde" },
	{ es: "Grabación, mezcla y mastering", en: "Recording, mixing & mastering", name: "Javier Monteverde · Estudios Cezanne" },
	{ es: "Notas al programa", en: "Programme notes", name: "José Prieto Marugán y Aurelio Viribay" },
	{ es: "Fotografía", en: "Photography", name: "Gemma Escribano" },
	{ es: "Diseño gráfico", en: "Graphic design", name: "Adriana López" },
	{ es: "Comunicación", en: "Communication", name: "Gonzalo Lahoz" },
	{ es: "Traducción al inglés", en: "English translation", name: "Niamh Ní Chonaill" },
	{ es: "Con el apoyo de", en: "Supported by", name: "Diputación de Badajoz" },
	{ es: "En colaboración con", en: "In collaboration with", name: "Teatro de la Zarzuela" },
];

// Libreto: 20 páginas (public/images/disco/libreto/pNN.webp)
export const booklet = [
	"Portada del disco",
	"Cristóbal Oudrid, un compositor olvidado. Notas de José Prieto Marugán",
	"Un zarzuelista en el salón. Notas de Aurelio Viribay",
	"Textos: La Macarena y La Salerosa",
	"Textos: Soledad, El tres por ciento y La hamaca",
	"Textos: La hamaca, ¿Te acuerdas? y Me acuerdo",
	"Textos: Me acuerdo, La pajarita, El mareíto y La huevera de Fuencarral",
	"Textos: La huevera de Fuencarral, El torero Rozicler y Nueva rondalla aragonesa",
	"Textos: Ojos negros y ojos azules, Malagueña y Fugaz ventura",
	"Song texts in English: La Macarena and La Salerosa",
	"Song texts in English",
	"Song texts in English",
	"Song texts in English",
	"Song texts in English",
	"Song texts in English",
	"Biografía de Mar Morán",
	"Biografía de Aurelio Viribay",
	"Fotografía de la grabación",
	"Agradecimientos y créditos",
	"Contraportada con la lista de obras",
];
