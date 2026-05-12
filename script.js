// TYPING ANIMATION

var typed = new Typed(".typing", {

    strings: [
        "Backend Developer",
        "Web Designer",
        "Java Developer"
    ],

    typeSpeed: 100,
    backSpeed: 60,
    backDelay: 1000,
    loop: true

});



// ACTIVE NAVBAR LINK ON SCROLL

let sections = document.querySelectorAll("section");
let navLinks = document.querySelectorAll("header nav a");

window.onscroll = () => {

    sections.forEach(sec => {

        let top = window.scrollY;
        let offset = sec.offsetTop - 150;
        let height = sec.offsetHeight;
        let id = sec.getAttribute("id");

        if(top >= offset && top < offset + height){

            navLinks.forEach(links => {
                links.classList.remove("active");
            });

            document.querySelector("header nav a[href*=" + id + "]")
                .classList.add("active");
        }

    });

};



// SMOOTH GLOW EFFECT

const glowCircle = document.querySelector(".glow-circle");

window.addEventListener("mousemove", (e) => {

    let x = e.clientX / window.innerWidth;
    let y = e.clientY / window.innerHeight;

    glowCircle.style.transform =
        `translate(${x * 20}px, ${y * 20}px) rotate(360deg)`;

});



// BUTTON CLICK EFFECT

const buttons = document.querySelectorAll(".btn");

buttons.forEach(button => {

    button.addEventListener("mouseenter", () => {

        button.style.transform = "scale(1.05)";

    });

    button.addEventListener("mouseleave", () => {

        button.style.transform = "scale(1)";

    });

});

// ================= PROJECT DATA =================

const projects = {

    project1: {

        title: "Fake Website Detection System",

        subtitle:
        "Machine Learning & Cybersecurity Project",

        

        description:
        "Developed a Machine Learning-based web application that detects phishing and fraudulent websites by analyzing URL features.",

        features: [

            "Phishing website detection",
            "URL analysis system",
            "Real-time predictions",
            "User-friendly interface",
            "Database storage"

        ],

        technologies: [

            "Python",
            "Flask",
            "Machine Learning",
            "HTML",
            "CSS",
            "SQLite"

        ],

        contributions: [

            "Built frontend using HTML and CSS",
            "Developed backend using Flask",
            "Processed URL datasets",
            "Integrated ML prediction results",
            "Database integration"

        ],

       

        github: "https://github.com/Bhavana-2005502/Phising-Website"
    },

    project2: {

        title: "Weather Forecast Application",

        subtitle:
        "Real-Time Weather Information System",

        

        description:
        "Created a responsive weather forecasting application that provides live weather updates using weather API integration.",

        features: [

            "Live weather updates",
            "Search by city name",
            "Responsive UI",
            "API integration",
            "Temperature forecasting"

        ],

        technologies: [

            "HTML",
            "CSS",
            "JavaScript",
            "Weather API"

        ],

        contributions: [

            "Developed complete frontend",
            "Integrated API data",
            "Managed API requests",
            "Responsive design improvements"

        ],

        

        github: "https://github.com/Bhavana-2005502/Weather_website"
    },

    

    project3: {

    title: "Smart Campus Navigation System",

    subtitle:
    "Interactive Campus Navigation Platform",

    

    description:
    "Developed a Smart Campus Navigation System to help students, visitors and staff easily navigate large campus environments using interactive maps, GPS tracking, shortest-path routing and voice-based destination search.",

    features: [

        "Interactive campus map visualization",
        "Real-time GPS-based navigation",
        "Shortest path route calculation",
        "Voice-based destination search",
        "Distance and walking time estimation",
        "Manual location selection during GPS failure"

    ],

    technologies: [

        "React.js",
        "Node.js",
        "Express.js",
        "Leaflet.js",
        "OpenStreetMap",
        "JavaScript",
        "Geolocation API"

    ],

    contributions: [

        "Collected and validated campus coordinate data",
        "Structured campus graph model",
        "Ensured accurate digital mapping",
        "Tested route accuracy and validation",
        "Contributed to route optimization"

    ],

    live: "campus-navigation-demo.mp4",

    github: "https://github.com/Bhavana-2005502/campus-navigation"

}

};

