// Works on every page. The toggle button only exists on index.html,
// but the saved theme is applied everywhere.
(function () {
    var toggle = document.getElementById("theme-toggle");

    try {
        if (localStorage.getItem("theme") === "dark") {
            document.body.classList.add("dark-mode");
        }
    } catch (e) {}

    function updateLabel() {
        if (!toggle) return;
        toggle.textContent = document.body.classList.contains("dark-mode")
            ? "☀️ Light Mode"
            : "🌙 Dark Mode";
    }

    updateLabel();

    if (toggle) {
        toggle.addEventListener("click", function () {
            document.body.classList.toggle("dark-mode");
            try {
                localStorage.setItem(
                    "theme",
                    document.body.classList.contains("dark-mode") ? "dark" : "light"
                );
            } catch (e) {}
            updateLabel();
        });
    }
})();
