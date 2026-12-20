/**
 * Casos de estudio de los proyectos destacados.
 *
 * Convención de borrador: cualquier texto entre [[dobles corchetes]] es contenido
 * supuesto (placeholder) que hay que confirmar o reescribir. Se muestra resaltado
 * en la página y, mientras exista al menos uno, la página lleva un aviso de borrador
 * y `noindex`. Al confirmar un dato, basta con quitar los corchetes.
 */

export interface CaseStudyStep {
	title: string;
	text: string;
}

export interface CaseStudyMetric {
	value: string;
	label: string;
}

export interface CaseStudy {
	/** Frase corta que resume el proyecto, bajo el título. */
	summary: string;
	role: string;
	timeline: string;
	tools: string[];
	/** El problema: un párrafo por elemento. */
	problem: string[];
	goals: string[];
	process: CaseStudyStep[];
	decisions: CaseStudyStep[];
	/** El resultado: un párrafo por elemento. */
	outcome: string[];
	metrics?: CaseStudyMetric[];
	learnings?: string;
}

export const caseStudies: Record<string, CaseStudy> = {
	zenskin: {
		summary:
			"Una tienda de cuidado facial botánico donde la ficha de producto hace el trabajo de una asesora: explica, tranquiliza y lleva a la compra sin rodeos.",
		role: "[[Diseño UX/UI de punta a punta (investigación, arquitectura, UI y prototipo)]]",
		timeline: "[[4 semanas]]",
		tools: ["Figma", "[[FigJam]]", "[[Maze]]"],
		problem: [
			"[[Las marcas pequeñas de skincare natural suelen vender por redes sociales y WhatsApp: la clienta pregunta por el producto, espera respuesta y muchas veces no vuelve.]]",
			"[[Zenskin necesitaba una tienda propia que respondiera esas dudas en la misma página (para qué sirve, cómo se usa, qué presentación elegir) y que hiciera la compra tan corta como un mensaje.]]",
		],
		goals: [
			"Que cada producto se entienda en segundos: beneficio, textura y uso.",
			"Elegir presentación y comprar sin salir de la ficha de producto.",
			"Una identidad visual natural y cálida que transmita confianza.",
		],
		process: [
			{
				title: "Investigación",
				text: "[[Revisé tiendas de skincare de referencia y conversé con 5 clientas habituales de cosmética natural sobre qué las hace confiar (o desconfiar) al comprar en línea.]]",
			},
			{
				title: "Arquitectura",
				text: "Organicé la tienda alrededor de pocos caminos claros: Inicio, Colección y Nosotros, con el carrito y la cuenta siempre a mano en la barra superior.",
			},
			{
				title: "Wireframes",
				text: "[[Probé varias estructuras para la ficha de producto hasta llegar a una jerarquía fija: nombre, promesa en una frase, tres beneficios, precio y acción.]]",
			},
			{
				title: "UI y prototipo",
				text: "Llevé la estructura a alta fidelidad con una paleta salvia y crema, tipografía serif editorial y fotografía de producto sobre fondos pastel, y la conecté en un prototipo navegable en Figma.",
			},
		],
		decisions: [
			{
				title: "Beneficios antes que ingredientes",
				text: "El producto destacado se presenta con una promesa corta y tres beneficios en viñetas (hidratación ligera, textura suave, uso diario) para que se lea de un vistazo, antes de entrar en detalle.",
			},
			{
				title: "Una acción principal",
				text: "«Comprar ahora» es el único botón sólido, junto al precio. «Ver detalles» queda como enlace secundario para quien quiere saber más sin competir con la compra.",
			},
			{
				title: "Prueba social en el catálogo",
				text: "La sección «Los más vendidos» usa etiquetas como «Favorito» y «Más vendido» para orientar a quien llega por primera vez y no sabe por dónde empezar.",
			},
			{
				title: "Presentaciones en la misma ficha",
				text: "[[El selector de tamaño cambia precio e imagen al instante, sin recargar ni abrir otra página.]]",
			},
		],
		outcome: [
			"El resultado es un prototipo de e-commerce completo, desde la portada hasta la compra directa, con un sistema visual coherente listo para pasar a desarrollo.",
			"[[En pruebas con 5 usuarias, todas completaron la compra de un producto sin ayuda.]]",
		],
		metrics: [
			{ value: "[[5/5]]", label: "[[usuarias completaron la compra sin ayuda]]" },
			{ value: "[[3 pasos]]", label: "[[de la ficha de producto al pago]]" },
		],
		learnings:
			"[[Escribir la ficha de producto como si fuera una conversación con la clienta cambió el diseño más que cualquier ajuste visual.]]",
	},

	lotoapp: {
		summary:
			"Una lotería digital pensada para generar confianza: premios, tiempos y probabilidades a la vista, y una compra de tickets transparente.",
		role: "[[Diseño UX/UI (flujos, UI y prototipo)]]",
		timeline: "[[3 semanas]]",
		tools: ["Figma", "[[FigJam]]"],
		problem: [
			"[[Comprar lotería en línea genera desconfianza: muchas plataformas esconden cuánto falta para el sorteo, cuántos boletos quedan o qué pasa con tu dinero.]]",
			"[[El reto era diseñar una experiencia que se sintiera emocionante, pero sobre todo clara y segura, para alguien que compra un ticket desde el celular o la computadora.]]",
		],
		goals: [
			"Mostrar de forma inmediata el premio, el tiempo restante y el avance de cada sorteo.",
			"Que comprar un ticket tome muy pocos pasos y siempre se sepa qué se está pagando.",
			"Dar al usuario un historial claro de sus tickets y premios.",
		],
		process: [
			{
				title: "Referentes",
				text: "[[Analicé apps de lotería, apuestas y fintech para entender qué señales de confianza usan y qué patrones generan ansiedad.]]",
			},
			{
				title: "Flujos",
				text: "[[Mapeé el recorrido principal: ver sorteos, elegir uno, comprar o añadir al carrito y consultar mis tickets.]]",
			},
			{
				title: "Jerarquía",
				text: "Definí una tarjeta de sorteo que siempre responde lo mismo y en el mismo orden: cuánto puedo ganar, cuándo termina y cuánto falta para agotarse.",
			},
			{
				title: "UI y prototipo",
				text: "Diseñé una interfaz oscura con acentos violeta y rosa, cifras grandes y contadores legibles, y la conecté en un prototipo navegable en Figma.",
			},
		],
		decisions: [
			{
				title: "El premio, primero",
				text: "El monto del premio mayor es el elemento más grande de cada tarjeta, seguido de una frase que explica en lenguaje sencillo cómo se reparte.",
			},
			{
				title: "Tiempo y disponibilidad visibles",
				text: "Cada sorteo muestra un contador de días, horas y minutos y una barra de «Boletos vendidos», para decidir con información real y no con prisa inventada.",
			},
			{
				title: "Comprar ya o después",
				text: "«Comprar ticket», con el precio dentro del botón, es la acción principal; «Añadir al carrito» queda como secundaria para quien quiere jugar varios sorteos de una vez.",
			},
			{
				title: "Actividad reciente",
				text: "Un panel de actividad confirma cada compra y cada premio ganado, con su número de ticket, para que el usuario nunca dude de qué pasó con su dinero.",
			},
		],
		outcome: [
			"El resultado es un panel de sorteos y un flujo de compra que ponen la información importante delante, con un pozo semanal que da a cada compra una oportunidad extra.",
			"[[En pruebas de usabilidad, los usuarios identificaron el premio y el tiempo restante de un sorteo en menos de 5 segundos.]]",
		],
		metrics: [
			{ value: "[[< 5 s]]", label: "[[para identificar premio y tiempo restante]]" },
			{ value: "[[2 clics]]", label: "[[para comprar un ticket]]" },
		],
		learnings:
			"[[En productos con dinero de por medio, la transparencia es la mejor estrategia de conversión.]]",
	},

	softly: {
		summary:
			"Una landing page para una agencia tech que dice mucho con poco: un mensaje directo, una estética limpia y un único camino hacia el contacto.",
		role: "[[Diseño UI y dirección visual]]",
		timeline: "[[2 semanas]]",
		tools: ["Figma"],
		problem: [
			"[[Softly es una agencia joven que compite con estudios más grandes. Su sitio anterior explicaba demasiado y no dejaba claro qué hacían ni cómo contactarlos.]]",
			"La landing tenía que captar clientes potenciales comunicando profesionalismo e innovación en pocos segundos.",
		],
		goals: [
			"Un mensaje principal que se entienda en una sola lectura.",
			"Un camino claro y único hacia el contacto.",
			"Una estética tecnológica, pero cercana y humana.",
		],
		process: [
			{
				title: "Mensaje",
				text: "[[Trabajé junto al equipo de Softly para reducir su propuesta de valor a una sola frase.]]",
			},
			{
				title: "Estructura",
				text: "[[Ordené la página en bloques cortos: propuesta de valor, servicios, sobre nosotros y contacto, que coinciden con la navegación.]]",
			},
			{
				title: "Dirección visual",
				text: "Exploré formas 3D en malla de líneas con degradados rosa y azul para dar sensación de tecnología sin perder ligereza.",
			},
			{
				title: "UI y prototipo",
				text: "Llevé la propuesta a alta fidelidad y la conecté en un prototipo navegable en Figma.",
			},
		],
		decisions: [
			{
				title: "Una frase, mucho aire",
				text: "El hero se reduce a «We craft digital EXPERIENCES» y una línea de apoyo, con abundante espacio en blanco para que nada compita con el mensaje.",
			},
			{
				title: "Degradado con intención",
				text: "Solo la palabra «EXPERIENCES» lleva el degradado de la marca: el énfasis visual cae exactamente sobre lo que Softly vende.",
			},
			{
				title: "Un solo llamado a la acción",
				text: "«Talk to us» es el único botón del primer pantallazo, con tono conversacional en lugar de un formulario frío.",
			},
			{
				title: "Navegación flotante",
				text: "Una barra de navegación en forma de píldora, translúcida y ligera, que acompaña sin robar protagonismo.",
			},
		],
		outcome: [
			"El resultado es una landing minimalista que comunica profesionalismo e innovación y guía de forma intuitiva hacia la conversión.",
			"[[El equipo de Softly aprobó la propuesta en la primera ronda de revisión.]]",
		],
		learnings:
			"[[En una landing, cada elemento que quitas hace más fuerte al que queda.]]",
	},
};
