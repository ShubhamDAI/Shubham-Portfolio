(function () {
    var reduce = window.matchMedia &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    var role = document.querySelector(".content-section h3");
    if (role) {
        var text = role.textContent.trim();
        var i = 0, dir = 1;
        role.textContent = "";
        role.classList.add("typing");

        (function tick() {
            i += dir;
            role.firstChild
                ? (role.firstChild.nodeValue = text.slice(0, i))
                : role.insertBefore(document.createTextNode(text.slice(0, i)), role.firstChild);

            var delay = dir === 1 ? 70 : 35;
            if (i >= text.length) { dir = -1; delay = 1800; }
            else if (i <= 0)      { dir = 1;  delay = 500; }
            setTimeout(tick, delay);
        })();
    }

    if (!("IntersectionObserver" in window)) return;

    var selector = ".gallery, .skill-card, .card, .details, .project-info, " +
                   ".blinkit-info, .category, .section-title, .education-heading";
    var items = document.querySelectorAll(selector);

    var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (!entry.isIntersecting) return;
            var el = entry.target;
            var index = Array.prototype.indexOf.call(el.parentNode.children, el);
            io.unobserve(el);

            setTimeout(function () {
                el.classList.add("show");
                // remove helper classes so normal hover effects work again
                setTimeout(function () {
                    el.classList.remove("reveal", "show");
                }, 900);
            }, (index % 4) * 90);
        });
    }, { threshold: 0.12 });

    items.forEach(function (el) {
        el.classList.add("reveal");
        io.observe(el);
    });
})();