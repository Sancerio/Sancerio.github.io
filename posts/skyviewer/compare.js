for (const frame of document.querySelectorAll(".compare")) {
  const slider = frame.querySelector("input");
  const update = () => {
    const value = Number(slider.value);
    frame.style.setProperty("--split", value + "%");
    slider.setAttribute("aria-valuetext", value === 0 ? "Full SkyViewer map" :
      value === 100 ? "No labels" : (100 - value) + "% of the sky labelled");
  };
  slider.addEventListener("input", update);
  update();
  frame.classList.add("interactive");
}
