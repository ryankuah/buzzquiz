# buzzquiz

**Find out which pasta shape matches your personality, based on how you tackle a problem.**

Two blanks. Five questions. A personality reveal that's a little too accurate.

[Take a quiz](https://buzzquiz.ryankuah.com) · [How it works](docs/architecture.md) · [Stock artwork](docs/stock-art.md) · [Run it yourself](docs/development.md)

Buzzquiz brings back the joy of classic internet personality quizzes. Jump straight into a hand-picked quiz or fill in the two blanks to invent your own — no account, editor, or setup screens.

<p>
  <img src="docs/screenshots/home.png" width="245" alt="Buzzquiz home page with editable blanks and hand-picked quizzes" />
  <img src="docs/screenshots/question.png" width="245" alt="An illustrated four-choice quiz question with transparent cutouts" />
  <img src="docs/screenshots/result.png" width="245" alt="Pigeon layered over a canal-side backdrop with a personal result reading and share buttons" />
</p>

## Pick your own rabbit hole

- **Which pasta shape matches your personality × how you tackle a problem.** Five minor emergencies, one carbohydrate verdict.
- **Which urban bird matches your personality × your group-chat energy.** Pigeon, Crow, Cockatoo, or Mallard.
- **Which coffee order matches your personality × your café habits.** What your pastry impulse-buy gives away.
- **Which houseplant matches your personality × how you show care.** Low-maintenance Pothos or dramatic Orchid.

Questions rotate between hero grids, two-choice cards, and illustrated lists. Finishing reveals a layered portrait over a themed backdrop, followed by a personal reading grounded in the exact answers you picked.

## Share what you got

Hit **Share my result** (or **Save card** on desktop) to send a `/?quiz=<id>&got=<result>` link with a dynamically rendered 1200×630 `next/og` card styled in that quiz's own palette, heading font, scene, and stickers. Mobile browsers attach the PNG directly through the Web Share API; recipients start unanswered with a prompt showing what their friend got.

<p>
  <img src="docs/screenshots/share-card.png" width="520" alt="Dynamically generated 1200x630 Buzzquiz result share card showing I got Pigeon" />
</p>

## Engineering highlights

- **Cross-quiz artwork reuse & atlas repacking:** Quizzes search a shared Convex library of 5,470+ transparent cutouts, scenes, and decorations by exact name and vector embeddings before paying for new art. New sheets are generated with native alpha, segmented via connected-component analysis (`sharp`), checked for clipped edges, and repacked into exact 512px grids — then cropped locally into per-quiz atlases without copying pixels across topics.
- **Zero-LLM per-quiz visual identity:** Every quiz derives its own light or dark theme directly from its scene and cutouts using OKLCH chroma-weighted hue histograms, enforcing WCAG 7:1 foreground contrast, paired with a curated Google Font and floating sticker bursts.
- **Checkpointed, idempotent generation:** Cold generations stream step-by-step progress over NDJSON while Convex leases prevent duplicate concurrent work across Vercel instances. Drafts and completed image sheets checkpoint individually so retries never re-bill finished steps, and rewordings that plan to the same meaning reuse cached quizzes at zero cost.
- **Dynamic OG result cards:** `/api/quizzes/[id]/card` composites the winner's portrait, scene, stickers, headline, and palette on demand with `next/og`, serving both link previews and direct PNG downloads.

See [docs/architecture.md](docs/architecture.md) for the full pipeline, caching keys, and spending controls.

## The stack

Next.js · React · TypeScript · Convex database & file storage · Sharp · OpenRouter · Playwright · Vercel

## Development

```sh
npm install
cp .env.example .env.local
npx convex dev
npm run dev
```

Hand-picked quizzes work out of the box with no API keys. Configure your Convex server secret and AI provider key before generating new quizzes or personal readings; see [docs/development.md](docs/development.md) for setup, test suites, and deployment.
