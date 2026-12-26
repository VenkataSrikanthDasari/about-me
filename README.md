# Srikanth Dasari · Portfolio site

A one-page portfolio with a printable resume page. Plain HTML, CSS and JavaScript: no build step and no frameworks. The only things loaded from the internet are two Google Fonts (Inter Tight and JetBrains Mono).

## What's in the folder

```
index.html        the portfolio page
resume.html       printable resume (Print or save as PDF button)
css/style.css     portfolio styles
css/resume.css    resume styles
js/data.js        your resume content: contact, jobs, projects, skills, education
js/site.js        short lines for this design: hero line, service rows, which projects lead "Selected work"
js/main.js        builds the portfolio from data.js and site.js
js/resume.js      builds resume.html from data.js
img/portrait.jpg  your photo
img/favicon.svg   browser tab icon
```

## Editing

- Change a job, project, skill or your contact details in `js/data.js`. Both pages update.
- Change the hero sentence, the four service rows, the About text or the contact heading in `js/site.js`.
- Pick which six projects show as large cards with `selectedWork` in `js/site.js`. All projects are still listed in the "All projects" index.
- Hide the phone number by deleting or commenting out the `phone:` line in `js/data.js`.
- Replace `img/portrait.jpg` with another photo (portrait, about 4:5) to change the picture.

## The resume link

Every "Resume" link (top menu, hero, contact card, footer) opens `resume.html`, which is built from the same content and prints cleanly to Letter paper. To link a PDF instead:

1. Make a folder called `assets` and put the PDF in it, for example `assets/Srikanth_Dasari_Resume.pdf`.
2. In `js/data.js`, set `resumeUrl: "assets/Srikanth_Dasari_Resume.pdf"` to send every Resume link to the PDF, or uncomment `resumePdf` to keep the resume page and add a "Download PDF" button to it.

## Looking at it on your computer

Double-click `index.html` and it opens in your browser. Everything works from the file except that some browsers block the "Copy" button on files opened this way.

## Putting it online (free options)

Upload the whole folder, keeping its structure. `index.html` must be at the top level.

- **GitHub Pages:** create a repository named `VenkataSrikanthDasari.github.io`, upload these files, and the site appears at `https://venkatasrikanthdasari.github.io` within a few minutes. (Or use any repository and turn on Pages under Settings → Pages.)
- **Netlify:** sign in at app.netlify.com, open "Add new site → Deploy manually" and drag this folder onto the page.
- **Cloudflare Pages / Vercel:** create a project and upload the folder; no build command is needed.

To use your own domain, add it in the host's domain settings and follow the DNS steps they show.

## Before you publish

Your email address and phone number are shown on both pages, so anyone who visits can see them. Remove the `phone:` line in `js/data.js` if you'd rather not publish the number.
