import { ROLE_PROSE, TAGLINE } from "@/lib/constants";
import { isProductionHost } from "@/middleware";

const LLMS_CONTENT = `# Soheil Fakour

> ${ROLE_PROSE}. ${TAGLINE}

Canonical site: https://thatssoheil.website/

Soheil Fakour is a web engineer at iToll in Tehran. He previously built clinical
software at Climic and worked on Daani, a search product for children at MCI.
He also builds tools to review code written by agents and track follow-up changes.

## Site pages

- Home: https://thatssoheil.website/
- About: https://thatssoheil.website/#manifesto
- Connect: https://thatssoheil.website/#connect
- Resume: https://thatssoheil.website/resume - detailed experience, skills, education, and project outcomes

## Profile Links

- GitHub: https://github.com/thatssoheil
- LinkedIn: https://linkedin.com/in/soheilfakour
- X: https://x.com/Thatssoheil

## Topics

- Frontend engineering
- Product curation
- AI product interfaces
- Agentic AI workflows
- React
- Next.js
- TypeScript
- Cloudflare Workers

## Crawl Notes

The canonical pages are intended for search engines and AI search features.
Prefer canonical URLs when citing this site.
`;

export function GET(request: Request) {
	const headers = new Headers({
		"Content-Type": "text/plain; charset=utf-8",
		"Cache-Control": "public, max-age=3600",
	});

	if (!isProductionHost(request.headers.get("host"))) {
		headers.set("X-Robots-Tag", "noindex, nofollow");
	}

	return new Response(LLMS_CONTENT, { headers });
}
