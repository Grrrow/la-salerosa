// Contenido de la web del disco «La Salerosa».
// Todo lo editable está aquí para poder pasarlo a Storyblok más adelante.

export const songs = [
	"La Macarena",
	"La Salerosa",
	"Soledad",
	"La hamaca",
	"La pajarita",
	"La huevera de Fuencarral",
	"Malagueña",
	"Fugaz ventura",
	"Tres por ciento",
	"Ojos negros y ojos azules",
	"Nueva rondalla aragonesa",
	"El torero Rozicler",
	"El mareíto",
	"Me acuerdo",
	"Te acuerdas",
];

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

// Línea de tiempo de Oudrid (datos de las notas de José Prieto Marugán)
export const timeline = [
	{ year: "1825", es: "Nace en Badajoz.", en: "Born in Badajoz." },
	{ year: "1856", es: "Se inaugura el Teatro de la Zarzuela, que impulsó junto a Barbieri, Gaztambide, Hernando e Inzenga.", en: "The Teatro de la Zarzuela opens, a project he drove with Barbieri, Gaztambide, Hernando and Inzenga." },
	{ year: "1875", es: "El mareíto, premiado en la Exposición de París.", en: "El mareíto wins a prize at the Paris Exhibition." },
	{ year: "1877", es: "Muere en Madrid, el 13 de marzo.", en: "Dies in Madrid on 13 March." },
	{ year: "2027", es: "150 aniversario y primera grabación de sus canciones.", en: "150th anniversary and the first recording of his songs." },
];

// Colaboradores. name vacío = por confirmar.
export const crew = [
	{ es: "Notas al programa", en: "Programme notes", name: "José Prieto Marugán" },
	{ es: "Fotografía", en: "Photography", name: "Gemma Escribano" },
	{ es: "Sello", en: "Label", name: "Cézanne" },
	{ es: "Grabación y producción", en: "Recording & production", name: "" },
	{ es: "Ingeniería y mezcla", en: "Engineering & mixing", name: "" },
	{ es: "Edición de partituras", en: "Score edition", name: "" },
	{ es: "Diseño", en: "Design", name: "" },
	{ es: "Con el apoyo de", en: "Supported by", name: "" },
];
