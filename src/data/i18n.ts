// Textos de la portada, la newsletter y los avisos, en los dos idiomas.
// La página se genera ya traducida: /lasalerosa (ES) y /lasalerosa/en (EN).
export type Lang = "es" | "en";

const mail = `<a href="mailto:info@marmoransoprano.com" class="underline decoration-[#F29F38]/60 underline-offset-2 text-[#FFFDF9] hover:text-[#F29F38]">info@marmoransoprano.com</a>`;
const b = (s: string) => `<strong class="font-medium text-[#FFFDF9]">${s}</strong>`;

export const translations = {
	es: {
		streamCallout: "✦ Escucha el nuevo single «Soledad»:",
		streamCalloutMobile: "Nuevo single:",
		streamAria: "Escuchar «Soledad» en",
		langAria: "Idioma",
		heroAlt: "Mar Morán en la portada de La Salerosa, canciones líricas de Cristóbal Oudrid, con el pianista Aurelio Viribay",
		h1: "La Salerosa — Canciones Líricas de Cristóbal Oudrid · Mar Morán (soprano) y Aurelio Viribay (piano)",
		creditsSongs: "CANCIONES LÍRICAS DE CRISTÓBAL OUDRID",
		creditsPiano: "AURELIO VIRIBAY · PIANO",
		heroBadge: "Primera grabación mundial",
		heroListen: "Escuchar el disco",
		heroConcerts: "Conciertos 2027",
		nlTitle: "Recibe las novedades del disco",
		cdTitle: "Disco firmado",
		cdText: "Edición limitada del disco físico, firmada. 20 €.",
		cdCta: "Pedir por correo",
		cdNote: "Escribe a info@marmoransoprano.com y te responderemos con los detalles del pago y del envío.",
		cdSubject: "Disco firmado La Salerosa",
		cdBody: "Hola:\n\nQuiero pedir el disco firmado de La Salerosa (edición limitada, 20 €).\n\nNombre:\nNúmero de discos:\nCiudad y país de envío:\n",
		bookTitle: "Libro de las canciones",
		bookText: "Las trece canciones de concierto de Oudrid, para voz y piano.",
		bookSoon: "Muy pronto en el INNAZ.",
		bookSee: "Ver el libro",
		bookBuy: "Conseguirlo en el INNAZ",
		emailPlaceholder: "Tu correo electrónico",
		ctaSubmit: "Suscribirme",
		ctaLoading: "Activando...",
		formSubtext: "Las cartas de Mar con cada novedad del disco y los próximos conciertos.",
		rgpdPrefix: "Acepto recibir la newsletter de Mar Morán y la",
		rgpdLink: "Política de Privacidad",
		successBadge: "✦ Suscripción confirmada",
		reopenLetter: "Leer carta de Mar Morán",
		welcomeBadge: "Suscripción confirmada",
		welcomeTitle: "Gracias por estar al otro lado",
		welcomeClose: "Cerrar carta de bienvenida",
		welcomeBody: `
			<p>Qué ilusión saber que quieres seguir de cerca ${b("«La Salerosa»")}.</p>
			<p>Grabar junto al maestro ${b("Aurelio Viribay")} estas <em>Canciones Líricas de Cristóbal Oudrid</em> ha sido una manera de devolver la voz a uno de los grandes músicos de mi tierra.</p>
			<p>Te escribiré con cada novedad del disco y con las fechas de los próximos conciertos, para que puedas escucharlas también en directo.</p>`,
		welcomeSignoff: "Con todo mi cariño,",
		privacyTitle: "Política de Privacidad",
		privacyClose: "Cerrar política de privacidad",
		privacyBody: `
			<p>${b("Responsable:")} Mar Morán (${mail}).</p>
			<p>${b("Finalidad:")} Gestionar tu suscripción a la newsletter de Mar Morán para enviarte las novedades del álbum <em>«La Salerosa — Canciones Líricas de Cristóbal Oudrid»</em> y noticias de sus conciertos y proyectos.</p>
			<p>${b("Legitimación:")} Consentimiento expreso del interesado (art. 6.1.a RGPD) otorgado al marcar la casilla de aceptación.</p>
			<p>${b("Conservación y destinatarios:")} Tus datos se conservarán hasta que solicites tu baja (cada correo incluye un enlace para darte de baja). La newsletter se gestiona con Mailrelay, que actúa como encargado del tratamiento. No se cederán a terceros salvo obligación legal.</p>
			<p>${b("Derechos:")} Puedes ejercer tus derechos de acceso, rectificación, supresión, limitación y oposición en cualquier momento escribiendo a ${mail}.</p>
			<p>${b("Cookies:")} Esta página no instala cookies publicitarias ni de seguimiento. El reproductor de Spotify solo se carga si pulsas para escuchar; a partir de ese momento Spotify puede instalar sus propias cookies, según su <a href="https://www.spotify.com/es/legal/cookies-policy/" target="_blank" rel="noopener noreferrer" class="underline decoration-[#F29F38]/60 underline-offset-2 text-[#FFFDF9] hover:text-[#F29F38]">política de cookies</a>.</p>`,
	},
	en: {
		streamCallout: "✦ Listen to the new single “Soledad”:",
		streamCalloutMobile: "New single:",
		streamAria: "Listen to “Soledad” on",
		langAria: "Language",
		heroAlt: "Mar Morán on the cover of La Salerosa, lyric songs by Cristóbal Oudrid, with pianist Aurelio Viribay",
		h1: "La Salerosa — Lyric Songs by Cristóbal Oudrid · Mar Morán (soprano) and Aurelio Viribay (piano)",
		creditsSongs: "LYRIC SONGS BY CRISTÓBAL OUDRID",
		creditsPiano: "AURELIO VIRIBAY · PIANO",
		heroBadge: "World premiere recording",
		heroListen: "Listen to the album",
		heroConcerts: "Concerts 2027",
		nlTitle: "Get the album news",
		cdTitle: "Signed CD",
		cdText: "Limited edition of the physical album, signed. €20.",
		cdCta: "Order by email",
		cdNote: "Write to info@marmoransoprano.com and we will reply with payment and delivery details.",
		cdSubject: "Signed CD La Salerosa",
		cdBody: "Hello,\n\nI would like to order the signed CD of La Salerosa (limited edition, €20).\n\nName:\nNumber of CDs:\nCity and country for delivery:\n",
		bookTitle: "The songbook",
		bookText: "Oudrid's thirteen concert songs, for voice and piano.",
		bookSoon: "Coming soon from INNAZ.",
		bookSee: "See the book",
		bookBuy: "Get it from INNAZ",
		emailPlaceholder: "Your email address",
		ctaSubmit: "Subscribe",
		ctaLoading: "Joining...",
		formSubtext: "Mar's letters with every album update and upcoming concerts.",
		rgpdPrefix: "I agree to receive Mar Morán's newsletter and the",
		rgpdLink: "Privacy Policy",
		successBadge: "✦ Subscription confirmed",
		reopenLetter: "Read Mar Morán's letter",
		welcomeBadge: "Subscription confirmed",
		welcomeTitle: "Thank you for being on the other side",
		welcomeClose: "Close welcome letter",
		welcomeBody: `
			<p>What a joy to know you want to follow ${b("“La Salerosa”")} closely.</p>
			<p>Recording these <em>Lyric Songs by Cristóbal Oudrid</em> with maestro ${b("Aurelio Viribay")} has been a way of giving back a voice to one of the great musicians of my homeland.</p>
			<p>I will write to you with every album update and the dates of upcoming concerts, so you can also hear them live.</p>`,
		welcomeSignoff: "With all my love,",
		privacyTitle: "Privacy Policy",
		privacyClose: "Close privacy policy",
		privacyBody: `
			<p>${b("Data Controller:")} Mar Morán (${mail}).</p>
			<p>${b("Purpose:")} To manage your subscription to Mar Morán's newsletter in order to send you news about the album <em>“La Salerosa — Lyric Songs by Cristóbal Oudrid”</em> and about her concerts and projects.</p>
			<p>${b("Legal Basis:")} Express consent of the data subject (Art. 6.1.a GDPR) granted by checking the acceptance box.</p>
			<p>${b("Retention & Recipients:")} Your data will be kept until you unsubscribe (every email includes an unsubscribe link). The newsletter is managed with Mailrelay, acting as data processor. It will not be shared with third parties except by legal obligation.</p>
			<p>${b("Rights:")} You may exercise your rights of access, rectification, erasure, restriction, and objection at any time by writing to ${mail}.</p>
			<p>${b("Cookies:")} This page sets no advertising or tracking cookies. The Spotify player only loads if you press to listen; from then on Spotify may set its own cookies, under its <a href="https://www.spotify.com/us/legal/cookies-policy/" target="_blank" rel="noopener noreferrer" class="underline decoration-[#F29F38]/60 underline-offset-2 text-[#FFFDF9] hover:text-[#F29F38]">cookie policy</a>.</p>`,
	},
} satisfies Record<Lang, Record<string, string>>;
