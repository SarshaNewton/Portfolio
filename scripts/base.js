import './navigation/cursor.js';

// Home Functionality //
import { initJumpToProjects } from './navigation/jump-to-projects.js';
import {initHideJumpToProjects} from './navigation/jump-to-projects.js';
import {initHideNav} from './navigation/hide-main-nav.js';
import {initMissionArchiveFilters} from './navigation/mission-archive-filters.js';
import {initMissionLog} from './ui/mission-log.js';
import {initHomeScroll} from './ui/home-scroll.js';

initJumpToProjects();
initHideJumpToProjects();
initHideNav();
initMissionArchiveFilters();
initMissionLog();
initHomeScroll();