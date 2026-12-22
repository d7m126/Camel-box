import { levels } from "./levels.js";
import { cssLevels } from "./csslevels.js";
import { camelsOnCarpets, setFlexStyles } from "./cssmode.js";
import { cssEditorCode, editorCode } from "./editor.js";
import { loadProgress, saveProgress } from "./progress.js";

// Camel and carpet pictures. Vite adds them to the published build and gives their final URLs.
const pictures = import.meta.glob("./imges/*.png", { eager: true, query: "?url", import: "default" });

// Shared classes and utility groups used to build the flex layouts.
const structuralClasses = "absolute inset-0 flex h-full w-full";
const camelSlotClasses = "relative aspect-square h-1/5 w-1/5 shrink-0";
// In CSS mode camels can shrink, as they do in plain flexbox.
const cssSlotClasses = "relative aspect-square h-1/5 w-1/5 min-h-0 min-w-0";
const utilityGroups = [
  ["justify-", "justify"],
  ["items-", "items"],
  ["flex-row", "direction"],
  ["flex-col", "direction"],
  ["flex-wrap", "wrap"],
  ["flex-nowrap", "wrap"],
  ["content-", "content"],
  ["order-", "order"],
  ["-order-", "order"],
  ["self-", "self"],
];

// Class helpers identify and replace utilities within the same group.
function utilityGroup(className) {
  return utilityGroups.find(([prefix]) => className.startsWith(prefix))?.[1];
}

function mergeClasses(defaults, overrides) {
  const replacedGroups = new Set(
    overrides.map(utilityGroup).filter((group) => group !== undefined),
  );
  return [
    ...defaults.filter((className) => !replacedGroups.has(utilityGroup(className))),
    ...overrides,
  ];
}

function parseClasses(value) {
  return [...new Set(value.trim().split(/\s+/).filter(Boolean))];
}

function classesMatch(actual, expected) {
  return actual.length === expected.length && expected.every((item) => actual.includes(item));
}

// Turn text with `backticks` into text and <code> elements.
function richText(text) {
  return text.split("`").map((part, index) => {
    if (index % 2 === 0) {
      return document.createTextNode(part);
    }
    const code = document.createElement("code");
    code.className = "font-mono font-semibold text-accent";
    code.textContent = part;
    return code;
  });
}

// Create one camel or carpet slot for the scene.
function createSlot(color, kind, slotClasses = camelSlotClasses) {
  const slot = document.createElement("div");
  slot.className = slotClasses;
  const image = document.createElement("div");
  image.className = "h-full w-full bg-center bg-no-repeat";
  image.style.backgroundImage = `url("${pictures[`./imges/${kind}-${color}.png`]}")`;
  image.style.backgroundSize = kind === "carpet" ? "90% 100%" : "90% 90%";
  slot.append(image);
  return slot;
}

