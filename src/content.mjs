export const roles = {
 all: {
   label:'All roles', icon:'grid', bio:'I’m a computer science student at Chandigarh University. I build products, analyze data, and explore AI and application security.',
   work:['campus','image','sql','baymax','qr'],
   internship:'I built and tested features for web tools in an Agile team. I also worked with senior developers to investigate and fix issues in live applications.',
   skills:[
     ['Business analysis','SQL, MySQL, Excel lookups, process mapping and data aggregation.'],
     ['Product management','User journeys, prototyping, feature validation and Agile teamwork.'],
     ['Cybersecurity','Authentication, sessions, HTTPS and networking fundamentals.'],
     ['AI & development','Stable Diffusion, basic Python, React, JavaScript, C++ and Git.']
   ]
 },
 'business-analyst': {
   label:'Business Analyst', icon:'chart', pdf:'Business_Analyst',
   bio:'I use SQL to measure player retention and analyze team structures. I’ve completed all 50 exercises in LeetCode’s SQL 50 study plan.',
   alt:'An analytics dashboard with a chart, a pie graph and a database',
   work:['sql','baymax'],
   internship:'I investigated problems in live web applications with senior developers. I also tested new features to check whether they behaved as intended.',
   skills:[
     ['SQL & MySQL','Joins, subqueries, filtering, date calculations and aggregation.'],
     ['Excel','VLOOKUP, HLOOKUP and XLOOKUP for matching records across tables.'],
     ['Process analysis','Workflow mapping, issue investigation and feature validation.'],
     ['Applied practice','Next-day player retention, direct report counts and team age summaries.']
   ]
 },
 'product-manager': {
   label:'Product Manager', icon:'layers', pdf:'Product_Manager',
   bio:'I built a campus map that takes students from search to directions in two steps. I also designed a booking flow for patients.',
   alt:'A product design workspace with a map prototype, design layers and a location pin',
   work:['campus','baymax','qr'],
   internship:'I implemented features for web tools and tested them with an Agile team. I worked with senior developers on issues that users encountered in production.',
   skills:[
     ['Product design','User journeys, workflow mapping, feature definition and prototyping.'],
     ['Product analytics','SQL joins, aggregation, subqueries and Excel lookups.'],
     ['Prototyping','React, JavaScript, Tailwind CSS and responsive interfaces.'],
     ['Delivery','Agile collaboration, Git, feature testing and production issue investigation.']
   ]
 },
 cybersecurity: {
   label:'Cybersecurity', icon:'shield', pdf:'Cybersecurity',
   bio:'I study how web apps verify identity and protect records. My QR attendance prototype checks for expired sessions and duplicate check-ins.',
   alt:'A fingerprint on a laptop screen with a padlock and security shield',
   work:['qr','baymax'],
   internship:'While working on web applications, I investigated production issues with senior developers and tested new features.',
   skills:[
     ['Application security','Authentication, session cookies, hashing and encryption concepts.'],
     ['Networking','TCP/IP, HTTP requests and responses, HTTPS and client-server architecture.'],
     ['Web & data','JavaScript, Flask, React, SQL and MySQL.'],
     ['Tools & infrastructure','Git, basic Python and AWS fundamentals including S3 and EC2.']
   ]
 },
 'ai-intern': {
   label:'AI Intern', icon:'chip', pdf:'AI_Intern',
   bio:'I built a text-to-image generator with Stable Diffusion and optimized tensor operations to make image generation faster.',
   alt:'A laptop displaying a mountain landscape, with an AI chip and a network of connected nodes',
   work:['image','sql'],
   internship:'I built and tested web features, then worked with senior developers to diagnose and resolve application issues in production.',
   skills:[
     ['Generative AI','Integrating pretrained Stable Diffusion models into a text-to-image pipeline.'],
     ['Inference','Optimizing tensor operations to reduce image generation time.'],
     ['Data','MySQL, SQL joins, subqueries and aggregation.'],
     ['Programming & tools','Basic Python, C++, JavaScript, Flask, React and Git.']
   ]
 }
};

