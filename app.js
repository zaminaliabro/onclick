function toggle(el) {
  const content = el.querySelector(".box-content");
  const icon = el.querySelector("span");
  const open = content.style.display === "block";
  document
    .querySelectorAll(".box-content")
    .forEach((c) => (c.style.display = "none"));
  document.querySelectorAll(".box span").forEach((i) => (i.innerText = "+"));
  if (!open) {
    content.style.display = "block";
    icon.innerText = "-";
  }
}
