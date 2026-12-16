export function initFooterYear() {
var year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());
}
