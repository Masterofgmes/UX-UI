/* theme.js — light/dark mode. Loaded in <head> so the saved theme applies before first paint. */
(function () {
    "use strict";

    var KEY = "theme";
    var root = document.documentElement;

    function read() {
        try { return localStorage.getItem(KEY); } catch (e) { return null; }
    }

    function write(value) {
        try { localStorage.setItem(KEY, value); } catch (e) { /* storage unavailable: ignore */ }
    }

    function apply(isDark) {
        root.classList.toggle("dark", isDark);
        var btn = document.getElementById("themeToggle");
        if (btn) {
            btn.textContent = isDark ? "☀️" : "🌙";
            btn.setAttribute("aria-pressed", String(isDark));
        }
        var meta = document.querySelector('meta[name="theme-color"]');
        if (meta) meta.setAttribute("content", isDark ? "#07111f" : "#0a2540");
    }

    var saved = read();
    var prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
    apply(saved ? saved === "dark" : prefersDark);

    document.addEventListener("DOMContentLoaded", function () {
        var btn = document.getElementById("themeToggle");
        apply(root.classList.contains("dark"));
        if (!btn) return;
        btn.addEventListener("click", function () {
            var next = !root.classList.contains("dark");
            apply(next);
            write(next ? "dark" : "light");
        });
    });
})();
