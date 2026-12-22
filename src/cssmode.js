// The only properties the player can set (flex-flow is read as direction + wrap).
const allowedProperties = [
  "justify-content",
  "align-items",
  "align-content",
  "flex-direction",
  "flex-wrap",
  "order",
  "align-self",
];

// Replace an element's flex styles. The browser skips code that is not valid yet.
export function setFlexStyles(element, css) {
  const typed = document.createElement("div");
  typed.style.cssText = css;
  element.style.cssText = "";
  allowedProperties.forEach((property) => {
    element.style.setProperty(property, typed.style.getPropertyValue(property));
  });
}

// Solved when every carpet has a camel of its color on it, so any correct CSS wins.
export function camelsOnCarpets(camels, carpets, colors) {
  const waiting = [...camels.children].map((slot, index) => ({ slot, color: colors[index] }));
  return [...carpets.children].every((carpet, index) => {
    const match = waiting.findIndex(
      ({ slot, color }) =>
        color === colors[index] &&
        Math.abs(slot.offsetLeft - carpet.offsetLeft) <= 2 &&
        Math.abs(slot.offsetTop - carpet.offsetTop) <= 2,
    );
    if (match === -1) {
      return false;
    }
    waiting.splice(match, 1);
    return true;
  });
}
