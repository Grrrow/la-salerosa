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

// Spotify: cuando el álbum tenga ID, ponerlo en PUBLIC_SPOTIFY_ALBUM_ID.
// Mientras tanto se muestra el single «Soledad».
const albumId = import.meta.env.PUBLIC_SPOTIFY_ALBUM_ID;
export const spotify = {
	isAlbum: Boolean(albumId),
	embed: albumId
		? `https://open.spotify.com/embed/album/${albumId}`
		: "https://open.spotify.com/embed/track/20hmJoNcYDmd3Y0RjTyREB",
};

// Vídeos. PROVISIONALES: montajes con fotos de la grabación mientras no están los definitivos.
// Al recibirlos: cambiar src y poster (o youtube) y pasar provisional a false; así desaparece la etiqueta de la web.
// Con youtube (solo el ID) el vídeo se carga desde youtube-nocookie.com al pulsar: añadir entonces YouTube al texto de cookies de i18n.ts.
// loop es el fragmento corto que se mueve solo y sin sonido tras la portada.
export const teaser = {
	loop: "/video/provisional-teaser.mp4",
	src: "/video/provisional-teaser.mp4",
	poster: "/video/provisional-teaser.webp",
	youtube: "",
	provisional: true,
};
export const makingOf = { src: "/video/provisional-making-of.mp4", youtube: "", provisional: true };

// Críticas: solo citas reales, con autor, medio y enlace. group: "discos" (álbumes anteriores) u "opera".
export const press = [
	{
		group: "discos", workEs: "Luna clara · Jesús García Leoz", workEn: "Luna clara · Jesús García Leoz",
		es: "«Aterciopelada y cálida, con unos graves redondos y un registro agudo claro».",
		en: "“Velvety and warm, with round low notes and a clear upper register.”",
		author: "Carmen Santamaría", media: "Revista Indie", year: "2021",
		url: "https://revistaindie.com/mar-moran-y-aurelio-viribay/",
	},
	{
		group: "discos", workEs: "Luna muerta · Manuel Palau", workEn: "Luna muerta · Manuel Palau",
		es: "«La hermosa voz de Morán, de expresión amplia y poderosa, deja impronta en el oyente».",
		en: "“Morán's beautiful voice, broad and powerful in expression, leaves its mark on the listener.”",
		author: "Alejandro Santini Dupeyrón", media: "Melómano", year: "2024",
		url: "https://www.melomanodigital.com/resena-luna-muerta-canciones-para-voz-y-piano-de-manuel-palau/",
	},
	{
		group: "discos", workEs: "Mientras se borra el mundo · Borja Mariño", workEn: "Mientras se borra el mundo · Borja Mariño",
		es: "«Magnífica la actuación del pianista Aurelio Viribay, en sus muchas intervenciones».",
		en: "“A magnificent performance by the pianist Aurelio Viribay, in his many interventions.”",
		author: "Diego Manuel García", media: "Melómano", year: "2024",
		url: "https://www.melomanodigital.com/mientras-se-borra-el-mundo/",
	},
	{
		group: "opera", workEs: "Les contes d'Hoffmann · Teatro Colón", workEn: "Les contes d'Hoffmann · Teatro Colón",
		es: "«Una voz luminosa y lozana, de sólida factura técnica y gran precisión».",
		en: "“A luminous, youthful voice, of solid technique and great precision.”",
		author: "Daniel Lara", media: "Opera World", year: "2026",
		url: "https://www.operaworld.es/critica-les-contes-dhoffmann-en-el-teatro-colon-de-buenos-aires/",
	},
	{
		group: "opera", workEs: "Dialogues des Carmélites · Santander", workEn: "Dialogues des Carmélites · Santander",
		es: "«Voz joven, luminosa y muy bien emitida».",
		en: "“A young, luminous and very well produced voice.”",
		author: "Asier Vallejo Ugarte", media: "Scherzo", year: "2025",
		url: "https://scherzo.es/santander-dialogues-des-carmelites-entre-epocas-oscuras/",
	},
	{
		group: "opera", workEs: "La traviata · Ópera de Oviedo", workEn: "La traviata · Oviedo Opera",
		es: "«Dibujó con inteligencia el arco completo» de Violetta.",
		en: "She “intelligently drew the complete arc” of Violetta.",
		author: "Pablo Gallego", media: "Ópera Actual", year: "2023",
		url: "https://www.operaactual.com/critica/traviata-ideal-para-debutantes/",
	},
];

