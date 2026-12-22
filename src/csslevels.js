import { levels } from "./levels.js";

// Value lists shown in the guide when a level introduces a new property.
const justifyValues = [
  ["flex-start", "Items align to the left side of the container."],
  ["flex-end", "Items align to the right side of the container."],
  ["center", "Items align at the center of the container."],
  ["space-between", "Items display with equal spacing between them."],
  ["space-around", "Items display with equal spacing around them."],
];
const alignItemsValues = [
  ["flex-start", "Items align to the top of the container."],
  ["flex-end", "Items align to the bottom of the container."],
  ["center", "Items align at the vertical center of the container."],
  ["baseline", "Items display at the baseline of the container."],
  ["stretch", "Items are stretched to fit the container."],
];
const directionValues = [
  ["row", "Items are placed the same as the text direction."],
  ["row-reverse", "Items are placed opposite to the text direction."],
  ["column", "Items are placed top to bottom."],
  ["column-reverse", "Items are placed bottom to top."],
];
const wrapValues = [
  ["nowrap", "Every item is fit to a single line."],
  ["wrap", "Items wrap around to additional lines."],
  ["wrap-reverse", "Items wrap around to additional lines in reverse."],
];
const alignContentValues = [
  ["flex-start", "Lines are packed at the top of the container."],
  ["flex-end", "Lines are packed at the bottom of the container."],
  ["center", "Lines are packed at the vertical center of the container."],
  ["space-between", "Lines display with equal spacing between them."],
  ["space-around", "Lines display with equal spacing around them."],
  ["stretch", "Lines are stretched to fit the container."],
];

