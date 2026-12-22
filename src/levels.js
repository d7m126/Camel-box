// Shared starting layout for the basic flexbox levels.
const commonDefaults = ["flex-row", "flex-nowrap", "justify-start", "content-start"];

// Utility lists shown in the guide when a level introduces a new family.
const justifyUtilities = [
  ["justify-start", "Items align to the left side of the container."],
  ["justify-end", "Items align to the right side of the container."],
  ["justify-center", "Items align at the center of the container."],
  ["justify-between", "Items display with equal spacing between them."],
  ["justify-around", "Items display with equal spacing around them."],
];
const itemsUtilities = [
  ["items-start", "Items align to the top of the container."],
  ["items-end", "Items align to the bottom of the container."],
  ["items-center", "Items align at the vertical center of the container."],
  ["items-baseline", "Items display at the baseline of the container."],
  ["items-stretch", "Items are stretched to fit the container."],
];
const directionUtilities = [
  ["flex-row", "Items are placed in a row."],
  ["flex-row-reverse", "Items are placed in a reversed row."],
  ["flex-col", "Items are placed from top to bottom."],
  ["flex-col-reverse", "Items are placed from bottom to top."],
];
const wrapUtilities = [
  ["flex-nowrap", "Every item is fit to a single line."],
  ["flex-wrap", "Items wrap around to additional lines."],
  ["flex-wrap-reverse", "Items wrap around to additional lines in reverse."],
];
const contentUtilities = [
  ["content-start", "Lines are packed at the top of the container."],
  ["content-end", "Lines are packed at the bottom of the container."],
  ["content-center", "Lines are packed at the vertical center of the container."],
  ["content-between", "Lines display with equal spacing between them."],
  ["content-around", "Lines display with equal spacing around them."],
  ["content-stretch", "Lines are stretched to fit the container."],
];

