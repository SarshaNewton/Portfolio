import './navigation/cursor.js';
import { initMobileNav } from './navigation/mobile-nav.js';
import { initImageInspector } from './ui/zoom-inspector.js';
import { initPointerParallax } from './ui/pointer-parallax.js';

// Home Functionality //
import { initJumpToProjects } from './navigation/jump-to-projects.js';
import {initHideJumpToProjects} from './navigation/jump-to-projects.js';
import {initDimNav} from './navigation/hide-main-nav.js';
import {initMissionArchiveFilters} from './navigation/mission-archive-filters.js';
import {initMissionLog} from './ui/mission-log.js';
import {initHomeScroll} from './projects/home-scroll.js';

// About Functionality //
import {initSectionLock} from './ui/section-lock.js';
import {initExpandableRecord} from './ui/expandable-record.js';

// Case Studies Functionality //
import {initSideNav} from './navigation/side-menu.js';

initMobileNav();
initImageInspector();

initJumpToProjects();
initHideJumpToProjects();
initDimNav();
initMissionArchiveFilters();
initMissionLog();
initHomeScroll();

document.addEventListener("DOMContentLoaded", () => {
    initSectionLock();
    initExpandableRecord();
    initSideNav();
    initPointerParallax();
});

if (!window.__sarshaConsoleInitialized) {
    window.__sarshaConsoleInitialized = true;

    console.log(
        "%c[SARSHA.OS] Personnel interface initialized.",
        "color:#d84b9b;font-weight:bold;"
    );

    console.log("[SYS] Mission archive synchronized.");
    console.log("[SYS] No anomalies detected.");
    console.log("[SYS] Unauthorized curiosity encouraged.");
}