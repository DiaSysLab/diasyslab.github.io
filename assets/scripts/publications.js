// /publications: switch between section tabs (International / Domestic /
// Patents ...), and filter papers by topic when the Topics bar is shown.
(function () {
    var root = document.getElementById('research');
    if (!root) return;

    var tabs = root.querySelectorAll('[data-tab]');
    var panels = root.querySelectorAll('[data-panel]');
    function showTab(key) {
        var found = false;
        panels.forEach(function (p) { if (p.getAttribute('data-panel') === key) found = true; });
        if (!found) return;
        tabs.forEach(function (t) {
            var on = t.getAttribute('data-tab') === key;
            t.classList.toggle('active', on);
            t.setAttribute('aria-selected', on ? 'true' : 'false');
        });
        panels.forEach(function (p) { p.hidden = p.getAttribute('data-panel') !== key; });
    }
    tabs.forEach(function (t) {
        t.addEventListener('click', function () {
            var key = t.getAttribute('data-tab');
            showTab(key);
            // Keep the tab in the URL (e.g. /publications#patents) so it can be linked to.
            history.replaceState(null, '', '#' + key);
        });
    });
    if (location.hash) showTab(decodeURIComponent(location.hash.slice(1)));

    var topics = root.querySelectorAll('[data-topic]');
    var items = root.querySelectorAll('.research-item');
    topics.forEach(function (b) {
        b.addEventListener('click', function () {
            var topic = b.getAttribute('data-topic');
            topics.forEach(function (x) { x.classList.toggle('active', x === b); });
            items.forEach(function (it) {
                var tags = (it.getAttribute('data-tags') || '').split(' ');
                it.classList.toggle('hidden', topic !== '' && tags.indexOf(topic) < 0);
            });
        });
    });
})();
