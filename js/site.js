/*
 * Words and choices for this portfolio design.
 * Resume facts (jobs, projects, skills, contact) live in data.js; this file holds
 * the short lines, the service rows and which projects lead the "Selected work" list.
 */
window.SITE = {
  tagline: "Senior GIS Developer",
  location: "Katy, Texas",
  timeZone: "America/Chicago", // used for the "Local time" clock in the footer

  heroLine:
    "I design and build enterprise GIS: ArcGIS platforms, custom web maps and the automation that keeps spatial data moving.",

  heroStat: { label: "Building maps since", value: "2011" },

  servicesIntro:
    "I help energy and utility teams run GIS that holds up at enterprise scale, from the server stack and the data underneath it to the apps people open every day.",

  services: [
    {
      title: "Enterprise GIS architecture",
      text: "ArcGIS Enterprise, Portal and Server designs that stay secure and available, on AWS, Azure or on-prem. I plan and run the upgrades too, keeping operations going while systems move from 10.6 to 11.3.",
      tools: ["ArcGIS Enterprise, Portal, Server, Data Store", "AWS, Azure and on-prem", "Migrations with Python and ArcPy"]
    },
    {
      title: "Web mapping applications",
      text: "Custom widgets and full apps that put the map in front of field crews, engineers and planners, on desktop and on mobile.",
      tools: ["Experience Builder, Web AppBuilder", "React, Angular, OpenLayers, Leaflet", "ArcGIS JavaScript API 3.x / 4.x"]
    },
    {
      title: "Spatial data & automation",
      text: "Geodatabase design, data governance and the FME and Python pipelines that load, sync and report on it without anyone babysitting a script.",
      tools: ["FME Desktop & Server", "Python, ArcPy, ArcGIS Python API", "Oracle, SQL Server, PostgreSQL"]
    },
    {
      title: "Real-time & desktop GIS",
      text: "Live feeds into dashboards and indoor maps, and the desktop tools that keep large utility networks accurate.",
      tools: ["GeoEvent, Stream Services, Velocity", "ArcObjects, ArcFM, C#.NET add-ins", "Operations Dashboard, ArcGIS Indoors"]
    }
  ],

  workIntro:
    "A few projects from {years} years of building GIS for oil and gas companies and electric and gas utilities in the US, Australia, India and the UAE.",

  // Project ids from data.js, in the order they appear. Everything else goes in the full index below them.
  selectedWork: ["enterprise-migration", "exb-mobile", "fme-upgrade", "earthquake", "pirat", "energex"],

  roleWords: ["Senior", "GIS", "Developer"],

  aboutStatement:
    "I turn spatial data into tools that the people running pipelines and power networks actually use.",

  about: [
    "I'm a senior GIS developer at Indigo Beam, where I build and run ArcGIS Enterprise platforms, Experience Builder apps and FME automation for clients in the energy sector.",
    "Before that I spent years on web and desktop GIS for oil and gas operators and for electric and gas utilities on three continents. I care about the unglamorous parts as much as the map: clean data, scripted deployments, and documentation the next person can follow."
  ],

  contactHeading: ["Let's map", "it out"],
  contactLine: "Have a GIS project, a migration or a role in mind?"
};