// ================= OPEN POPUP =================

function openProject(projectKey){

    const project = projects[projectKey];

    document.getElementById("popup").style.display =
    "flex";

    document.getElementById("popup-img").src =
    project.image;

    document.getElementById("popup-title").innerHTML =
    project.title;

    document.getElementById("popup-subtitle").innerHTML =
    project.subtitle;

    document.getElementById("popup-description").innerHTML =
    project.description;

    // FEATURES

    let featuresHTML = "";

    project.features.forEach(feature => {

        featuresHTML += `<li>${feature}</li>`;

    });

    document.getElementById("popup-features")
    .innerHTML = featuresHTML;

    // TECHNOLOGIES

    let techHTML = "";

    project.technologies.forEach(tech => {

        techHTML += `<span>${tech}</span>`;

    });

    document.getElementById("popup-tech")
    .innerHTML = techHTML;

    // CONTRIBUTIONS

    let contributionHTML = "";

    project.contributions.forEach(contribution => {

        contributionHTML +=
        `<li>${contribution}</li>`;

    });

    document.getElementById("popup-contributions")
    .innerHTML = contributionHTML;

    // BUTTON LINKS
    // LIVE DEMO BUTTON

const liveBtn =
document.getElementById("live-btn");

if(project.live){

    liveBtn.style.display = "inline-block";

    liveBtn.href = project.live;

}else{

    liveBtn.style.display = "none";
}

// GITHUB BUTTON

document.getElementById("github-btn").href =
project.github;
    

}

// ================= CLOSE POPUP =================

function closeProject(){

    document.getElementById("popup").style.display =
    "none";

}
// ================= EXPERIENCE DATA =================

const experiences = {

    internship: {

        title: "Internship Experience",

        subtitle:
        "La Trandasys — Backend Developer",

        description:
        "Worked on the VITT Financial Status Project, a financial analysis platform that provides financial summaries of companies registered with the US SEC.",

        points: [

            "Worked as Backend Developer using Python",

            "Used PostgreSQL for database management",

            "Worked with Micronaut framework",

            "Processed and managed financial company data",

            "Contributed to financial summary generation",

            "Worked on backend APIs and data processing",

            "Collaborated with development team",

            "Improved financial workflow automation"

        ]
    },

    achievements: {

        title: "Achievements",

        subtitle:
        "Technical & Sports Achievements",

        description:
        "Participated in multiple technical and sports competitions and secured recognitions at district and state levels.",

        points: [

            "Qualified for State Level Technical Fest",

            "Secured 3rd Place in Technical Fest",

            "Three-time District Level Kho-Kho Winner",

            "Participated in technical competitions",

            "Demonstrated teamwork and leadership skills",

            "Actively involved in extracurricular activities"

        ]
    },

    leadership: {

        title: "Leadership & Activities",

        subtitle:
        "Idea Club President & Creative Interests",

        description:
        "Actively participated in leadership and extracurricular activities by organizing events and mentoring juniors.",

        points: [

            "President of the Idea Club",

            "Organized technical and non-technical events",

            "Guided junior students",

            "Coordinated team activities",

            "Interested in dancing",

            "Interested in creative crafts",

            "Strong communication and coordination skills"

        ]
    }

};

// ================= OPEN EXPERIENCE POPUP =================

function openExperience(key){

    const experience = experiences[key];

    document.getElementById("experiencePopup")
    .style.display = "flex";

    document.getElementById("experience-title")
    .innerHTML = experience.title;

    document.getElementById("experience-subtitle")
    .innerHTML = experience.subtitle;

    document.getElementById("experience-description")
    .innerHTML = experience.description;

    let pointsHTML = "";

    experience.points.forEach(point => {

        pointsHTML += `<li>${point}</li>`;

    });

    document.getElementById("experience-points")
    .innerHTML = pointsHTML;

}

// ================= CLOSE EXPERIENCE POPUP =================

function closeExperience(){

    document.getElementById("experiencePopup")
    .style.display = "none";

}