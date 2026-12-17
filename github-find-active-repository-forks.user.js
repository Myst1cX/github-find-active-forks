// ==UserScript==
// @name            Github Repository Active Forks (Fixed)
// @description     Adds a button to search for active forks of the original Github repository on techgaun.github.io. A fixed version of iamMG's userscript.
// @icon            https://github.githubassets.com/favicons/favicon-dark.svg
// @namespace       Myst1cX (userscript fix), iamMG (original userscript creator), techbaun ("Active Github Forks" site)
// @version         1.1.forkV4
// @match           https://github.com/*/*
// @run-at          document-end
// @grant           none
// @copyright		2020, iamMG (https://openuserjs.org/users/iamMG)
// @license 		MIT
// @homepageURL  https://github.com/Myst1cX/github-find-active-forks
// @supportURL   https://github.com/Myst1cX/github-find-active-forks/issues
// @updateURL    https://raw.githubusercontent.com/Myst1cX/github-find-active-forks/main/github-find-active-repository-forks.user.js
// @downloadURL  https://raw.githubusercontent.com/Myst1cX/github-find-active-forks/main/github-find-active-repository-forks.user.js
// ==/UserScript==

// Credits to iamMG's original userscript: (https://openuserjs.org/scripts/iamMG/Github_Repository_Active_Forks)
// Credits to techbaun's "Active Github Forks" site: (https://techgaun.github.io/active-forks)

(function() {
    'use strict';

    // forkV3: GitHub redesigned the Watch/Fork/Star row, so the Active Forks button stopped appearing in fixedv2 version of the script.
    // The row is now a list (<ul>), so our wrapper is a list item (<li>) instead of a <div>.
    // The v2's "btn-with-count" class on the wrapper was removed, as our button shows no counter.
    var kid = document.createElement("li");

    var link = document.createElement("a");
    link.className = "btn btn-sm";
    link.title = "Search for active forks";
    link.textContent = "Active Forks";

    // Use reliable repo URL (instead of scraping DOM)
    // Derive repository root (not /pull, /issues, etc.) - fixedv2 code change
    var parts = location.pathname.split('/');
    var url = location.origin + '/' + parts[1] + '/' + parts[2];

    // Use native link instead of GM.openInTab
    link.href = "https://techgaun.github.io/active-forks/index.html#" + url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";

    kid.appendChild(link);

    function insert() {
        // forkV3: fixedv2 script version looked for the old class names (.pagehead-actions, .gh-header-actions).
        // We now find the row by its data-testid attribute, written in [square brackets].
        var container = document.querySelector('[data-testid="repo-header-actions"]');
        if (!container) return;

        // forkV4: hide our button if the Fork button's counter says 0, as there are no forks to search
        var forks = container.querySelector('[data-testid="fork-button"] [data-component="CounterLabel"]');
        if (forks && forks.textContent.trim() === '0') {
            kid.remove();
            return;
        }

        // Avoid duplicates
        if (document.getElementById('active-forks-btn')) return;

        link.id = 'active-forks-btn';
        container.appendChild(kid);
    }

    // Handle GitHub dynamic loading
    var observer = new MutationObserver(insert);
    observer.observe(document.body, { childList: true, subtree: true });

    insert();
})();