// Edición de partituras: pendiente la dirección del INNAZ. Al poner url (y price), los enlaces del libro llevan al INNAZ
export const scoreShop = { url: "", price: "" };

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
	{ date: "2027-01-15", es: "15 ene", en: "Jan 15", venue: "Teatro de la Zarzuela", placeEs: "Madrid · Presentación oficial del disco", placeEn: "Madrid · Official album launch", url: "" },
	{ date: "2027-02-14", es: "14 feb", en: "Feb 14", venue: "Iglesia de San Francisco", placeEs: "Santo Domingo de la Calzada · Festival Lucrecia Arana", placeEn: "Santo Domingo de la Calzada · Lucrecia Arana Festival", url: "" },
	{ date: "2027-02-19", es: "19 feb", en: "Feb 19", venue: "Centro Cultural Santo Domingo", placeEs: "Mérida · Fundación Caja Badajoz", placeEn: "Mérida · Fundación Caja Badajoz", url: "" },
	{ date: "2027-02-26", es: "26 feb", en: "Feb 26", venue: "Fundación Caja Badajoz", placeEs: "Badajoz · Sede de la Fundación", placeEn: "Badajoz · Foundation headquarters", url: "" },
	{ date: "2027-02-27", es: "27 feb", en: "Feb 27", venue: "Centro Cultural Santa Marina", placeEs: "Zafra · Fundación Caja Badajoz", placeEn: "Zafra · Fundación Caja Badajoz", url: "" },
	{ date: "2027-04-22", es: "22 abr", en: "Apr 22", venue: "Teatro Colón", placeEs: "Buenos Aires · Salón Dorado", placeEn: "Buenos Aires · Salón Dorado", url: "" },
	{ date: "2027-10", es: "Oct", en: "Oct", venue: "Ambigú · Teatro de la Zarzuela", placeEs: "Madrid · Fecha por anunciar", placeEn: "Madrid · Date TBA", url: "", tba: true },
	{ date: "2027-11-06", es: "6 nov", en: "Nov 6", venue: "Montijo", placeEs: "Extremadura", placeEn: "Extremadura", url: "" },
];

// Línea de tiempo de Oudrid (datos del libreto: notas de José Prieto Marugán)
export const timeline = [
	{ year: "1825", es: "Nace en Badajoz", en: "Born in Badajoz" },
	{ year: "1856", es: "Se inaugura el Teatro de la Zarzuela, que ayudó a crear", en: "The Teatro de la Zarzuela, which he helped to found, opens" },
	{ year: "1877", es: "Muere en Madrid", en: "Dies in Madrid" },
	{ year: "2027", es: "150 años después, sus canciones vuelven a sonar", en: "150 years on, his songs are heard again" },
];

// Colaboradores (créditos del libreto e instituciones). Varios nombres separados por comas salen uno por línea.
export const crew = [
	{ es: "Producción musical", en: "Music producer", name: "Javier Monteverde" },
	{ es: "Grabación, mezcla y mastering", en: "Recording, mixing & mastering", name: "Javier Monteverde · Estudios Cezanne" },
	{ es: "Notas al programa", en: "Programme notes", name: "José Prieto Marugán y Aurelio Viribay" },
	{ es: "Fotografía", en: "Photography", name: "Gemma Escribano" },
	{ es: "Diseño gráfico", en: "Graphic design", name: "Adriana López" },
	{ es: "Comunicación", en: "Communication", name: "Gonzalo Lahoz" },
	{ es: "Traducción al inglés", en: "English translation", name: "Niamh Ní Chonaill" },
	{ es: "Con el apoyo de", en: "Supported by", name: "Diputación de Badajoz" },
	{ es: "En colaboración con", en: "In collaboration with", name: "Teatro de la Zarzuela, Junta de Extremadura, CEMART, Embajada de España en Buenos Aires, INNAZ" },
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
