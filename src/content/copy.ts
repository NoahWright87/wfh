/**
 * Site copy: the words people read on the WFH Activities site, kept in one place so they are
 * easy to find and rewrite.
 *
 * Every entry says who wrote it:
 *   - `author: "ai"`   — drafted by an AI assistant. Fair game for a rewrite.
 *   - `author: "noah"` — written (or rewritten and approved) by Noah. Leave it alone.
 *
 * When Noah rewrites an entry, change its `text` and flip `author` to "noah".
 * If he reads an AI entry and is happy with it as is, flipping `author` is enough.
 * New copy goes here too, marked "ai" until he's had a go at it.
 *
 * What's here: page titles and descriptions, headings, intros, how-to-play text, empty states
 * and call-to-action labels. What isn't: one-word game controls (Reset Game, New Card...),
 * loading text, and game data.
 *
 * Copy that lives elsewhere and isn't marked yet:
 *   - `src/data/activities.ts` (activity names, blurbs, tags; not moved yet: open PRs change it)
 *   - `src/data/buzzwords.ts`  (the bingo word list: game data)
 *
 * Plain data only: no React, no imports, so tools and tests can read it.
 */

export type Author = "ai" | "noah";

export interface CopyEntry {
  readonly author: Author;
  readonly text: string;
}

export const COPY = {
  site: {
    /** Default meta description for pages that don't set their own. */
    description: { author: "ai", text: "Dumb little games and team-building activities for remote teams." },
    /** Footer line after "© {year} WFH Activities." */
    footerTagline: { author: "ai", text: "Dumb little games for remote teams." },
  },

  home: {
    /** The big heading's rotating start, one per line; each fades into the next. */
    headingItems: {
      author: "noah",
      text: ["Casual games", "Work appropriate icebreakers", "Team building activities"].join("\n"),
    },
    /** The heading's fixed end, after the rotating part. */
    headingSuffix: { author: "ai", text: "for working from home" },
    /** Paragraphs are split on a blank line; `[words](url)` becomes a link. */
    intro: {
      author: "noah",
      text: [
        "My own little collection of icebreakers, games, activities, and other \"mandatory fun\" for WFH teams. Bond with your team, decompress, get to know each other, or just burn time while you wait for the clock to hit 5PM.",
        "Got suggestions for other activities? [File an Issue with your request](https://github.com/NoahWright87/wfh/issues/new) and I'll see what I can do! 😊",
      ].join("\n\n"),
    },
    /** Pill on cards for activities that are ready to play. */
    playNow: { author: "ai", text: "▶ Play now" },
  },

  notFound: {
    metaTitle: { author: "ai", text: "Page Not Found" },
    message: { author: "ai", text: "That page doesn't exist." },
    homeLink: { author: "ai", text: "Back to home" },
  },

  buzzwordBingo: {
    metaDescription: {
      author: "ai",
      text: "Classic corporate buzzword bingo for your next meeting. One host calls words from a shared screen; everyone else plays along on their own device.",
    },
    intro: {
      author: "ai",
      text: "One person shares their screen and calls out buzzwords. Everyone else opens the Player view on their own device and marks their card. No sign-up, no room code — just open both pages and go.",
    },
    hostCard: {
      title: { author: "ai", text: "🖥️ Host" },
      subtitle: { author: "ai", text: "Share this screen with the group" },
      body: { author: "ai", text: "Reveals buzzwords one at a time for everyone to hear." },
    },
    playerCard: {
      title: { author: "ai", text: "🎟️ Player" },
      subtitle: { author: "ai", text: "Open on your own device" },
      body: { author: "ai", text: "Generates your own card. Tap words as the host calls them." },
    },
    host: {
      metaDescription: {
        author: "ai",
        text: "Host view for Buzzword Bingo — share this screen with the group.",
      },
      /** Big heading before the first word is called. */
      notStarted: { author: "ai", text: "Ready when you are" },
      nothingCalled: { author: "ai", text: "Nothing called yet." },
    },
    player: {
      metaDescription: {
        author: "ai",
        text: "Player view for Buzzword Bingo — mark your card as the host calls words.",
      },
      howToPlay: {
        author: "ai",
        text: "Tap a square as you hear the host call it out. Get five in a row — across, down, or diagonal — to win.",
      },
    },
  },
} as const satisfies CopyTree;

/** Any nesting of entries, arrays of entries and groups. */
type CopyTree = { readonly [key: string]: CopyEntry | readonly CopyEntry[] | CopyTree };
