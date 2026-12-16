/**
 * Google "Add to favorites" button (standard JavaScript implementation).
 * Source: https://developers.google.com/search/docs/appearance/favorites
 *
 * The guide asks for two things: the favorites library script (loaded in
 * src/app/layout.tsx) and a `<div google-add-preferred-source-btn></div>`
 * wherever the button should appear. This renders that div in a slim band
 * above the footer on every page, marked `data-nosnippet` so its prompt
 * text does not bleed into Google search snippets.
 */
const buttonAttributes = { 'google-add-preferred-source-btn': '' } as Record<string, string>;

export default function FavoriteButton() {
  return (
    <section
      aria-label="Add Canadian Optimizer to your favorites on Google"
      data-nosnippet=""
      className="border-t border-gray-200 bg-white"
    >
      <div className="container mx-auto flex max-w-6xl flex-col items-center justify-center gap-3 px-4 py-6 sm:flex-row sm:gap-6">
        <p className="text-center text-sm text-gray-600">
          Want more Canadian Optimizer in your Google results? Add us as a favorite.
        </p>
        <div {...buttonAttributes} data-theme="light" />
      </div>
    </section>
  );
}
