// Classes that match the starting layout, so the editor leaves them out.
const quietDefaults = ["flex-row", "flex-nowrap", "justify-start", "content-start"];
const maxCamelsShown = 3;

function camelTag(color) {
  return `  <div class="camel ${color}"></div>`;
}

// Build the HTML shown before and after the player's classes in the code editor.
// `containerClasses` are the level's classes that the answer does not replace.
export function editorCode(level, containerClasses) {
  const container = ["flex", ...containerClasses.filter((name) => !quietDefaults.includes(name))];
  const opening = `<div class="${container.join(" ")}`;
  const camels = level.colors.map(camelTag);

  // Item levels: the player types inside the selected camel's class attribute.
  if (level.itemIndex !== undefined) {
    return {
      before: [
        `${opening}">`,
        ...camels.slice(0, level.itemIndex),
        `  <div class="camel ${level.colors[level.itemIndex]}`,
      ],
      after: [`  "></div>`, ...camels.slice(level.itemIndex + 1), "</div>"],
    };
  }

  // Container levels: the player types inside the parent's class attribute.
  const hiddenCamels = camels.length - maxCamelsShown;
  return {
    before: [opening],
    after: [
      `">`,
      ...camels.slice(0, maxCamelsShown),
      ...(hiddenCamels > 0 ? [`  <!-- ${hiddenCamels} more -->`] : []),
      "</div>",
    ],
  };
}

// Build the CSS shown before and after the player's code in vanilla CSS mode.
export function cssEditorCode(level) {
  const before = ["#playground {", ...["display: flex;", ...level.base].map((line) => `  ${line}`)];

  // Item levels: the player types inside the selected camel's own rule.
  if (level.itemIndex !== undefined) {
    before.push("}", "", `.${level.colors[level.itemIndex]} {`);
  }
  return { before, after: ["}"] };
}
