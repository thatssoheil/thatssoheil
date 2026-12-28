import { LOCATION } from "@/lib/constants";

export const MANIFESTO = {
	label: LOCATION,
	heading: "About me",
	subheading: "I’m Soheil, a web engineer at iToll. I’ve been building software since 2019.",
	paragraphs: [
		"My first job was writing backend code to keep hotel availability in sync with travel agencies. I got into frontend through WordPress projects and later built email and print templates for real estate agents.",
		"At MCI, I built the web interface for Daani, a search engine for children. Later, at Climic, I was the only frontend engineer on a team building software for doctors.",
		"Displaying a list of 50 patients could take more than a hundred requests. I changed the way we fetched the list so the browser only asked for a patient’s history when a doctor opened their record. Two or three requests were enough for the list itself.",
		"These days I’m building tools that help me review a change against the original request. I want coding agents to catch more of the mistakes I know how to describe, so I can spend more time using the product and deciding what’s worth keeping.",
	],
} as const;
