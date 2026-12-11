/**
 * MAURICE APPLIANCES — Main Application Entry (Pure Vanilla JS / ES Modules)
 * Initializes design system, navigation, inquiry modal, and compare drawer.
 */

import { CONFIG } from "./core/config.js?v=3.0";
import { runLoader } from "./core/loader.js?v=3.0";
import { initScroll, initReveals } from "./core/scroll.js?v=3.1";
import { initNav } from "./modules/nav.js?v=3.0";
import { initForms } from "./modules/forms.js?v=3.0";
import { initInquiryModal } from "./modules/inquiry-modal.js?v=3.0";
import { initCompareDrawer } from "./modules/compare-drawer.js?v=3.0";
import { initGlobalSearch } from "./modules/global-search.js?v=3.0";
import { initFloatingWidgets } from "./modules/floating-widgets.js?v=3.0";
import { initDocViewer } from "./modules/doc-viewer.js?v=3.0";
import { initDealerLocator } from "./modules/dealer-locator.js?v=3.0";

function boot() {
  const isSubfolder = [
    "/company/",
    "/dealers/",
    "/support/",
    "/contact/",
    "/legal/",
    "/pages/",
  ].some((p) => window.location.pathname.includes(p));
  const basePath = isSubfolder ? ".." : ".";
  initNav(); // Glass sticky nav + 4-column mega menu + mobile drawer
  initScroll(); // Smooth scroll + ScrollTrigger
  initReveals(); // IntersectionObserver reveal animations
  initForms(); // Universal form validation + localStorage lead capture
  initInquiryModal(); // Global prefilled product inquiry modal & WhatsApp connect
  initCompareDrawer(basePath); // LG-style sticky compare drawer + side-by-side modal
  initGlobalSearch(basePath); // Instant Global Search Command Palette (CTRL+K)
  initFloatingWidgets(); // WhatsApp direct connect + Sticky back-to-top button
  initDocViewer(); // On-screen PDF & certificate viewer modal
  initDealerLocator(); // Interactive State / District / Pincode dealer locator

  window.__mauriceReady = true;
  window.__mauriceBasePath = basePath;

  // Dispatch event for any page listeners
  document.dispatchEvent(
    new CustomEvent("maurice:ready", {
      detail: {
        reduceMotion: CONFIG.reduceMotion,
        config: CONFIG,
        basePath: basePath,
      },
    }),
  );
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", () => {
    runLoader().then(boot);
  });
} else {
  runLoader().then(boot);
}
