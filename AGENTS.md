<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Serve unlisted quiz reviews and language selectors as standalone HTML under public/r, outside the application layout, so uploaded scripts and content remain independent and receive no application analytics.
- Keep the CadQuery tool in the existing TanStack route system with an isolated layout and no analytics; keep prompt generation in a pure module so behavior can be tested without the UI.
- Resolve the site locale from root-validated URL search state and retain it across navigation; translate at presentation and prompt-template boundaries while keeping persisted choices, calculations, and public API values stable, so SSR and hydration agree.
- Keep the CAD gallery catalog/figure files at their original public URLs; use un-nested detail and legacy-link routes, a lazy Three.js viewer, locked vote tables and aggregate-only public RPCs to preserve links and private feedback.
- Consolidate language/query views into each clean route canonical and sitemap URL; retain URL-based language selection but omit hreflang for noncanonical parameter views to avoid conflicting indexing signals.
- Keep hardness conversion equations and domain checks in a pure browser-safe module; invert only inside documented brackets so empirical relationships cannot silently extrapolate.
- Keep roughness comparisons in a pure browser-safe module with model-specific Ra/Rq bounds and explicit unavailable Rz/Rt outputs; unit changes preserve the physical input and never invent process multipliers.

- Keep friction calculations in a pure browser-safe module with nonnegative magnitudes, divisor validation and degree/radian boundaries; distinguish incline static estimates from measured kinetic friction.

- Keep Contact Stress Studio equations and axial sampling in a pure browser-safe module, with an independent canvas renderer; preserve uploaded numerical behavior and label coating/yield plots as homogeneous elastic screening.
- Keep contact submissions email-only through a dedicated same-origin POST handler with shared validation and server-only Resend credentials; never store messages or expose a generic send endpoint.
- Keep product-concept landing pages in dedicated TanStack routes with scoped themes and a separate page shell; reuse the STEP page for its localized address and resolve address-specific language defaults through the shared locale resolver so SSR and hydration agree; explicitly distinguish illustrative interactions from working CAD functionality.
- Serve the agenda's unmodified public/ajanda/index.html from the server entry only for GET/HEAD at the exact agenda hostname's root; bundle its HTML via a lazy raw import so no runtime filesystem or external fetch is needed and all other hosts/routes retain their existing behavior.
- Record gallery votes only through a server function that takes the voter identity from a server-sealed httpOnly cookie and calls service-role-only database functions; never accept a voter ID from the browser, so identities cannot be invented or borrowed.
- Serve unlisted folder-style static pages (public/<slug>/index.html) from the server entry for their exact path via a lazy raw import with a noindex response header, because the router otherwise claims the folder address as a short link and returns 404.
