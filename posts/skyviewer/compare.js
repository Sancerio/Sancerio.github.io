const expandIcon = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6"/></svg>';

for (const frame of document.querySelectorAll(".compare")) {
  const slider = frame.querySelector("input");
  const figure = frame.closest("figure");
  const title = slider.getAttribute("aria-label").split(".")[0];
  const viewer = document.createElement("div");
  viewer.className = "viewer";
  frame.before(viewer);
  viewer.append(frame);
  const tools = document.createElement("div");
  tools.className = "tools";
  tools.setAttribute("role", "group");
  tools.setAttribute("aria-label", title + " view");
  const plain = figure.classList.contains("chart") ? "Sky" : "Photo";
  const modes = [[plain, 100], ["Compare", 26], ["Map", 0]];
  const buttons = modes.map(([name, value]) => {
    const button = document.createElement("button");
    button.textContent = name;
    button.addEventListener("click", () => {
      slider.value = value;
      update();
    });
    tools.append(button);
    return button;
  });
  function update() {
    const value = Number(slider.value);
    frame.style.setProperty("--split", value + "%");
    slider.setAttribute("aria-valuetext", value === 0 ? "Full SkyViewer map" :
      value === 100 ? "No labels" : (100 - value) + "% of the sky labelled");
    const selected = value === 100 ? 0 : value === 0 ? 2 : 1;
    buttons.forEach((button, i) => button.setAttribute("aria-pressed", String(selected === i)));
    frame.classList.toggle("split", selected === 1);
  }
  // Safari can treat a swipe on the native range track as a single tap.
  // Use the full picture for pointing, keeping the range for keyboard and AT.
  let drag = null;
  function moveLine(x) {
    const bounds = frame.getBoundingClientRect();
    if (!bounds.width) return;
    slider.value = Math.round(100 * (x - bounds.left) / bounds.width);
    update();
  }
  frame.addEventListener("pointerdown", event => {
    if (!event.isPrimary || event.button !== 0) return;
    drag = { id: event.pointerId, x: event.clientX, y: event.clientY, moving: false };
    frame.setPointerCapture(event.pointerId);
    if (event.pointerType === "mouse") slider.focus({ preventScroll: true });
  });
  frame.addEventListener("pointermove", event => {
    if (drag?.id !== event.pointerId) return;
    if (!drag.moving) {
      const dx = Math.abs(event.clientX - drag.x);
      const dy = Math.abs(event.clientY - drag.y);
      if (Math.max(dx, dy) < 4) return;
      // Leave vertical gestures to the page without moving the divider.
      if (dy > dx) {
        drag = null;
        return;
      }
      drag.moving = true;
    }
    moveLine(event.clientX);
  });
  frame.addEventListener("pointerup", event => {
    if (drag?.id !== event.pointerId) return;
    drag = null;
    moveLine(event.clientX);
  });
  function cancelDrag(event) {
    if (drag?.id === event.pointerId) drag = null;
  }
  frame.addEventListener("pointercancel", cancelDrag);
  frame.addEventListener("lostpointercapture", cancelDrag);
  slider.addEventListener("input", update);
  update();
  frame.classList.add("interactive");
  viewer.append(tools);
  if (typeof HTMLDialogElement === "undefined") continue;

  // Move the same comparison into the dialog so focus and slider state
  // survive opening and closing without loading another copy of the photo.
  const placeholder = document.createElement("div");
  const dialog = document.createElement("dialog");
  dialog.setAttribute("aria-label", title);
  dialog.className = figure.className;
  const expand = document.createElement("button");
  expand.className = "expand";
  expand.innerHTML = expandIcon;
  expand.setAttribute("aria-label", "Expand " + title);
  tools.append(expand);
  document.body.append(dialog);
  expand.addEventListener("click", () => {
    if (dialog.open) return dialog.close();
    placeholder.style.height = viewer.offsetHeight + "px";
    viewer.replaceWith(placeholder);
    dialog.append(viewer);
    expand.innerHTML = "&#10005;";
    expand.setAttribute("aria-label", "Close expanded view");
    dialog.showModal();
    expand.focus({ preventScroll: true });
  });
  dialog.addEventListener("click", event => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener("close", () => {
    placeholder.replaceWith(viewer);
    expand.innerHTML = expandIcon;
    expand.setAttribute("aria-label", "Expand " + title);
    expand.focus({ preventScroll: true });
  });
}
