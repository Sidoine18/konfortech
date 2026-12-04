<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Application architecture
- Keep the supported TanStack Start runtime and its pinned packages; legacy Next.js page bodies are adapted to independent file routes to retain public URLs and source content.
- Keep Lovable's managed production target by default; when Vercel sets its build environment flag, use Nitro's Vercel preset so the same source can self-host without changing routes.
- Use local TypeScript editorial data and a single shared site shell; this public corporate website does not need application tables or account screens.
- Resolve supplied media through the asset pointer map; real project and team images remain distinct from the explicitly illustrative home photograph.
- Send corporate forms from the browser to Web3Forms using native FormData and the public access key constant in `src/lib/web3forms.ts`; this avoids JSON CORS preflights and requires no hosting env settings.
- Share Web3Forms delivery in that one helper; validate partnership wizard data with the same browser-safe schema on both sides, and expose confirmation only after a successful send. Document links are sent as proposal fields, never simulated uploads.
- Keep content detail routes unnested with trailing underscores; parent listing pages must not swallow detail or historical MEB URLs.

- Regenerate `public/sitemap.xml` with `bun scripts/generate-sitemap.ts` whenever local editorial slugs change; the sitemap must track source data and exclude historical confirmation queries.
- Keep guide photographs and prebuilt PDFs in the typed guide asset map; generate PDFs from the same editorial blocks so downloads retain the complete published content without browser PDF libraries.
- Keep the MEB archive in a dedicated presentation with supplied assets and official programme data; both historical and event-detail URLs render the same archive.
- Resolve expertise illustrations through a dedicated slug-to-asset map; keep them distinct from documentary project photographs.
- Render team profiles from the shared typed editorial team data, with uploaded portrait pointers; internal job sheets are references, not public assets.
- Render the homepage partner ribbon from the official partner data with an inaccessible duplicate track, pause control and reduced-motion fallback; avoid duplicate keyboard targets.
