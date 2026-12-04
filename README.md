# Airuva (RUVA)

An Indian fashion styling prototype built with Next.js, React, TypeScript, and Tailwind CSS.

**Live app:** [airuva.vercel.app](https://airuva.vercel.app/) · **Repository:** [vallabhatech/airuva](https://github.com/vallabhatech/airuva)

## What works today

- **Stylist chat:** sends fashion questions to OpenAI through a server-side API route.
- **Try-on demo:** lets you browse sample outfits and upload a photo; the current analysis is simulated.
- **Wardrobe demo:** shows sample wardrobe items with search, category filters, and basic summary calculations.
- **Product pages:** home, features, and pricing pages.

This is an early prototype. The try-on page does not generate a real garment transfer or AR preview, and the wardrobe data is sample content rather than a saved personal closet. Authentication, persistent storage, and shopping integrations are not implemented yet.

## Stack

- Next.js 14 App Router
- React 18 and TypeScript
- Tailwind CSS and shadcn/ui components
- Vercel AI SDK 4 with the OpenAI provider

## Run locally

Requires Node.js 20 or newer and npm.

```bash
git clone https://github.com/vallabhatech/airuva.git
cd airuva
npm ci
```

Create `.env.local` in the project root to enable the stylist chat:

```dotenv
OPENAI_API_KEY=your_openai_api_key
```

Keep this key server-side. Do not prefix it with `NEXT_PUBLIC_` or commit it to Git.

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build and deployment

```bash
npm run build
npm start
```

The project is connected to Vercel. A push to `main` deploys the production app; pull requests can create Vercel previews. GitHub Actions runs the production build for pull requests and pushes to `main`.

## Roadmap

- Replace simulated try-on analysis with a real, clearly evaluated image workflow.
- Save wardrobe items per user with secure authentication and persistence.
- Add meaningful error handling and rate limits to the AI endpoint.
- Add automated checks for the core user flows.

## License

No license file is currently included. Contact the repository owner before reusing this code.
