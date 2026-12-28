export const MANIFESTO = {
	label: "Tehran, Iran",
	heading: "About me",
	subheading: "I’m Soheil, a web engineer at iToll. I’ve been building software since 2019.",
	paragraphs: [
		"I started out writing backend code to keep hotel availability in sync with travel agencies. A year later I switched to frontend. I wanted to be closer to the people using what I built.",
		"At MCI, I built the web interface for Daani, a search engine for children. Later, at Climic, I was the only frontend engineer on a team building software for doctors.",
		"One page at Climic could make more than a hundred requests to display a list of 50 patients. I changed it to fetch the list a page at a time and load a patient’s history only when a doctor opened their record. That brought the initial load down to two or three requests.",
		"Lately I’ve been building tools to review the work I give to coding agents. I like being able to try an idea in the product before deciding whether to keep it. This site used to have a chatbot you could ask about my work. I took it out.",
	],
} as const;
