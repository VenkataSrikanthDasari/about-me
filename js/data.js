/*
 * Profile content, taken from the resume.
 * Edit this file to change what the page shows; index.html and main.js only lay it out.
 */
window.PROFILE = {
  name: "Srikanth Dasari",
  title: "Senior GIS Developer",
  careerStart: "2011-10-01", // first role (North South GIS), used for the years-of-experience counter
  email: "kanth.sri74@gmail.com",
  phone: "+1 646 639 2008", // shown in the Contact section; comment this line out to hide it
  github: "https://github.com/VenkataSrikanthDasari",
  linkedin: "https://www.linkedin.com/in/srikanth-dasari-0526/",
  // Where every "Resume" link on the site points. resume.html is a printable resume built from this file.
  // To link a PDF instead, put it in the assets folder and use: "assets/Srikanth_Dasari_Resume.pdf"
  resumeUrl: "resume.html",
  // resumePdf: "assets/Srikanth_Dasari_Resume.pdf", // uncomment to add a "Download PDF" button on resume.html

  focus: [
    "ArcGIS Enterprise architecture",
    "Experience Builder custom widgets",
    "FME automation",
    "Angular & React web GIS",
    "Python & ArcPy automation"
  ],

  summary:
    "Results-driven GIS developer who analyzes, designs and implements geospatial solutions on the Esri ArcGIS platform, from enterprise architecture and migrations to custom web mapping apps and automated data pipelines.",

  highlights: [
    { icon: "bi-diagram-3", title: "Enterprise GIS architecture",
      text: "Designs ArcGIS Enterprise, Portal, Server and Pro architectures integrated with AWS, Azure and on-prem infrastructure, built to be scalable, secure and highly available." },
    { icon: "bi-arrow-repeat", title: "Modernization & migration",
      text: "Leads migration of legacy GIS systems to cloud-hosted or hybrid environments, keeping operations running while tuning performance and user experience." },
    { icon: "bi-database-gear", title: "Spatial data infrastructure",
      text: "Builds SDI strategies: enterprise geodatabase design, data governance, metadata standards and integration with ERP, EAM and CRM systems." },
    { icon: "bi-broadcast", title: "Real-time GIS",
      text: "Delivers real-time data integrations with GeoEvent and Stream Services, and event-driven FME workflows." },
    { icon: "bi-code-slash", title: "Custom web mapping apps",
      text: "Builds Experience Builder, Web AppBuilder and custom JavaScript, React and Angular apps, plus ArcGIS desktop add-ins with ArcObjects and C#." },
    { icon: "bi-people", title: "Cross-functional delivery",
      text: "Works with IT, Security, Planning and Engineering teams on GIS roadmaps, solution blueprints, system design diagrams and security-compliant architectures." }
  ],

  // Skill categories. "id" is used by the filter buttons.
  skills: [
    { id: "languages", label: "Languages", items: ["C#.NET", "VB.NET", "XAML", "HTML5", "ASP.NET", "JavaScript", "TypeScript", "Python", "CSS"] },
    { id: "frameworks", label: "Frameworks & APIs", items: ["ArcGIS JavaScript API 3.x / 4.x", "Experience Builder", "Web AppBuilder", "ArcObjects / ProObjects", "ArcPy", "ArcGIS REST API", "ArcGIS Python API", "ReactJS", "Angular 11 / 12 / 17", "AngularJS", "Leaflet", "OpenLayers", "jQuery", "Dojo", "Kendo UI", "Entity Framework", "Geocortex API", "ArcGIS Silverlight API", "Node.js & npm"] },
    { id: "gis", label: "GIS products", items: ["ArcGIS Enterprise", "ArcGIS Server", "ArcGIS Portal / Online", "ArcGIS Pro", "ArcGIS Desktop", "ArcGIS Web Adaptor", "ArcGIS Data Store", "ArcSDE", "ArcFM", "ArcGIS Indoors", "GeoEvent Manager", "Velocity", "Operations Dashboard", "Enterprise Reporter", "GeoJobe", "FME Desktop", "FME Server"] },
    { id: "data", label: "Databases", items: ["Oracle", "SQL Server", "PostgreSQL", "Stored procedures, views & triggers"] },
    { id: "cloud", label: "Cloud & DevOps", items: ["AWS", "Azure", "Git", "GitHub", "JIRA", "Jenkins CI/CD", "Team Foundation Server", "Automated testing"] },
    { id: "tools", label: "Tools & platforms", items: ["Visual Studio", "VS Code", "SQL Server Management Studio", "SQL Developer", "Python IDLE", "Microsoft Visio", "SSRS", "Windows Server 2008 / 2012"] }
  ],

  // Project categories used by the filter buttons in the Projects section.
  categories: [
    { id: "web", label: "Web GIS apps" },
    { id: "enterprise", label: "Enterprise & server" },
    { id: "fme", label: "FME & data" },
    { id: "desktop", label: "Desktop & .NET" }
  ],

  experience: [
    {
      company: "Indigo Beam LLC", role: "Senior GIS Developer", period: "Jan 2020 – Present", current: true,
      summary: "Custom application development, GIS database implementation and desktop and web development across the Esri ArcGIS Enterprise suite, with C#.NET, Node.js, HTML5, the JavaScript API and Oracle.",
      projects: ["jsapi-exb", "exb-mobile", "enterprise-migration", "fme-upgrade", "earthquake", "angular17", "angular11", "indoors"]
    },
    {
      company: "KK Logics LLC", role: "Senior GIS Developer", period: "Oct 2017 – Dec 2019",
      summary: "Web and desktop GIS applications for oil and gas clients.",
      projects: ["pirat", "geocrawler", "dof", "photosphere", "fme-workbenches"]
    },
    {
      company: "Cyient Ltd", role: "Senior GIS Developer", period: "Dec 2013 – Oct 2017",
      summary: "Enterprise GIS replacement and enhancement projects for electric and gas utilities in Australia and the United States.",
      projects: ["energex", "outage-viewer", "sdge"]
    },
    {
      company: "Tech Mahindra Pvt. Ltd", role: "Software Engineer", period: "Sep 2013 – Dec 2013", location: "Hyderabad, India",
      summary: "Built a JavaScript API web mapping application from scratch.",
      projects: ["tm-jsapi"]
    },
    {
      company: "North South GIS India Pvt. Ltd", role: "Software Engineer", period: "Oct 2011 – Sep 2013", location: "Secunderabad, India",
      summary: "Web GIS for electric utilities and an interactive city guide map.",
      projects: ["rapdrp", "sharjah"]
    }
  ],

  projects: {
    "jsapi-exb": {
      title: "ArcGIS JavaScript API apps & Experience Builder widgets", company: "Indigo Beam LLC",
      categories: ["web"], tags: ["JavaScript API 4.x", "TypeScript", "Dojo", "PostgreSQL", "Jenkins"],
      blurb: "Upgraded JavaScript API apps from 3.x to 4.x and built new HTML apps and custom widgets.",
      points: [
        "Planned, designed, developed and supported GIS software, databases and customized web applications and interfaces.",
        "Upgraded JavaScript API web applications from 3.x to 4.x using Dojo, HTML, JavaScript, TypeScript and CSS.",
        "Built HTML applications from scratch on the latest JavaScript API.",
        "Organized and published map services to ArcGIS Server.",
        "Built custom widgets such as Measurement and HTML Reports, with export to CSV.",
        "Created custom geoprocessing tools for the reports functionality.",
        "Integrated user data with third-party data through REST APIs and displayed it on the page.",
        "Migrated data from SQL Server to PostgreSQL, with stored procedures, views and triggers.",
        "Worked with JIRA and Jenkins CI/CD pipelines, and wrote automated test cases used in deployments.",
        "Documented workflows visually in Microsoft Visio."
      ]
    },
    "exb-mobile": {
      title: "Web & mobile app with Experience Builder", company: "Indigo Beam LLC",
      categories: ["web"], tags: ["Experience Builder", "ReactJS", "antd", "ArcGIS Portal"],
      blurb: "A responsive web and mobile app built from custom React widgets.",
      intro: "Requirement gathering, documentation, custom development and deployment, plus web map creation in ArcGIS Portal. The app also supports mobile users.",
      widgets: [
        { name: "Navigation layout", text: "Sidebar listing every function, with a drawer component built on antd." },
        { name: "Out-of-the-box tools", text: "Buttons that open drawers for the layer list, legend, home and basemap gallery." },
        { name: "Search", text: "Search bar with autocomplete that loads more items as you scroll." },
        { name: "Select & select by lasso", text: "Select features by point or by free-hand polygon." },
        { name: "Measurement", text: "Measures area and distance and shows the results in a table." },
        { name: "Buffer", text: "Buffers the selected feature and runs analysis against the buffered geometry." },
        { name: "Export with custom layouts", text: "Custom layouts prepared in ArcGIS Pro, deployed with a custom geoprocessing tool." },
        { name: "Custom attribute table", text: "Builds an attribute table from the selection, with search, zoom, pan and export." }
      ]
    },
    "enterprise-migration": {
      title: "ArcGIS Enterprise migration", company: "Indigo Beam LLC",
      categories: ["enterprise"], tags: ["ArcGIS Enterprise 11.3.1", "Python API", "ArcPy", "FME", "AWS", "Azure"],
      blurb: "Migrated ArcGIS Enterprise from 10.6.1 to 10.9.1, then to 11.3.1, with Python automation.",
      points: [
        "Migrated ArcGIS Enterprise from 10.6.1 to 10.9.1, and from 10.9.1 to 11.3.1.",
        "Installed and configured ArcGIS Server, Portal, Web Adaptor and Data Store across multiple environments.",
        "Migrated databases from source to target with FME and ArcPy.",
        "Wrote Python scripts with the ArcGIS Python API to convert MXD and MAPX files to APRX, re-path APRX data sources to the target database, and analyze and publish APRX files.",
        "Scripted inventories of Portal users, groups, items and user folders, and data source reports for Portal and Server.",
        "Designed enterprise architectures integrated with AWS, Azure and on-prem infrastructure, including SOA, geodatabases, web GIS and real-time integrations with GeoEvent and Stream Services."
      ]
    },
    "fme-upgrade": {
      title: "FME Desktop & Server upgrades", company: "Indigo Beam LLC",
      categories: ["fme", "enterprise"], tags: ["FME 2024.2.5", "FME Server", "Git", "SSL"],
      blurb: "Upgraded FME from 2020.x to 2022.2, then to 2024.2.5, and cut deployment errors by 30%.",
      points: [
        "Planned and executed upgrades from 2020.x to 2022.2 and from 2022.2 to 2024.2.5, keeping existing workflows and data sources compatible.",
        "Verified all workspaces, schedules, automations, engines, users and roles.",
        "Backed up and restored existing data into FME Server, and renewed the domain's SSL certificate.",
        "Tested and validated the upgraded systems to resolve compatibility issues and performance bottlenecks.",
        "Implemented version control and change management in FME Server, reducing deployment errors by 30%.",
        "Ran training sessions on new FME Desktop features, improving efficiency and adoption across the organization.",
        "Documented upgrade processes, configurations and troubleshooting procedures for future maintenance."
      ]
    },
    "earthquake": {
      title: "Earthquake Notifier", company: "Indigo Beam LLC",
      categories: ["fme"], tags: ["FME Workbench", "FME Server", "USGS GeoJSON", "SQL Server"],
      blurb: "Automated alerts when significant earthquakes may affect company assets.",
      points: [
        "Built an automated FME Workbench system that monitors USGS earthquake data in real time from the USGS GeoJSON feed, using the HTTPCaller transformer.",
        "Filtered events by magnitude thresholds and geographic regions of interest.",
        "Sent email alerts through SMTPSender, with different emails listing the affected assets by magnitude level.",
        "Stored and updated earthquake data in a SQL Server database.",
        "Hosted the workbench in FME Server and scheduled it to run regularly.",
        "Refined the notification criteria with stakeholders and added error handling and performance tuning."
      ]
    },
    "angular17": {
      title: "Angular 17 + OpenLayers application", company: "Indigo Beam LLC",
      categories: ["web"], tags: ["Angular 17", "OpenLayers", "ArcGIS map services"],
      blurb: "A web map with a widget panel and custom tools.",
      intro: "Requirement gathering, documentation, development and deployment of an Angular 17 and OpenLayers application.",
      widgets: [
        { name: "Widget panel", text: "Panel in the top-right corner that hosts the tools." },
        { name: "Coordinate finder", text: "Find and go to coordinates." },
        { name: "Layer list", text: "Turn layers on and off." },
        { name: "Theme selector", text: "Switch the application theme." },
        { name: "Map services", text: "Add or remove ArcGIS map services, with customized pop-ups." },
        { name: "Basemap gallery", text: "Choose the basemap." },
        { name: "Draw", text: "Sketch on the map." },
        { name: "Edit", text: "Edit features." }
      ]
    },
    "angular11": {
      title: "Angular 11 applications", company: "Indigo Beam LLC",
      categories: ["web", "desktop"], tags: ["Angular 11", "TypeScript", "C#.NET MVC", "SQL Server"],
      blurb: "Single-page apps backed by C#.NET MVC REST services.",
      points: [
        "Captured functional requirements and wrote technical, functional and physical design documents.",
        "Built Angular 11 applications from scratch with Node.js and npm, using forms, components and modules.",
        "Wrote automated test cases for every requirement.",
        "Developed REST services in C#.NET MVC, with CRUD operations through stored procedures, views and triggers.",
        "Used GitHub Desktop, JIRA and Jenkins CI/CD."
      ]
    },
    "indoors": {
      title: "ArcGIS Indoors & Operations Dashboard", company: "Indigo Beam LLC",
      categories: ["enterprise", "web"], tags: ["ArcGIS Indoors", "GeoEvent", "FME", "Oil & gas"],
      blurb: "Real-time data pushed into ArcGIS Indoors with GeoEvent and FME services.",
      points: [
        "Created, managed and deployed GeoEvent Services in GeoEvent Manager.",
        "Built FME and GeoEvent services that push real-time data to the spatiotemporal data store for ArcGIS Indoors.",
        "Enhanced custom GIS applications with ArcObjects, Python and custom JavaScript and jQuery widgets in Web AppBuilder.",
        "Designed web mapping apps with JavaScript, .NET, C#, HTML5 and REST on Portal and ArcGIS Server 10.6+.",
        "Performed mapping and analysis on the oil and gas GIS network map and data.",
        "Created MVC REST API services with Entity Framework, and designed enterprise spatial systems in an N-tier environment."
      ]
    },
    "pirat": {
      title: "PIRAT", company: "KK Logics LLC",
      categories: ["web"], tags: ["Web AppBuilder", "jQuery", "Kendo UI", "SQL Server"],
      blurb: "Brought several department apps together into one Web AppBuilder app.",
      points: [
        "Consolidated existing department applications into a single Web AppBuilder application using JavaScript and jQuery.",
        "Built a custom attribute table widget for every department with Kendo UI: search, filtering, adding and editing features, and export to CSV or custom Excel sheets with bar charts.",
        "Built an admin widget to configure the drop-down values used when adding or updating features.",
        "Linked feature layers to the attribute table, with zoom and pan.",
        "Managed and deployed the map services and data, with CRUD operations, stored procedures and triggers in SQL Server."
      ],
      tech: "HTML5, CSS, JavaScript, ArcGIS Server 10.4.1, Portal for ArcGIS 10.5.1, ArcGIS JavaScript API, Web AppBuilder, ArcGIS Desktop 10.4.1, SQL Server"
    },
    "geocrawler": {
      title: "Geocrawler & Raw Well Data", company: "KK Logics LLC",
      categories: ["web", "desktop"], tags: ["Web AppBuilder", "VB.NET", "Oracle 12c", "AWS"],
      blurb: "Well data digitizing service and custom web widgets.",
      points: [
        "Built a desktop application that digitizes well data from the field and runs as a scheduled daily Windows service.",
        "Added a settings page to the Area of Interest (AOI) Reporter widget so admins and analysts can add, edit and delete reports.",
        "Created Twitter and YouTube widgets that add a feature layer to the map from a search keyword.",
        "Deployed a web application independent of Portal, running on a custom web map JSON instead of a Portal web map ID.",
        "Installed and configured the web servers on Amazon Web Services."
      ],
      tech: "HTML5, CSS, JavaScript, ArcGIS Server 10.3.1, Portal for ArcGIS 10.5, ArcGIS JavaScript API, Web AppBuilder, ArcGIS Desktop 10.3.1, Oracle 12c, VB.NET"
    },
    "dof": {
      title: "Digital Oil Field & Plan of Development", company: "KK Logics LLC",
      categories: ["web"], tags: ["AngularJS", "ArcGIS JavaScript API", "Oracle 12c"],
      blurb: "An AngularJS GIS application with map-to-grid linking.",
      points: [
        "Prepared the detailed design and developed the web application.",
        "Built the GIS map as an AngularJS directive with layer list, legend and other basic tools.",
        "Linked the map to an AngularJS grid for querying and zooming to features.",
        "Showed buffer distances while editing features in the Editor widget.",
        "Buffered features from user input and exported them to CSV."
      ],
      tech: "HTML5, CSS, JavaScript, ArcGIS Server 10.3.1, Portal for ArcGIS, ArcGIS JavaScript API, ArcGIS Desktop 10.2.2, Oracle 12c, AngularJS 1.5.11"
    },
    "photosphere": {
      title: "Photosphere & Demographics widgets", company: "KK Logics LLC",
      categories: ["web"], tags: ["Web AppBuilder", "GeoEnrichment", "ArcGIS Online"],
      blurb: "A 360° photosphere viewer and a demographics widget.",
      points: [
        "Created a media player widget for a major oil and gas company to view 360-degree photospheres, photos and photo collections tied to incidents or facilities.",
        "Created a demographics widget showing infographic, pie chart and table views from the GeoEnrichment service, with export to Excel or PDF."
      ],
      tech: "ArcGIS Desktop, ArcGIS JavaScript API, jQuery, Web AppBuilder, ArcGIS Online"
    },
    "fme-workbenches": {
      title: "FME workbenches", company: "KK Logics LLC",
      categories: ["fme"], tags: ["FME Desktop 2017", "Python", "ArcPy"],
      blurb: "Data loading and a C# sync service rebuilt in FME.",
      points: [
        "Built a workbench that creates features in the database from zipped shapefiles.",
        "Converted a legacy C# data synchronization service between Enertia and ArcSDE into an FME workbench."
      ],
      tech: "FME Desktop 2017, Python, ArcPy"
    },
    "energex": {
      title: "GIS Replacement Project", client: "Energex, Australia", company: "Cyient Ltd",
      categories: ["enterprise", "desktop"], tags: ["ArcFM", "Esri ArcGIS", "C#/.NET", "Oracle 12c", "Primavera P6"],
      blurb: "Replaced a home-grown asset system with Esri ArcGIS and ArcFM for an Australian electricity distributor.",
      intro: "Energex, an electricity distributor in Queensland, replaced its in-house asset management system (NFM) and its GIS with a new GIS (NetView) on the Esri ArcGIS suite and ArcFM, to align with ISO 55000, reduce cost and risk, and manage its network assets more efficiently.",
      points: [
        "Gathered requirements from the client and SMEs and prepared the detailed design and FRS documents.",
        "Configured ArcFM Session Manager and GDB Manager, and developed custom ArcFM auto updaters and action handlers.",
        "Developed MVC Web REST API services for integration with Entity Framework.",
        "Worked on site with the client, building and presenting proofs of concept to get the design approved.",
        "Published geoprocessing tools for web analysis with Python and ArcPy, and administered database users.",
        "Built .NET integrations between Oracle Primavera P6 and Oracle Unifier, with REST APIs for real-time sync and ETL automation for schedules, costs and resources."
      ],
      tech: "HTML5, CSS, JavaScript, ArcGIS Server 10.3.1, Portal for ArcGIS, ArcGIS JavaScript API, Web AppBuilder, ArcFM Desktop & Server, ArcGIS Desktop 10.2.1, Python, Oracle 12c"
    },
    "outage-viewer": {
      title: "Outage Viewer", client: "San Diego Gas & Electric", company: "Cyient Ltd",
      categories: ["web"], tags: ["Leaflet", "SSRS", "Entity Framework"],
      blurb: "A web outage map for reporting outages and assigning crews.",
      points: [
        "Developed a web outage mapping application with Leaflet, integrated with the PowerOn replica database.",
        "Built search and reporting of outages, outage status reports, and locating and assigning crews.",
        "Built HTML reports with SSRS and MVC REST API services with Entity Framework."
      ],
      tech: "HTML5, CSS, JavaScript, ArcGIS Server 10.2, Portal for ArcGIS, Web AppBuilder, ArcGIS JavaScript API"
    },
    "sdge": {
      title: "SDG&E GIS Enhancements", client: "Sempra Energy", company: "Cyient Ltd",
      categories: ["desktop"], tags: ["ArcObjects", "ArcFM 9.3", "C#.NET", "PODS", "Linear referencing"],
      blurb: "Data quality tools for about four million electric and gas features.",
      intro: "Enhanced and redesigned San Diego Gas & Electric's ArcFM framework (about three million electric and one million gas features) to improve data accuracy, and built a proof of concept web viewer for gas transmission pipeline data from PODS, using linear referencing for inspection and maintenance.",
      points: [
        "Developed ArcMap tools and commands and stand-alone Windows applications.",
        "Tools included SAP retirement validation, stub pole cleanup, orphaned relationship cleanup, auto-updater configuration listing, transmission annotation updates and transmission archiving."
      ],
      tech: "C#.NET, ArcObjects, ArcFM 9.3, Python, Oracle 11g, PODS"
    },
    "tm-jsapi": {
      title: "JavaScript API web application", company: "Tech Mahindra",
      categories: ["web"], tags: ["ArcGIS JavaScript API", "jQuery", "ASP.NET", "TFS"],
      blurb: "A web map built from scratch with custom jQuery widgets.",
      points: [
        "Gathered requirements from the client and SMEs.",
        "Built the web application from scratch with the JavaScript API, and handled configuration and deployment.",
        "Developed custom jQuery widgets such as basemap gallery, layer list and legend.",
        "Created, managed and analyzed map services in ArcGIS Server."
      ],
      tech: "ASP.NET, JavaScript, Team Foundation Server"
    },
    "rapdrp": {
      title: "R-APDRP Jharkhand", client: "Ministry of Power, Jharkhand, India", company: "North South GIS",
      categories: ["web", "desktop"], tags: ["ArcGIS Server", "ArcFM Server", "Geocortex", "Silverlight", "SQL Server"],
      blurb: "Web GIS for viewing, editing and tracing an electric network.",
      intro: "A web GIS for the state's electric utilities to view, edit, search and trace network data over the internet or intranet, integrated with network analysis and CRM, built on ArcGIS Server and ArcFM Server.",
      points: [
        "Integrated the GIS with the CRM, Energy Audit and Document Management System modules.",
        "Created stored procedures and WCF services, and bulk XML for PRDC integration.",
        "Built desktop tools to fix errors in survey data, and validation tools such as attribute and voltage checks.",
        "Developed custom Geocortex widgets with the ArcGIS Silverlight API, and SSRS reports.",
        "Published geoprocessing tools with Python and ArcPy, and added capabilities to ArcGIS Server map services."
      ],
      tech: "C#, ArcObjects, Python, ArcGIS Server, ArcGIS Silverlight API, Geocortex Essentials, SQL Server 2008, TFS"
    },
    "sharjah": {
      title: "Sharjah Guide Map", client: "Directorate of Town Planning and Survey", company: "North South GIS",
      categories: ["web"], tags: ["Silverlight", "ArcSDE 10", "Oracle 11g", "Routing"],
      blurb: "An interactive city guide map with routing and driving directions.",
      points: [
        "Took part in the requirement study, design and development.",
        "Developed the web application, with real-time access to geospatial data, routing and driving directions.",
        "Worked on modules for pushing user data into the database and on route sequencing."
      ],
      tech: "Oracle 11g, ArcSDE 10, ArcGIS Desktop 10, ArcGIS Server 10, ArcGIS Silverlight API, Silverlight"
    }
  },

  education: [
    { degree: "B.Tech, Computer Science Engineering", school: "Nalanda Institute of Engineering and Technology (JNTU Kakinada), Andhra Pradesh", year: "2010" }
  ],

  certifications: [
    "Microsoft .NET Framework: Application Development Foundation",
    "Microsoft .NET Framework: Design and Development of Web-Based Applications",
    "Microsoft SQL Server 2005: Implementation and Maintenance",
    "Microsoft Certification: HTML5 with JavaScript and CSS3"
  ]
};
