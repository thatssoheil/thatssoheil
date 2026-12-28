// ─── Manifesto Data ───
// Edit this file to update the Manifesto section content.
// Voice: plain, grounded English. Direct, sharp, confident. No corporate fluff.
// No mechanical metaphors ("logic loops", "operating system", "codeblocks").

export interface ManifestoParagraph {
	label: string;
	body: string;
}

export const MANIFESTO = {
	label: "About",
	heading: "Manifesto",
	subheading: "An abundance of capability, governed by an economy of taste.",
	paragraphs: [
		{
			label: "On building",
			body: "A button that says Undo makes a promise. I care about the shape of the button, but I care more about whether it leaves the rest of your work alone.",
		},
		{
			label: "On systems",
			body: "When I catch the same mistake twice, I want the next person to get it right without having to remember my review. Sometimes that takes a test. Sometimes it means changing the design so there's no wrong choice to make.",
		},
		{
			label: "On curation",
			body: "I like being able to build a working version of an idea before the next meeting. I like being able to throw it away just as much. The easier it gets to add something to a product, the better my reason for keeping it has to be.",
		},
	] satisfies readonly ManifestoParagraph[],
} as const;
