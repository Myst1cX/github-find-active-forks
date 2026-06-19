// ==UserScript==
// @name            Github Repository Active Forks (Fixed)
// @description     Adds a button to search for active forks of the original Github repository on techgaun.github.io. A fixed version of iamMG's userscript.
// @icon            https://github.githubassets.com/favicons/favicon-dark.svg
// @namespace       Myst1cX (userscript fix), iamMG (original userscript creator), techbaun ("Active Github Forks" site)
// @version         1.1.fixedv2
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

    var kid = document.createElement("div");
    kid.classList.add("btn-with-count");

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
        // Updated container selector (fallback included)
        var container = document.querySelector('.pagehead-actions, .gh-header-actions');
        if (!container) return;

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
