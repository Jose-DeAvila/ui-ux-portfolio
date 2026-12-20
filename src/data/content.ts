export const navLinks = [
	{ href: "/#inicio", label: "Inicio" },
	{ href: "/#sobre-mi", label: "Sobre mí" },
	{ href: "/#servicios", label: "Servicios" },
	{ href: "/#proyectos", label: "Proyectos" },
	{ href: "/#proceso", label: "Proceso" },
	{ href: "/#contacto", label: "Contacto" },
];

export const heroPills = [
	{ className: "pill-ui", dot: "green", label: "UI Design" },
	{ className: "pill-design-systems", dot: "pink", label: "Design Systems" },
	{ className: "pill-figma", dot: "teal", label: "UX Research" },
	{ className: "pill-prototyping", dot: "slate", label: "Prototyping" },
];

export const certifications = [
	{ icon: "🌸", title: "Diseño UX/UI", detail: "Figma 2024" },
	{ icon: "📐", title: "Asistente Web UX", detail: "Estructura & Flujos" },
	{ icon: "✨", title: "Certificación UX", detail: "Investigación & Usabilidad" },
];

export const favoriteTools = [
	{ dot: "pink", label: "Figma & FigJam (UI, wireframes y prototipos)" },
	{ dot: "mint", label: "Maze & Notion (UX Research)" },
	{ dot: "lavender", label: "Framer (Interacciones)" },
];

export const services = [
	{
		icon: "📱",
		title: "UI Design & Design Systems",
		description: "Interfaces web y móviles claras y consistentes, con componentes reutilizables que permiten crecer sin perder coherencia.",
		points: [
			"Diseño de interfaces web y móvil",
			"Design Systems y librerías de componentes",
			"Prototipos interactivos en Figma",
		],
	},
	{
		icon: "🔍",
		title: "UX Research & Wireframing",
		description: "Entiendo a tus usuarios antes de diseñar, para que cada pantalla responda a una necesidad real.",
		points: [
			"Investigación de usuarios y competencia",
			"Arquitectura de la información y flujos",
			"Wireframes y pruebas de usabilidad",
		],
	},
	{
		icon: "💻",
		title: "Responsive Web Design",
		description: "Sitios y landing pages que comunican tu propuesta con claridad y funcionan bien en cualquier pantalla.",
		points: [
			"Landing pages enfocadas en conversión",
			"Diseño responsive para móvil, tablet y escritorio",
			"Especificaciones claras para desarrollo",
		],
	},
];

export const processSteps = [
	{
		className: "process-discover",
		title: "Planificación y Descubrimiento",
		description:
			"Entiendo los objetivos del negocio, a las personas que usarán el producto y el problema real a resolver, con entrevistas y análisis de la competencia.",
	},
	{
		className: "process-define",
		title: "Concepto y Estrategia",
		description:
			"Convierto lo aprendido en una dirección clara: necesidades prioritarias, arquitectura de la información y flujos de usuario.",
	},
	{
		className: "process-design",
		title: "Diseño y Desarrollo",
		description:
			"Paso de wireframes a interfaces de alta fidelidad y prototipos interactivos, iterando con feedback en cada ronda.",
	},
	{
		className: "process-prototype",
		title: "Implementación y Optimización",
		description:
			"Valido el prototipo con usuarios, ajusto lo que no funciona y entrego especificaciones claras para que desarrollo lo implemente fielmente.",
	},
];
