function applyFix() {
  const main = document.querySelector("main");
  if (!main) return;

  main.style.fontSize = "16px";
}

applyFix();

const observer = new MutationObserver(() => {
  applyFix();
});

observer.observe(document.body, {
  childList: true,
  subtree: true
});