// Instructions are adapted from Flexbox Froggy (MIT); see THIRD_PARTY_NOTICES.md.
// Text between `backticks` is shown as code.
// `answer` is the CSS the player types. `base` is CSS the container already has.
const cssText = [
  // justify-content
  {
    instruction:
      "Welcome to Camel Box, a game where you help the camels by writing CSS code! Guide this camel to the carpet on the right by using the `justify-content` property, which aligns items horizontally and accepts the following values:",
    utilities: justifyValues,
    note: "For example, `justify-content: flex-end;` will move the camel to the right.",
    answer: "justify-content: flex-end;",
  },
  {
    instruction:
      "Use `justify-content` again to help these camels get to their carpets. Remember that this CSS property aligns items horizontally and accepts the following values:",
    utilities: justifyValues,
    answer: "justify-content: center;",
  },
  {
    instruction:
      "Help all three camels find their carpets just by using `justify-content`. This time, the carpets have lots of space all around them. Click Show hint if you need help.",
    answer: "justify-content: space-around;",
  },
  {
    instruction:
      "Now the carpets on the edges have drifted to the sides, increasing the space between them. Use `justify-content`. This time, the carpets have equal spacing between them.",
    answer: "justify-content: space-between;",
  },
  // align-items
  {
    instruction:
      "Now use `align-items` to help the camels get to the bottom of the playground. This CSS property aligns items vertically and accepts the following values:",
    utilities: alignItemsValues,
    answer: "align-items: flex-end;",
  },
  {
    instruction:
      "Lead the camel to the center of the playground using a combination of `justify-content` and `align-items`.",
    answer: "justify-content: center; align-items: center;",
  },
  {
    instruction:
      "The camels need to cross the playground again, this time for some carpets with plenty of space around them. Use a combination of `justify-content` and `align-items`.",
    answer: "justify-content: space-around; align-items: flex-end;",
  },
  // flex-direction
  {
    instruction:
      "The camels need to get in the same order as their carpets using `flex-direction`. This CSS property defines the direction items are placed in the container, and accepts the following values:",
    utilities: directionValues,
    answer: "flex-direction: row-reverse;",
  },
  {
    instruction:
      "Help the camels find their column of carpets using `flex-direction`. This CSS property defines the direction items are placed in the container, and accepts the following values:",
    utilities: directionValues,
    answer: "flex-direction: column;",
  },
  {
    instruction:
      "Help the camels get to their own carpets. Although they seem close, it will take both `flex-direction` and `justify-content` to get them there.",
    note: "Notice that when you set the direction to a reversed row or column, start and end are also reversed.",
    answer: "flex-direction: row-reverse; justify-content: flex-end;",
  },
  {
    instruction:
      "Help the camels find their carpets using `flex-direction` and `justify-content`.",
    note: "Notice that when the flex direction is a column, `justify-content` changes to the vertical and `align-items` to the horizontal.",
    answer: "flex-direction: column; justify-content: flex-end;",
  },
  {
    instruction:
      "Help the camels find their carpets using `flex-direction` and `justify-content`.",
    answer: "flex-direction: column-reverse; justify-content: space-between;",
  },
  {
    instruction:
      "Help the camels find their carpets using `flex-direction`, `justify-content`, and `align-items`.",
    answer: "flex-direction: row-reverse; justify-content: center; align-items: flex-end;",
  },
  // order and align-self: the player styles one camel
  {
    instruction:
      "Sometimes reversing the row or column order of a container is not enough. In these cases, we can apply the `order` property to individual items. By default, items have a value of 0, but we can use this property to also set it to a positive or negative integer value (-2, -1, 0, 1, 2).",
    note: "Use the `order` property to reorder the camels according to their carpets.",
    answer: "order: 2;",
  },
  {
    instruction: "Use the `order` property to send the red camel to its carpet.",
    answer: "order: -1;",
  },
  {
    instruction:
      "Another property you can apply to individual items is `align-self`. This property accepts the same values as `align-items` and its value for the specific item.",
    base: ["align-items: flex-start;"],
    answer: "align-self: flex-end;",
  },
  {
    instruction:
      "Combine `order` with `align-self` to help the red camel to its destination.",
    base: ["align-items: flex-start;"],
    answer: "align-self: flex-end; order: 2;",
  },
  // flex-wrap and flex-flow
  {
    instruction:
      "Oh no! The camels are all squeezed onto a single row of carpets. Spread them out using the `flex-wrap` property, which accepts the following values:",
    utilities: wrapValues,
    answer: "flex-wrap: wrap;",
  },
  {
    instruction:
      "Help this caravan of camels form three orderly columns using a combination of `flex-direction` and `flex-wrap`.",
    answer: "flex-direction: column; flex-wrap: wrap;",
  },
  {
    instruction:
      "The two properties `flex-direction` and `flex-wrap` are used so often together that the shorthand property `flex-flow` was created to combine them. This shorthand property accepts the value of the two properties separated by a space.",
    note: "For example, you can use `flex-flow: row wrap` to set rows and wrap them. Try using `flex-flow` to repeat the previous level.",
    answer: "flex-flow: column wrap;",
  },
  // align-content
  {
    instruction:
      "The camels are spread all over the playground, but the carpets are bunched at the top. You can use `align-content` to set how multiple lines are spaced apart from each other. This property takes the following values:",
    utilities: alignContentValues,
    note: "This can be confusing, but `align-content` determines the spacing between lines, while `align-items` determines how the items as a whole are aligned within the container. When there is only one line, `align-content` has no effect.",
    base: ["flex-wrap: wrap;"],
    answer: "align-content: flex-start;",
  },
  {
    instruction:
      "Now the wind has bunched the carpets at the bottom. Use `align-content` to guide the camels there.",
    base: ["flex-wrap: wrap;"],
    answer: "align-content: flex-end;",
  },
  {
    instruction:
      "The camels have had a party, but it is time to go home. Use a combination of `flex-direction` and `align-content` to get them to their carpets.",
    base: ["flex-wrap: wrap;"],
    answer: "flex-direction: column-reverse; align-content: center;",
  },
  {
    instruction:
      "Bring the camels home one last time by using the CSS properties you've learned: `justify-content`, `align-items`, `flex-direction`, `order`, `align-self`, `flex-wrap`, `flex-flow`, and `align-content`.",
    answer:
      "flex-direction: column-reverse; flex-wrap: wrap-reverse; align-content: space-between; justify-content: center;",
  },
];

// Each CSS level reuses the title and camels of the Tailwind level with the same number.
export const cssLevels = cssText.map((text, index) => {
  const { title, colors, itemIndex } = levels[index];
  return { title, colors, itemIndex, base: [], ...text };
});
