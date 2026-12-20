import type { ImageMetadata } from "astro";
import softly from "../assets/portfolio/softly.webp";
import lotoapp from "../assets/portfolio/app_loteria.webp";
import cartoonNetwork from "../assets/portfolio/cartoonnetwork.webp";
import harryPotter from "../assets/portfolio/harrypotter.webp";
import zenskin from "../assets/portfolio/foto-proyecto-zenskin.webp";

export interface Project {
	/** Si el proyecto tiene caso de estudio, vive en /proyectos/<slug>/ (ver case-studies.ts). */
	slug?: string;
	title: string;
	description: string;
	url: string;
	image: ImageMetadata;
	imageAlt: string;
	badges: string[];
	wide?: boolean;
}

export const projects: Project[] = [
	{
		slug: "softly",
		title: "Landing Page para Agencia Tech 'Softly'",
		description:
			"Landing page para una agencia tech que necesitaba captar clientes con un mensaje claro. Diseñé la UI con la propuesta de valor en una sola frase, mucho espacio en blanco y un único llamado a la acción, «Talk to us», que guía hacia el contacto.",
		url: "https://www.figma.com/proto/S0mU2pbxosFhRRkO5gTmFi/SOFTLY?t=NiVhO0pUB5rsLn5Z-0&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&node-id=0-1&fuid=1276367966038124991",
		image: softly,
		imageAlt: "Prototipo de landing page para agencia tech Softly",
		badges: ["UI/UX Design", "Landing Page", "Figma"],
		wide: true,
	},
	{
		slug: "lotoapp",
		title: "LotoApp: Lotería Digital",
		description:
			"Panel de sorteos para una lotería digital, donde la confianza lo es todo. Diseñé la interfaz para que el premio, el tiempo restante y los boletos vendidos estén siempre a la vista, y para que comprar un ticket tome solo 3 clics.",
		url: "https://www.figma.com/proto/9zmcq7grpP2yJbYnZSF64j/APP-DE-SORTEO?node-id=3-3&p=f&t=iBZMrFZrqPRUmodC-0&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=3%3A3",
		image: lotoapp,
		imageAlt: "Prototipo de aplicación móvil LotoApp",
		badges: ["Web App", "Fintech / Lottery"],
		wide: true,
	},
	{
		title: "Cartoon Network: Plataforma de Aventuras",
		description:
			"Landing page inspirada en Cartoon Network para descubrir su programación: un hero de alto contraste y dos acciones claras, «Ver ahora» y «Explorar series», que llevan directo al contenido.",
		url: "https://www.figma.com/proto/fDj9vstmWfpt9JceajZosT/Landing-cartoon-network?node-id=0-1&t=NJXqrQz1x9pYwHoK-0&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&fuid=1276367966038124991",
		image: cartoonNetwork,
		imageAlt: "Prototipo de landing page Cartoon Network",
		badges: ["Landing Page", "Cartoon Network"],
	},
	{
		title: "Landing Page: Harry Potter",
		description:
			"Landing page inspirada en Harry Potter que guía la navegación con storytelling: las cuatro casas se presentan como tarjetas con su color, escudo y valores para explorar el mundo mágico.",
		url: "https://www.figma.com/proto/x5OJECxwmytEmIwM49aDMB/Landing-Harry-Potter?node-id=30-14&t=UqXOhDZK4zbDxR5R-0&scaling=min-zoom&content-scaling=fixed&page-id=30%3A10",
		image: harryPotter,
		imageAlt: "Prototipo de landing page Harry Potter",
		badges: ["Storytelling", "Landing Page"],
	},
	{
		slug: "zenskin",
		title: "Zenskin Botánica",
		description:
			"E-commerce de cuidado facial botánico pensado para que cada producto se entienda de un vistazo. La ficha destaca beneficios, precio y una sola acción de compra, y la sección «Los más vendidos» orienta a quien llega por primera vez.",
		url: "https://www.figma.com/proto/4SyzT6XmlA06LQZlWrz434/Zenskin?node-id=0-1&p=f&t=DNgwCbTafJHD1j3e-0&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=349%3A102&fuid=1276367966038124991",
		image: zenskin,
		imageAlt: "Prototipo Zenskin Botánica con ficha de producto",
		badges: ["E-commerce", "UI/UX", "Figma"],
		wide: true,
	},
];