// Instructions are adapted from Flexwind Froggy (MIT); see THIRD_PARTY_NOTICES.md.
// Text between `backticks` is shown as code.
// Level data for the game, grouped by the flexbox concept being practiced.
export const levels = [
  // Main-axis distribution
  {
    title: "Send one camel to the end",
    axis: "justify",
    instruction:
      "Welcome to Camel Box, where you help the camels with Tailwind CSS classes. Move this camel to the carpet on the right using the following utility classes:",
    utilities: justifyUtilities,
    note: "For example, `justify-end` will move the camel to the right.",
    colors: ["red"],
    defaults: commonDefaults,
    answer: ["justify-end"],
    initial: ["flex-row", "flex-nowrap", "justify-start", "content-start"],
  },
  {
    title: "Center the camels",
    axis: "justify",
    instruction:
      "Use Tailwind utility classes again to help these camels get to their carpets. These classes align items horizontally:",
    utilities: justifyUtilities,
    colors: ["red", "blue"],
    defaults: commonDefaults,
    answer: ["justify-center"],
    initial: ["flex-row", "flex-nowrap", "justify-start", "content-start"],
  },
  {
    title: "Space them around",
    axis: "justify",
    instruction:
      "Help all three camels find their carpets with Tailwind utilities. This time, the carpets have plenty of space around them. Click Show hint if you need help.",
    colors: ["red", "blue", "green"],
    defaults: commonDefaults,
    answer: ["justify-around"],
    initial: ["flex-row", "flex-nowrap", "justify-start", "content-start"],
  },
  {
    title: "Make the gaps equal",
    axis: "justify",
    instruction:
      "The carpets on the edges have drifted to the sides, increasing the space between them. Use a `justify` utility to make the spacing between camels even.",
    colors: ["red", "blue", "green"],
    defaults: commonDefaults,
    answer: ["justify-between"],
    initial: ["flex-row", "flex-nowrap", "justify-start", "content-start"],
  },
  // Cross-axis alignment
  {
    title: "Move the row down",
    axis: "items",
    instruction:
      "Use Tailwind utility classes to help the camels get to the bottom of the playground. These classes align items vertically:",
    utilities: itemsUtilities,
    colors: ["red", "blue", "green"],
    defaults: commonDefaults,
    answer: ["items-end"],
    initial: ["flex-row", "flex-nowrap", "justify-start", "content-start"],
  },
  {
    title: "Center on both axes",
    axis: "justify + items",
    instruction:
      "Lead the camel to the center of the playground. Combine utilities from `justify` and `items`.",
    colors: ["red"],
    defaults: commonDefaults,
    answer: ["justify-center", "items-center"],
    initial: ["flex-row", "flex-nowrap", "justify-start", "content-start"],
  },
  {
    title: "Combine spacing and alignment",
    axis: "justify + items",
    instruction:
      "The camels need to cross the playground again, this time to carpets with plenty of room around them. Combine `justify` and `items` utilities.",
    colors: ["red", "blue", "green"],
    defaults: commonDefaults,
    answer: ["justify-around", "items-end"],
    initial: ["flex-row", "flex-nowrap", "justify-start", "content-start"],
  },
  // Flex direction and combined alignment
  {
    title: "Reverse the row",
    axis: "flex",
    instruction:
      "Get the camels into the same order as their carpets using Tailwind's `flex` utilities. These classes define the layout direction:",
    utilities: directionUtilities,
    colors: ["red", "blue", "green"],
    defaults: commonDefaults,
    answer: ["flex-row-reverse"],
    initial: ["flex-row", "flex-nowrap", "justify-start", "content-start"],
  },
  {
    title: "Make a column",
    axis: "flex",
    instruction:
      "Help the camels find their column of carpets using Tailwind's `flex` utilities. These classes define the layout direction:",
    utilities: directionUtilities,
    colors: ["red", "blue", "green"],
    defaults: commonDefaults,
    answer: ["flex-col"],
    initial: ["flex-row", "flex-nowrap", "justify-start", "content-start"],
  },
  {
    title: "Reverse and move to the end",
    axis: "flex + justify",
    instruction:
      "Help the camels reach their own carpets. You will need utilities from both `flex` and `justify`. Reversing the direction also reverses where start and end appear.",
    colors: ["red", "blue", "green"],
    defaults: commonDefaults,
    answer: ["flex-row-reverse", "justify-end"],
    initial: ["flex-row", "flex-nowrap", "justify-start", "content-start"],
  },
  {
    title: "Move the column to the end",
    axis: "flex + justify",
    instruction:
      "Help the camels find their carpets using `flex` and `justify` utilities. In a column layout, the main axis runs vertically.",
    colors: ["red", "blue", "green"],
    defaults: commonDefaults,
    answer: ["flex-col", "justify-end"],
    initial: ["flex-row", "flex-nowrap", "justify-start", "content-start"],
  },
  {
    title: "Reverse and space a column",
    axis: "flex + justify",
    instruction:
      "Help the camels find their carpets using `flex` and `justify` utilities.",
    colors: ["red", "blue", "green"],
    defaults: commonDefaults,
    answer: ["flex-col-reverse", "justify-between"],
    initial: ["flex-row", "flex-nowrap", "justify-start", "content-start"],
  },
  {
    title: "Combine direction and alignment",
    axis: "flex + justify + items",
    instruction:
      "Help the camels find their carpets using utilities from `flex`, `justify`, and `items`.",
    colors: ["red", "blue", "green"],
    defaults: commonDefaults,
    answer: ["flex-row-reverse", "justify-center", "items-end"],
    initial: ["flex-row", "flex-nowrap", "justify-start", "content-start"],
  },
  // Per-item ordering and alignment
  {
    title: "Reorder one camel",
    axis: "order",
    instruction:
      "Changing the whole layout direction is not always enough. Use an `order` utility on an individual camel to match the carpet order. Click Show hint if you need help.",
    colors: ["red", "blue", "green"],
    defaults: ["flex-row", "flex-wrap", "justify-start", "items-start", "content-start"],
    answer: ["order-2"],
    initial: ["order-none"],
    itemIndex: 1,
    targetItemClasses: { 1: ["order-2"] },
  },
  {
    title: "Send one camel to the front",
    axis: "order",
    instruction:
      "Use an `order` utility to send the red camel to its carpet.",
    colors: ["green", "blue", "green", "red", "green"],
    defaults: ["flex-row", "flex-wrap", "justify-start", "items-start", "content-start"],
    answer: ["-order-1"],
    initial: ["order-none"],
    itemIndex: 3,
    targetItemClasses: { 3: ["-order-1"] },
  },
  {
    title: "Align one camel by itself",
    axis: "self",
    instruction:
      "You can also control one camel's position across the layout without moving the others. Use a `self` utility on the blue camel.",
    colors: ["green", "green", "blue", "green", "green"],
    defaults: ["flex-row", "flex-nowrap", "justify-start", "items-start", "content-start"],
    answer: ["self-end"],
    initial: ["self-auto"],
    itemIndex: 2,
    targetItemClasses: { 2: ["self-end"] },
  },
  {
    title: "Combine order and self alignment",
    axis: "order + self",
    instruction:
      "Combine `order` and `self` utilities to help the red camel reach its carpet.",
    colors: ["green", "red", "green", "blue", "green"],
    defaults: ["flex-row", "flex-nowrap", "justify-start", "items-start", "content-start"],
    answer: ["order-2", "self-end"],
    initial: ["order-none", "self-auto"],
    itemIndex: 1,
    targetItemClasses: { 1: ["order-2", "self-end"] },
  },
  // Wrapping and placement of wrapped lines
  {
    title: "Let the camels wrap",
    axis: "wrap",
    instruction:
      "Oh no! The camels are squeezed onto a single row of carpets. Spread them out using the `wrap` utilities:",
    utilities: wrapUtilities,
    colors: ["red", "blue", "green", "red", "blue", "green", "red"],
    defaults: ["flex-row", "flex-nowrap", "justify-start", "items-start", "content-start"],
    answer: ["flex-wrap"],
    initial: ["flex-nowrap"],
  },
  {
    title: "Wrap into columns",
    axis: "flex + wrap",
    instruction:
      "Help this caravan of camels form three orderly columns using a combination of `flex` and `wrap` utilities.",
    colors: [
      "green", "green", "green", "green", "green",
      "red", "red", "red", "red", "red",
      "blue", "blue", "blue", "blue", "blue",
    ],
    defaults: ["flex-row", "flex-nowrap", "justify-start", "items-start", "content-start"],
    answer: ["flex-col", "flex-wrap"],
    initial: ["flex-row", "flex-wrap"],
  },
  {
    title: "Repeat with direction and wrapping",
    axis: "flex + wrap",
    instruction:
      "Tailwind keeps direction and wrapping as separate utilities. Combine `flex` and `wrap` utilities to repeat the previous level.",
    colors: [
      "green", "green", "green", "green", "green",
      "red", "red", "red", "red", "red",
      "blue", "blue", "blue", "blue", "blue",
    ],
    defaults: ["flex-row", "flex-nowrap", "justify-start", "items-start", "content-start"],
    answer: ["flex-col", "flex-wrap"],
    initial: ["flex-row", "flex-wrap"],
  },
  {
    title: "Pack wrapped rows at the start",
    axis: "content",
    instruction:
      "The camels are spread across the playground, but the carpets are bunched at the top. Use the `content` utilities to set how multiple lines are spaced apart:",
    utilities: contentUtilities,
    note: "This only affects layouts with more than one line.",
    colors: Array(15).fill("green"),
    defaults: ["flex-row", "flex-wrap", "justify-start", "items-start", "content-end"],
    answer: ["content-start"],
    initial: ["content-stretch"],
  },
  {
    title: "Pack wrapped rows at the end",
    axis: "content",
    instruction:
      "Now the wind has bunched the carpets at the bottom. Use a `content` utility to guide the camels there.",
    colors: Array(15).fill("green"),
    defaults: ["flex-row", "flex-wrap", "justify-start", "items-start", "content-start"],
    answer: ["content-end"],
    initial: ["content-start"],
  },
  {
    title: "Center the wrapped columns",
    axis: "flex + content",
    instruction:
      "The camels have had a party, but it is time to go home. Combine `flex` and `content` utilities to get them to their carpets.",
    colors: [
      "red", "green", "green", "green", "green",
      "blue", "red", "green", "green", "green",
      "blue", "red", "green", "green", "green",
    ],
    defaults: ["flex-row", "flex-wrap", "justify-start", "items-start", "content-start"],
    answer: ["flex-col-reverse", "content-center"],
    initial: ["flex-row", "flex-wrap", "justify-start", "items-start", "content-start"],
  },
  {
    title: "Finish the flexbox course",
    axis: "flex + wrap + content + justify",
    instruction:
      "Bring the camels home one last time with the Tailwind utility families you have learned: `justify`, `items`, `flex`, `order`, `self`, `wrap`, and `content`.",
    colors: ["red", "green", "green", "green", "blue", "blue", "green"],
    defaults: ["flex-row", "flex-wrap", "justify-start", "items-start", "content-start"],
    answer: ["flex-col-reverse", "flex-wrap-reverse", "content-between", "justify-center"],
    initial: ["flex-row", "flex-wrap", "justify-start", "items-start", "content-start"],
  },
];
