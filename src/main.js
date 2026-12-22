import "./style.css";

// Render the game interface into the page mount point.
const html = String.raw;
document.querySelector("#app").innerHTML = /*html*/ html`
  <!-- Main page layout and title -->
<main class="min-h-dvh bg-page px-3 py-3 font-display text-ink sm:px-6 sm:py-4">
<header class="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
        <div class="flex flex-col justify-center items-center">
          <h1 class="text-4xl tracking-wide text-accent [text-shadow:3px_3px_0_#fff] sm:text-5xl">Camel Box</h1>
        </div>
      </header>  
<div id="bodylayout" class="mx-auto mt-4 flex max-w-[1200px] flex-col gap-4 wide:grid wide:grid-cols-[minmax(0,1fr)_var(--board)] wide:gap-x-6">
    <!-- Scene layers for the camel pieces and carpets -->
    <section id="gamebox" class="wide:col-start-2 wide:row-start-1 wide:self-start overflow-hidden">
      <div id="scenelayout">
        <div id="scene"
          class="game-board @container relative isolate mx-auto aspect-square w-full overflow-hidden border-4 border-ink bg-board">
          <h2 id="level-title"
            class="mx-auto mt-1.5 w-fit max-w-[calc(100%-1rem)]  px-2 py-1 text-center text-[clamp(0.6875rem,3.2cqw,1rem)]/6 text-ink sm:px-4">
            Send one camel to the end
          </h2>
          <!-- Square play area, kept between the title and the arrows so they never overlap -->
          <div class="absolute bottom-11 left-1/2 aspect-square h-[calc(100%-5.5rem)] -translate-x-1/2">
            <div id="camels" class="absolute inset-0 z-20 flex h-full w-full flex-nowrap"></div>
            <div id="back" class="absolute inset-0 z-10 flex h-full w-full flex-nowrap"></div>
          </div>
          <!-- Level arrows: same gap from the bottom as the title has from the top -->
          <nav class="absolute bottom-1.5 left-1/2 z-30 flex h-8 w-fit -translate-x-1/2 items-center bg-panel text-ink"
            aria-label="Level navigation">
            <button id="previous-level" type="button" aria-label="Previous level"
              class="grid size-8 place-items-center text-lg transition hover:bg-soft active:translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent disabled:cursor-not-allowed disabled:opacity-40"
              disabled>
              &larr;
            </button>
            <span class="whitespace-nowrap px-3 text-sm sm:text-base">
              Level <span id="level-number">1</span><span class="px-1 text-muted">/</span><span
                id="level-total">24</span>
            </span>
            <button id="next-level" type="button" aria-label="Next level"
              class="grid size-8 place-items-center bg-accent text-lg text-white transition hover:bg-accent-dark active:translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent disabled:cursor-not-allowed disabled:bg-transparent disabled:text-ink disabled:opacity-40"
              disabled>
              &rarr;
            </button>
          </nav>
          <div id="next-level-prompt" hidden
            class="pointer-events-none absolute inset-0 z-30 grid place-items-center p-4">
            <p id="next-level-prompt-text" role="status" aria-live="polite"
              class="px-5 py-3 text-center text-xl text-white sm:text-2xl">
              Right !, next ->
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- Chat: same grid row as the board, so their top and bottom edges line up -->
    <div id="chat-side" class="mx-auto flex w-full max-w-[34rem] min-w-0 flex-col justify-between gap-4 wide:col-start-1 wide:row-start-1 wide:mr-0 wide:h-0 wide:min-h-full wide:max-w-[44rem]">
      <!-- Chat panel with the class input -->
      <aside id="info" aria-label="Code editor"
        class="group flex shrink-0 flex-col gap-2 border-4 border-ink bg-panel p-2 text-muted sm:gap-3 sm:p-4">
        <!-- Code editor: the player's classes go inside the level's HTML.
             Only the input row shows until the player uses it; then the rest opens. -->
        <div id="editor" class="shrink-0 border-2 border-muted bg-panel font-mono text-[0.8125rem]/6 transition focus-within:border-accent">
          <div class="flex">
            <div id="editor-lines" aria-hidden="true"
              class="shrink-0 whitespace-pre bg-board px-2 py-2 text-right text-ink group-not-data-open:hidden"></div>
            <div class="min-w-0 flex-1 overflow-x-auto px-3 py-2">
              <pre id="editor-before" class="font-mono group-not-data-open:hidden"></pre>
              <div class="flex h-6 items-center gap-2 bg-soft pl-4">
                <label id="class-label" for="userinput" class="sr-only">Enter Tailwind classes</label>
                <span id="class-prefix" aria-hidden="true" class="shrink-0 font-bold text-accent">&gt;</span>
                <input id="userinput" type="text" autocomplete="off" autocapitalize="none" spellcheck="false"
                  aria-label="Tailwind classes for the selected flex element"
                  class="h-6 min-w-0 flex-1 border-0 bg-transparent text-base text-ink outline-none placeholder:text-muted"
                  placeholder="type tailwind classes here" />
              </div>
              <pre id="editor-after" class="font-mono group-not-data-open:hidden"></pre>
            </div>
          </div>
        </div>
      </aside>

      <!-- Guide: always visible, with the mode switch joined to its top -->
      <div class="flex min-h-0 flex-col wide:order-first">
        <!-- Choose what the player writes -->
        <div id="mode-switch" role="group" aria-label="Choose what to write" class="grid shrink-0 grid-cols-2 border-4 border-b-0 border-ink bg-panel">
            <button type="button" data-mode="tailwind" aria-pressed="true"
              class="px-3 py-2 text-sm text-ink transition hover:bg-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent aria-pressed:bg-accent aria-pressed:text-white">
              Tailwind
            </button>
            <button type="button" data-mode="css" aria-pressed="false"
              class="px-3 py-2 text-sm text-ink transition hover:bg-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent aria-pressed:bg-accent aria-pressed:text-white">
              Vanilla CSS
            </button>
        </div>
        <aside id="chat-messages" aria-label="Guide"
          class="min-h-0 space-y-3 overflow-y-auto border-4 border-ink bg-panel p-3 text-muted sm:p-4">
          <div class="flex-col items-start gap-2">
            <span class=" shrink-0 bg-accent px-2 py-1 text-sm text-white">
              Guide
            </span>
            <p id="level-instruction" class="pt-0.5 font-sans text-base leading-6 text-ink">
              Use a justify utility to move the camel to the far end of its row.
            </p>
          </div>
          <div id="level-meaning" class="bg-soft px-3 py-2 font-sans text-sm leading-6 text-muted"></div>
          <button id="show-hint" type="button" aria-expanded="false" aria-controls="hint-content"
            class="w-fit px-2 py-1 font-sans text-sm font-semibold text-accent underline underline-offset-4 transition hover:bg-soft hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent">
            Show hint
          </button>
          <p id="hint-content" hidden class="px-2 font-sans text-sm leading-6 text-muted">
            Hint: use
            <code id="level-hint" class="bg-soft px-1.5 py-0.5 font-mono font-semibold text-accent">justify-end</code>
            to move the camel.
          </p>
        </aside>
      </div>
    </div>
  </div>
</main>
`;
