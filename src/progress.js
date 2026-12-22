const storageKey = "camel-box-progress";

// Read the saved game. Missing or broken data falls back to a new game.
export function loadProgress(levelCount) {
  let saved = {};
  try {
    saved = JSON.parse(localStorage.getItem(storageKey)) ?? {};
  } catch {
    // Storage is blocked or the data is broken: start a new game.
  }

  const levelIndex = (value) =>
    Number.isInteger(value) ? Math.min(Math.max(value, 0), levelCount - 1) : 0;
  const text = (value) => (typeof value === "string" ? value : "");
  const level = levelIndex(saved.level);

  return {
    mode: saved.mode === "css" ? "css" : "tailwind",
    level, // the level on screen (0 is level 1)
    reached: Math.max(level, levelIndex(saved.reached)), // the furthest unlocked level
    typed: { tailwind: text(saved.typed?.tailwind), css: text(saved.typed?.css) },
  };
}

export function saveProgress(progress) {
  try {
    localStorage.setItem(storageKey, JSON.stringify(progress));
  } catch {
    // Storage is blocked: the game still works, it just cannot save.
  }
}
