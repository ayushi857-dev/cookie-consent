    const KEY = "cookie-consent-v1";
    const banner = document.getElementById("banner");
    const prefs = document.getElementById("prefs");

    function getSaved() { try { return JSON.parse(localStorage.getItem(KEY)); } catch { return null; } }
    function saveChoice(choice) {
      try { localStorage.setItem(KEY, JSON.stringify({ ...choice, date: Date.now() })); } catch {}
    }
    function hideBanner() {
      banner.classList.add("hide");
      setTimeout(() => banner.hidden = true, 400);
    }
    function toast(text) {
      const t = document.createElement("div");
      t.className = "toast";
      t.textContent = text;
      document.body.appendChild(t);
      setTimeout(() => { t.style.opacity = "0"; t.style.transition = "opacity .4s"; }, 2000);
      setTimeout(() => t.remove(), 2500);
    }

    document.getElementById("accept").addEventListener("click", () => {
      saveChoice({ analytics: true, marketing: true }); hideBanner(); toast("All cookies accepted ✓");
    });
    document.getElementById("reject").addEventListener("click", () => {
      saveChoice({ analytics: false, marketing: false }); hideBanner(); toast("Only necessary cookies enabled");
    });
    document.getElementById("custom").addEventListener("click", () => prefs.classList.toggle("open"));
    document.getElementById("save").addEventListener("click", () => {
      saveChoice({ analytics: document.getElementById("analytics").checked, marketing: document.getElementById("marketing").checked });
      hideBanner(); toast("Preferences saved ✓");
    });

    const saved = getSaved();
    if (!saved) {
      banner.hidden = false;
    } else {
      document.getElementById("analytics").checked = !!saved.analytics;
      document.getElementById("marketing").checked = !!saved.marketing;
    }
  
