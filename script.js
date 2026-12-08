const header = document.querySelector(".site-header");

function updateHeaderHeight() {
  document.documentElement.style.setProperty("--header-height", `${header.offsetHeight}px`);
}

updateHeaderHeight();
new ResizeObserver(updateHeaderHeight).observe(header);
document.querySelector("#year").textContent = String(new Date().getFullYear());
