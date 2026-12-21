// Theme: auto (follows the system), light or dark. The choice is saved on this device only.
(function () {
    var KEY = "hisham-cv-theme";
    var ORDER = ["auto", "light", "dark"];
    var LABELS = { auto: "Auto", light: "Light", dark: "Dark" };

    function saved() {
        try {
            var v = localStorage.getItem(KEY);
            return ORDER.indexOf(v) >= 0 ? v : "auto";
        } catch (e) {
            return "auto";
        }
    }

    function apply(mode) {
        var root = document.documentElement;
        if (mode === "auto") root.removeAttribute("data-theme");
        else root.setAttribute("data-theme", mode);
        var btn = document.getElementById("theme");
        if (btn) {
            btn.setAttribute("aria-label", "Theme: " + LABELS[mode] + ". Click to change.");
            btn.querySelector(".theme__label").textContent = LABELS[mode];
        }
    }

    // Runs in <head>, before the page paints, so there is no flash of the wrong theme.
    apply(saved());

    document.addEventListener("DOMContentLoaded", function () {
        var mode = saved();
        apply(mode);
        document.getElementById("theme").addEventListener("click", function () {
            mode = ORDER[(ORDER.indexOf(mode) + 1) % ORDER.length];
            try { localStorage.setItem(KEY, mode); } catch (e) { /* storage blocked: still switch for this visit */ }
            apply(mode);
        });
    });
})();
