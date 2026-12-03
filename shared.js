/* Shared script: loaded on every tab. Edit CONFIG and PRODUCTS here. */
/* =====================================================
   EDIT HERE: business settings (leave null until confirmed)
   ===================================================== */
const SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbyZaTrccOsCflePX_P3JPG4tweuihhfF5pQwjkXHUhiiNY0M3BFaee2MnISX26N6ukR9g/exec";

const CONFIG = {
  phone: "+639937959216",
  email: "spudtaneous@gmail.com",
  instagram: "@spudtaenous",
  instagramUrl: "https://instagram.com/spudtaenous",
  facebook: null,
  address: "Lipa City, Batangas, Philippines",
  hours: null,
  sheetUrl: SCRIPT_URL,
  mapUrl: "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent("Lipa City, Batangas, Philippines"),
  orderLink: null,
};

/* Products. price is pesos; image can be a path/URL or empty for cartoon art. */
const PRODUCTS = [
