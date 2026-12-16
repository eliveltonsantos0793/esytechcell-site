import { initNavigation } from "./navigation.js";
import { initComparison } from "./comparison.js";
import { initQuoteBuilder } from "./quote-builder.js";
import { initFaq } from "./faq.js";
import { initFooterYear } from "./footer.js";

document.addEventListener("DOMContentLoaded", () => {
  initNavigation();
  initComparison();
  initQuoteBuilder();
  initFaq();
  initFooterYear();
});
