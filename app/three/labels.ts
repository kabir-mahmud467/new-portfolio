/**
 * Tiny shared registry between the DOM planet labels and the WebGL scene.
 * The scene projects each body's label anchor to screen space every frame and
 * moves the matching DOM node; hovering either the mesh or the label lights
 * both up.
 */
export const labelEls = new Map<string, HTMLElement>();

export function setLabelHighlight(route: string | null) {
  labelEls.forEach((el, key) => {
    el.classList.toggle("is-hover", key === route);
  });
}
