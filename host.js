// Keep www usable on networks where the apex still resolves to a sales page.
// A 200 response alone does not identify Viper. Check its actual icon first.
if (location.hostname === "www.viperelectric.com") {
  const original = location.href;
  const icon = new Image();
  const events = ["pointerdown", "keydown", "input", "pagehide", "scroll"];
  const cancel = () => {
    clearTimeout(timer);
    icon.onload = icon.onerror = null;
    for (const event of events) window.removeEventListener(event, cancel, true);
  };
  const timer = setTimeout(cancel, 1600);
  for (const event of events) window.addEventListener(event, cancel, true);
  icon.referrerPolicy = "no-referrer";
  icon.onerror = cancel;
  icon.onload = () => {
    cancel();
    if (icon.naturalWidth !== 48 || icon.naturalHeight !== 48 || location.href !== original) return;
    const destination = new URL(original);
    destination.hostname = "viperelectric.com";
    location.replace(destination.href);
  };
  icon.src = "https://viperelectric.com/brand/icon-48.png?check=" + Date.now();
} else if (location.hostname !== "viperelectric.com") {
  document.querySelector('meta[name="robots"]')?.setAttribute("content", "noindex,nofollow,noarchive");
}
