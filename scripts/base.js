import './navigation/cursor.js';
import { initMobileNav } from './navigation/mobile-nav.js';

// Home Functionality //
import { initJumpToProjects } from './navigation/jump-to-projects.js';
import {initHideJumpToProjects} from './navigation/jump-to-projects.js';
import {initDimNav} from './navigation/hide-main-nav.js';
import {initMissionArchiveFilters} from './navigation/mission-archive-filters.js';
import {initMissionLog} from './ui/mission-log.js';
import {initHomeScroll} from './ui/home-scroll.js';

// About Functionality //
import {initSectionLock} from './ui/section-lock.js';
import {initExpandableRecord} from './ui/expandable-record.js';

initMobileNav();

initJumpToProjects();
initHideJumpToProjects();
initDimNav();
initMissionArchiveFilters();
initMissionLog();
initHomeScroll();

document.addEventListener("DOMContentLoaded", () => {
    initSectionLock();
    initExpandableRecord();
});