// Connect the game controls and initialize the first level.
export function initializeGame() {
  const input = document.getElementById("userinput");
  const chatPanel = document.getElementById("info");
  const chatMessages = document.getElementById("chat-messages");
  const camels = document.getElementById("camels");
  const carpets = document.getElementById("back");
  const levelNumber = document.getElementById("level-number");
  const levelTotal = document.getElementById("level-total");
  const nextLevelPrompt = document.getElementById("next-level-prompt");
  const nextLevelPromptText = document.getElementById("next-level-prompt-text");
  const levelTitle = document.getElementById("level-title");
  const levelInstruction = document.getElementById("level-instruction");
  const levelMeaning = document.getElementById("level-meaning");
  const levelHint = document.getElementById("level-hint");
  const hintContent = document.getElementById("hint-content");
  const classLabel = document.getElementById("class-label");
  const showHintButton = document.getElementById("show-hint");
  const previousButton = document.getElementById("previous-level");
  const nextButton = document.getElementById("next-level");
  const modeButtons = [...document.querySelectorAll("#mode-switch [data-mode]")];
  const editorLines = document.getElementById("editor-lines");
  const editorBefore = document.getElementById("editor-before");
  const editorAfter = document.getElementById("editor-after");

  if (
    !(input instanceof HTMLInputElement) ||
    !(chatPanel instanceof HTMLElement) ||
    !(chatMessages instanceof HTMLElement) ||
    !camels ||
    !carpets ||
    !levelNumber ||
    !levelTotal ||
    !(nextLevelPrompt instanceof HTMLElement) ||
    !nextLevelPromptText ||
    !levelTitle ||
    !levelInstruction ||
    !levelMeaning ||
    !levelHint ||
    !hintContent ||
    !classLabel ||
    !(showHintButton instanceof HTMLButtonElement) ||
    !(previousButton instanceof HTMLButtonElement) ||
    !(nextButton instanceof HTMLButtonElement) ||
    !editorLines ||
    !editorBefore ||
    !editorAfter ||
    modeButtons.length === 0
  ) {
    throw new Error("Game UI is missing a required element.");
  }

  // Continue from the saved game, or start at level 1 in Tailwind mode.
  const progress = loadProgress(levels.length);
  let currentLevel = progress.level;
  let mode = progress.mode; // "tailwind" or "css"

  function getLevel() {
    return (mode === "css" ? cssLevels : levels)[currentLevel];
  }

  levelTotal.textContent = String(levels.length);

  // The full editor shows only while the player is using it.
  function setEditorOpen(open) {
    chatPanel.toggleAttribute("data-open", open);
  }

  // Using the guide (for example, its hint) should not close the editor.
  function isInGame(node) {
    return chatPanel.contains(node) || chatMessages.contains(node);
  }

  function layoutClasses(defaults, overrides, layer) {
    return `${structuralClasses} ${mergeClasses(defaults, overrides).join(" ")} ${layer}`;
  }

  // Animate camel positions after a layout change.
  function animateCamelUpdate(update) {
    const camelSlots = [...camels.children];
    const previousRects = camelSlots.map((slot) => slot.getBoundingClientRect());

    camelSlots.forEach((slot) => {
      slot.getAnimations().forEach((animation) => animation.cancel());
    });
    update();

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    camelSlots.forEach((slot, index) => {
      const nextRect = slot.getBoundingClientRect();
      const translateX = previousRects[index].left - nextRect.left;
      const translateY = previousRects[index].top - nextRect.top;

      if (Math.abs(translateX) < 1 && Math.abs(translateY) < 1) {
        return;
      }

      slot.animate(
        [
          { transform: `translate(${translateX}px, ${translateY}px)` },
          { transform: "translate(0, 0)" },
        ],
        {
          duration: 450,
          easing: "cubic-bezier(0.22, 1, 0.36, 1)",
        },
      );
    });
  }

  // Show the level's instruction, plus its utility list and note when it has them.
  function renderGuide(level) {
    const { utilities = [], note } = level;
    levelInstruction.replaceChildren(...richText(level.instruction));

    const list = document.createElement("ul");
    list.className = "space-y-1";
    utilities.forEach(([name, description]) => {
      const item = document.createElement("li");
      item.append(...richText(`\`${name}\`: ${description}`));
      list.append(item);
    });
    levelMeaning.replaceChildren(list);

    if (note) {
      const paragraph = document.createElement("p");
      paragraph.className = "mt-2";
      paragraph.append(...richText(note));
      levelMeaning.append(paragraph);
    }
    levelMeaning.hidden = utilities.length === 0 && !note;
    chatMessages.scrollTop = 0;
  }

  // The level's classes that the answer does not replace.
  function visibleDefaults(level) {
    const answerGroups = new Set(level.answer.map(utilityGroup));
    return level.defaults.filter((className) => !answerGroups.has(utilityGroup(className)));
  }

  // Show the current level's code around the input.
  function renderEditor(level) {
    const { before, after } =
      mode === "css" ? cssEditorCode(level) : editorCode(level, visibleDefaults(level));
    const lineCount = before.length + 1 + after.length;

    editorBefore.textContent = before.join("\n");
    editorAfter.textContent = after.join("\n");
    editorLines.textContent = Array.from({ length: lineCount }, (_, index) => index + 1).join("\n");
  }

  // CSS mode: put the player's code on the container, or on one camel in item levels.
  function applyCss(layer, level, css) {
    const base = level.base.join(" ");
    if (level.itemIndex === undefined) {
      setFlexStyles(layer, `${base} ${css}`);
      return;
    }
    setFlexStyles(layer, base);
    setFlexStyles(layer.children[level.itemIndex], css);
  }

  function renderCssScene(level) {
    camels.className = `${structuralClasses} z-20`;
    carpets.className = `${structuralClasses} z-10`;
    camels.replaceChildren(
      ...level.colors.map((color) => createSlot(color, "camel", cssSlotClasses)),
    );
    carpets.replaceChildren(
      ...level.colors.map((color) => createSlot(color, "carpet", cssSlotClasses)),
    );
    applyCss(camels, level, "");
    applyCss(carpets, level, level.answer);
  }

  function renderTailwindScene(level) {
    camels.style.cssText = "";
    carpets.style.cssText = "";
    const itemLevel = level.itemIndex !== undefined;
    const targetContainerClasses = itemLevel
      ? level.defaults
      : mergeClasses(level.defaults, level.answer);
    const initialContainerClasses = itemLevel
      ? level.defaults
      : mergeClasses(level.defaults, level.initial);

    camels.replaceChildren(
      ...level.colors.map((color, index) => {
        const slot = createSlot(color, "camel");
        if (itemLevel && index === level.itemIndex) {
          level.initial.forEach((className) => slot.classList.add(className));
        }
        return slot;
      }),
    );
    carpets.replaceChildren(
      ...level.colors.map((color, index) => {
        const slot = createSlot(color, "carpet");
        level.targetItemClasses?.[index]?.forEach((className) => {
          slot.classList.add(className);
        });
        return slot;
      }),
    );
    camels.className = layoutClasses(initialContainerClasses, [], "z-20");
    carpets.className = layoutClasses(targetContainerClasses, [], "z-10");
  }

  // Populate the scene and controls with the current level.
  function renderLevel() {
    const level = getLevel();
    const cssMode = mode === "css";
    if (cssMode) {
      renderCssScene(level);
    } else {
      renderTailwindScene(level);
    }

    modeButtons.forEach((button) => {
      button.setAttribute("aria-pressed", String(button.dataset.mode === mode));
    });
    levelNumber.textContent = String(currentLevel + 1);
    levelTitle.textContent = level.title;
    renderGuide(level);
    levelHint.textContent = cssMode ? level.answer : level.answer.join(" ");

    const codeName = cssMode ? "CSS" : "Tailwind classes";
    classLabel.textContent = `Enter ${codeName}`;
    input.placeholder = cssMode ? "type css here" : "type tailwind classes here";
    input.setAttribute(
      "aria-label",
      level.itemIndex !== undefined
        ? `${codeName} for camel ${level.itemIndex + 1}`
        : `${codeName} for the camel flex container`,
    );
    hintContent.hidden = true;
    showHintButton.textContent = "Show hint";
    showHintButton.setAttribute("aria-expanded", "false");
    renderEditor(level);
    previousButton.disabled = currentLevel === 0;

    // Bring back what the player typed on this level in this mode.
    input.value = progress.typed[mode];
    showResult(false);
    if (input.value) {
      applyInput();
    }
    saveProgress(progress);
  }

  // Apply the entered code and check whether the level is complete.
  function applyInput() {
    const level = getLevel();
    if (mode === "css") {
      animateCamelUpdate(() => applyCss(camels, level, input.value));
      showResult(camelsOnCarpets(camels, carpets, level.colors));
      return;
    }

    const enteredClasses = parseClasses(input.value);
    const itemLevel = level.itemIndex !== undefined;

    animateCamelUpdate(() => {
      if (itemLevel) {
        const selectedCamel = camels.children[level.itemIndex];
        [...camels.children].forEach((camel) => {
          camel.className = camelSlotClasses;
        });
        const activeItemClasses = enteredClasses.length ? enteredClasses : level.initial;
        activeItemClasses.forEach((className) => {
          selectedCamel.classList.add(className);
        });
        return;
      }

      const activeClasses = enteredClasses.length ? enteredClasses : level.initial;
      camels.className = layoutClasses(level.defaults, activeClasses, "z-20");
    });

    showResult(classesMatch(enteredClasses, level.answer));
  }

  // Unlock the next level when the current one is solved.
  function showResult(complete) {
    if (complete) {
      progress.reached = Math.max(progress.reached, Math.min(currentLevel + 1, levels.length - 1));
    }
    nextButton.disabled = currentLevel >= progress.reached;
    nextLevelPrompt.hidden = !complete;
    nextLevelPromptText.textContent =
      currentLevel === levels.length - 1
        ? "All levels complete!"
        : "Correct, next ->";
  }

  // Open another level with an empty input in both modes.
  function goToLevel(index) {
    currentLevel = index;
    progress.level = index;
    progress.typed = { tailwind: "", css: "" };
    renderLevel();
  }

  // Switch between Tailwind and vanilla CSS on the same level, keeping what was typed in each.
  modeButtons.forEach((button) => {
    button.addEventListener("click", () => {
      if (button.dataset.mode !== mode) {
        mode = button.dataset.mode;
        progress.mode = mode;
        renderLevel();
      }
    });
  });

  // Wire up navigation, hints, and keyboard input.
  previousButton.addEventListener("click", () => {
    if (currentLevel > 0) {
      goToLevel(currentLevel - 1);
    }
  });

  nextButton.addEventListener("click", () => {
    if (!nextButton.disabled && currentLevel < levels.length - 1) {
      goToLevel(currentLevel + 1);
    }
  });

  input.addEventListener("input", () => {
    progress.typed[mode] = input.value;
    applyInput();
    saveProgress(progress);
  });
  input.addEventListener("focus", () => setEditorOpen(true));
  chatPanel.addEventListener("focusout", (event) => {
    const nextTarget = event.relatedTarget;
    if (nextTarget instanceof Node && isInGame(nextTarget)) {
      return;
    }

    if (nextTarget !== null) {
      setEditorOpen(false);
    }
  });
  document.addEventListener("pointerdown", (event) => {
    if (event.target instanceof Node && !isInGame(event.target)) {
      setEditorOpen(false);
    }
  });
  showHintButton.addEventListener("click", () => {
    const revealHint = hintContent.hidden;
    hintContent.hidden = !revealHint;
    showHintButton.textContent = revealHint ? "Hide hint" : "Show hint";
    showHintButton.setAttribute("aria-expanded", String(revealHint));
    if (revealHint) {
      chatMessages.scrollTop = chatMessages.scrollHeight;
    }
  });
  input.addEventListener("keydown", (event) => {
    if (
      event.key === "Enter" &&
      !nextLevelPrompt.hidden && // solved now, not only unlocked earlier
      currentLevel < levels.length - 1
    ) {
      goToLevel(currentLevel + 1);
    }
  });

  renderLevel();
}