export const projects = {
 campus:{
   title:'Campus Navigation App', category:'Product design', date:'May 2025', cover:'campus.svg',
   tags:['React','Tailwind CSS','Prototyping'],
   summary:'A campus map that takes students from finding a service to getting directions in two steps.',
   issue:'Students need to know both where a service is and how to get there. Switching between a directory and a separate map adds an extra search.',
   built:'I designed and built a responsive React prototype. Students select a service, then see its location and route in the same interface. I used Tailwind CSS to keep the map usable on smaller screens.',
   takeaway:'I’d test whether a new student can find a service and start a route without help. Time to start directions and the number of repeated searches would show where the flow gets confusing.',
   demo:'map'
 },
 image:{
   title:'Text-to-Image Generator', category:'Generative AI', date:'May 2024', cover:'horizon.webp',
   tags:['Stable Diffusion','Inference'],
   summary:'An image generation pipeline that turns a written prompt into an image using a pretrained model.',
   issue:'The main challenge was making image generation faster while keeping the prompt-to-image workflow simple.',
   built:'I integrated pretrained Stable Diffusion into a pipeline that accepts text and returns an image. I optimized tensor operations during inference to reduce generation time.',
   takeaway:'I’d benchmark the same prompts at a fixed seed and resolution, tracking time per image and checking whether the outputs still match each prompt.',
   demo:'pipeline'
 },
 sql:{
   title:'SQL 50: Retention & Reporting', category:'Business analysis', cover:'sql.svg',
   tags:['MySQL','Joins','Aggregation'],
   summary:'Two business questions from my 50 completed SQL exercises, covering player retention and team reporting.',
   issue:'Who came back the day after joining? How many people report directly to each manager? Both questions depend on choosing the right rows before counting.',
   built:'For retention, I matched each player’s first login to activity on the next calendar day. For team reporting, I joined the employee table to itself and grouped by manager to count reports and calculate the team’s average age.',
   takeaway:'The retention denominator is everyone who first logged in. Counting events would give extra weight to people who logged in more often.',
   demo:'retention'
 },
 baymax:{
   title:'Baymax', category:'Health product', date:'Dec 2025', cover:'baymax.svg',repo:'Baymax',
   tags:['React','Django REST','SQLite'],
   summary:'A personal health companion prototype that connects specialty discovery with appointment requests.',
   issue:'A patient looking for a specialist also needs a way to request an appointment and check its status.',
   built:'I mapped the journey from choosing a specialty to requesting a visit and checking its status. The working prototype uses React and Django REST Framework with a local SQLite database. It matches keywords to specialties, then supports booking and appointment updates. Reminders remain a design concept.',
   takeaway:'I’d track how many patients move from viewing a specialty to requesting an appointment, and where they stop. The matching step uses a simple keyword rule and provides no diagnosis.',
   demo:'journey'
 },
 qr:{
   title:'QR Attendance', category:'Application security', cover:'attendance.svg',repo:'final-project',
   tags:['Spring Boot','React','MongoDB'],
   summary:'A classroom attendance prototype that rejects invalid, expired and duplicate check-ins.',
   issue:'A class needs a way to accept a check-in once, during the correct session, and give teachers a usable attendance summary.',
   built:'The React interface lets staff create a class session and students scan a QR code. The Spring Boot service checks the session token and whether the student has already checked in. MongoDB stores the attendance records.',
   takeaway:'The demo checks tokens, but its API still needs server-side authentication and role permissions before use with real student records. The dashboard uses fictional data.',
   demo:'scan'
 }
};
export const notes = {
 'business-analyst': {
  baymax:['Mapping a patient journey from finding a specialty to following up on an appointment.','I’d measure the share of people who book after viewing a specialty. Splitting the steps into discovery, selection and booking would show where the biggest drop occurs.'],
 },
 'product-manager':{
  qr:['A check-in flow for students and a session summary for staff, connected by one QR code.','I’d test whether students understand a rejected scan. A repeat scan should confirm the earlier check-in, while an expired session should tell them to contact the teacher.']
 },
 cybersecurity:{
  baymax:['A healthcare prototype with separate patient and doctor workflows for appointment records.','I’d require server-side ownership checks for each appointment. A patient should see their own bookings, and only the assigned clinician should be able to update the visit status. These are proposed safeguards.']
 },
 'ai-intern':{
  sql:['Preparing one record per player to measure next-day retention using MySQL.','The same preparation matters when creating datasets for an AI feature. I’d first check that each player appears once before turning the next-day return into a label.']
 }
};

