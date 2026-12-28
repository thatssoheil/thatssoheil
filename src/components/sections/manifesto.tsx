import type { SectionId } from "@/lib/constants";
import { MANIFESTO } from "@/data/manifesto";
import { SectionPanel } from "@/components/sections/section-panel";
import { textRole } from "@/components/ui/typography";

export function ManifestoSection() {
	return (
		<SectionPanel
			id={"manifesto" satisfies SectionId}
			kind="manifesto"
			ariaLabel={MANIFESTO.heading}
			eyebrow={MANIFESTO.label}
			heading={MANIFESTO.heading}
			intro={MANIFESTO.subheading}
		>
			<div className={`flex max-w-[65ch] flex-col gap-6 text-base leading-relaxed sm:text-lg ${textRole.muted}`}>
				{MANIFESTO.paragraphs.map((paragraph) => (
					<p key={paragraph}>{paragraph}</p>
				))}
			</div>
		</SectionPanel>
	);
}
