const skillData = {

    product: {
        number: "01",
        title: "Product Design",

        skills: [
            "Interaction Design",
            "UX/UI Design",
            "Prototyping",
            "Information Architecture",
            "Design Systems"
        ],

        projects: [
            "FADE",
            "HAUFE"
        ],

        log:
            "PRODUCT DESIGN MODULE LOADED"
    },


    research: {
        number: "02",
        title: "User Research",

        skills: [
            "Usability Testing",
            "User Interviews",
            "Survey Design",
            "Research Synthesis",
            "Experimental Design",
            "Mixed Methods"
        ],

        projects: [
            "KTH",
            "FADE",
            "GOOGLE UX CERT"
        ],

        log:
            "RESEARCH PROTOCOLS INITIALIZED"
    },


    development: {
        number: "03",
        title: "Development",

        skills: [
            "Front-End Development",
            "Full-Stack Development",
            "API Integration",
            "Responsive Design",
            "HTML / CSS",
            "JavaScript",
            "Laravel",
            "Livewire",
            "Alpine.js",
            "Tailwind",
            "SQL",
            "PHP",
            "Python",
            "React",

        ],

        projects: [
            "FADE",
            "HAUFE",
            "OZ"
        ],

        log:
            "DEVELOPMENT ENVIRONMENT ONLINE"
    },


    xr: {
        number: "04",
        title: "HCI / XR",

        skills: [
            "Human-Computer Interaction",
            "Embodied Interaction",
            "Extended Reality",
            "Spatial Interaction",
            "XR Prototyping",
            "Interaction Theory"
        ],

        projects: [
            "KTH",
            "XR PROJECTS"
        ],

        log:
            "SPATIAL INTERACTION SYSTEM ACTIVE"
    },


    making: {
        number: "05",
        title: "Making",

        skills: [
            "Physical Prototyping",
            "Laser Cutting",
            "Vinyl Cutting",
            "NFC"
        ],

        projects: [
            "MINI SARSHA"
        ],

        log:
            "FABRICATION SYSTEM READY"
    },


    visual: {
        number: "06",
        title: "Visual Design",

        skills: [
            "Figma",
            "Illustrator",
            "Photoshop",
            "Visual Systems",
            "Branding",
            "Motion & Micro-Interactions",
        ],

        projects: [
            "FADE",
            "OZ",
            "HAUFE",
            "THRILLER'S",
            "NAUGHTY"
        ],

        log:
            "VISUAL SYSTEM CALIBRATED"
    }

};



const skillsLog =
    document.querySelector(".skills-log");


if (skillsLog) {

    const skillTitle =
        skillsLog.querySelector("#skill-title");


    const skillNumber =
        skillsLog.querySelector("#skill-number");


    const skillList =
        skillsLog.querySelector("#skill-list");


    const skillProjects =
        skillsLog.querySelector("#skill-projects");


    const skillSystemText =
        skillsLog.querySelector("#skills-system-text");


    const skillReadout =
        skillsLog.querySelector(".skills-readout");



    function changeSkill(skillKey) {

        const data =
            skillData[skillKey];


        if (!data) {
            return;
        }



        /* ACTIVE NODE */

        skillsLog
            .querySelectorAll(".skills-map-node")
            .forEach(node => {

                node.classList.remove("active");

            });


        const activeNode =
            skillsLog.querySelector(
                `.skills-map-node[data-skill="${skillKey}"]`
            );


        if (activeNode) {

            activeNode.classList.add(
                "active"
            );

        }



        /* READOUT ANIMATION */

        if (skillReadout) {

            skillReadout.classList.remove(
                "skill-switching"
            );


            void skillReadout.offsetWidth;


            skillReadout.classList.add(
                "skill-switching"
            );

        }



        /* UPDATE TITLE */

        if (skillTitle) {

            skillTitle.textContent =
                data.title;

        }


        if (skillNumber) {

            skillNumber.textContent =
                data.number;

        }



        /* UPDATE SKILLS */

        if (skillList) {

            skillList.replaceChildren();


            data.skills.forEach(skill => {

                const item =
                    document.createElement("span");


                item.textContent =
                    skill;


                skillList.appendChild(item);

            });

        }



        /* UPDATE PROJECTS */

        if (skillProjects) {

            skillProjects.replaceChildren();


            data.projects.forEach(project => {

                const item =
                    document.createElement("span");


                item.textContent =
                    project;


                skillProjects.appendChild(item);

            });

        }



        /* UPDATE SYSTEM LOG */

        if (skillSystemText) {

            skillSystemText.textContent =
                data.log;

        }

    }



    /* CLICK */

    skillsLog.addEventListener(
        "click",
        event => {

            const node =
                event.target.closest(
                    ".skills-map-node"
                );


            if (!node) {
                return;
            }


            changeSkill(
                node.dataset.skill
            );

        }
    );



    /* HOVER */

    skillsLog.addEventListener(
        "mouseover",
        event => {

            const canHover =
                window.matchMedia(
                    "(hover: hover)"
                ).matches;


            if (!canHover) {
                return;
            }


            const node =
                event.target.closest(
                    ".skills-map-node"
                );


            if (!node) {
                return;
            }


            changeSkill(
                node.dataset.skill
            );

        }
    );
}