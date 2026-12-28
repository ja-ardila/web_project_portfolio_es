const english = {
  title: "Juan Andrés Ardila | Full-Stack Developer",
  description:
    "Juan Andrés Ardila’s portfolio. Full-stack developer with experience in engineering project management, Angular, React, and Node.js.",
  language: "Language",
  hello: "Hi, I’m",
  role: "Full-Stack Developer | TypeScript, React, Angular, and Node.js",
  intro:
    "I’m looking for a full-stack developer role. As a project engineer, I’ve coordinated technical teams and worked directly with clients. For my master’s project in Software Engineering at Universidad de los Andes, I built an Angular dashboard that lets warehouse staff check stock levels and locate products in a single search.",
  mainLinks: "Main links",
  cv: "View résumé",
  cvPath: "./cv-en.pdf",
  talk: "Let’s talk",
  skills: "Skills and tools",
  skillsSummary:
    "Tools I’ve used to build full-stack applications and business software, and to automate testing.",
  projects: "Featured projects",
  projectsSummary:
    "A selection of my work in frontend and backend development, API integration, and software testing.",
  invitation: "Let’s build something together",
  contact: "Contact",

  technologies: "Technologies",
  readMore: "Read more",
  close: "Close dialog",
  code: "View code",
  demo: "View demo",
  guide: "User guide (PDF in Spanish)",
  guideLabel: "CCP user guide (PDF in Spanish)",
  problem: "The problem",
  built: "What I built",
  verification: "How I tested it",

  ccpAlt: "CCP delivery route planner",
  ccpCategory: "Master’s capstone · Team project",
  ccpTitle: "CCP — Sales and inventory management",
  ccpSummary:
    "I built CCP’s web dashboard so administrators could check inventory by warehouse, set sales targets, and plan delivery routes.",
  ccpReadMore: "Read more about CCP — Sales and inventory management",
  ccpStatus: "Source code available · No public demo",
  teamRole: "My role on the team",
  search: "How I designed the search",
  ccpDetail1:
    "CCP distributes products across several countries. Before confirming an order, the sales team needed to know which warehouse had enough stock. Warehouse staff also needed to find the product on the shelves.",
  ccpDetail2:
    "Our team split the work across the backend, the mobile app, and the web dashboard. I took responsibility for the Angular dashboard. I integrated our team’s APIs and built registration forms, bulk product imports from Excel, and inventory search. I also added support for three languages and a high-contrast mode.",
  ccpDetail3:
    "I made it possible to search by name or barcode and grouped results by warehouse. Each result shows the quantity available alongside the aisle, rack, and shelf level. That gives warehouse staff the information they need to pick an order in a single search.",
  ccpDetail4:
    "I used Playwright to automate searches for a newly registered product by both name and barcode. I also checked that the interface displayed a clear message when a product didn’t exist.",

  aroundAlt: "User profile and photo gallery in Around the U.S.",
  aroundCategory: "Full-stack application",
  aroundSummary:
    "I built a private gallery for photos of places people have visited. I developed both the interface and the API so users could edit their profiles and manage their own photos.",
  aroundReadMore: "Read more about Around the U.S.",
  aroundStatus: "Video demo · Services paused",
  privacy: "How I protected the photos",
  aroundDetail1:
    "People needed to be able to close their browser, come back later, and find their photos. Each account also needed access to its own collection only.",
  aroundDetail2:
    "I built sign-up, sign-in, and profile editing in React. I created the API with Express and stored profiles and photo URLs in MongoDB. When someone returns to the app, the server verifies their session before loading their gallery.",
  aroundDetail3:
    "Even if the interface hides the delete button, someone can still send a deletion request directly to the server. I made the API check that the signed-in user owns the photo before allowing the deletion.",
  aroundDetail4:
    "In Postman, I tried deleting a photo from a different account. The API returned 403 Forbidden and kept the photo. I also verified that requests without a valid session returned 401 Unauthorized.",

  pokeAlt: "Poké Library home page",
  pokeCategory: "Frontend powered by a public API",
  pokeSummary:
    "I built a catalog of all 151 Pokémon from Kanto. As soon as the first 12 cards load, visitors can search by name or number and filter by any of the region’s 17 types.",
  pokeReadMore: "Read more about Poké Library",
  pokeStatus: "In development · Source code available",
  filters: "How I made the filters work",
  retry: "What happens if a request fails",
  pokeDetail1:
    "Pikachu is number 25 in the Pokédex. An Electric-type filter that checked only the first 12 cards would miss Pikachu and show an empty list. I wanted every filter to cover the entire catalog from the start.",
  pokeDetail2:
    "I built the catalog and detail views with React and TypeScript. I integrated PokéAPI and converted its responses into a consistent format for names, images, abilities, and stats. For descriptions, I prioritized Spanish and used English as a fallback.",
  pokeDetail3:
    "I created an index that maps each type to its Pokémon IDs. When someone selects a type, the app fetches up to 12 matches at a time. This lets visitors explore a type without loading all 151 Pokémon first.",
  pokeDetail4:
    "I wait until someone opens a card to fetch the description and habitat. If that request fails, they can retry it while the stats stay visible. Closing the detail view returns keyboard focus to the selected card.",

  cafeAlt: "Triple Espresso coffee shop home page",
  cafeCategory: "Responsive landing page",
  cafeTitle: "Coffee shop website",
  cafeSummary:
    "I turned Triple Espresso’s design into a website where visitors can check opening hours, find the shop’s address, and fill out a reservation form.",
  cafeReadMore: "Read more about the coffee shop website",
  cafeStatus: "Live demo",
  objective: "The goal",
  form: "How I guided visitors through the form",
  scope: "What the demo covers",
  cafeDetail1:
    "People planning a visit to Triple Espresso need to know where it is, when it opens, and how to request a table. My challenge was to make that information easy to find on the home page while following the design brief.",
  cafeDetail2:
    "I built the page with HTML and CSS, placed the hours and address up front, and added a direct link to the reservation form. I used Flexbox for the layout and BEM to organize the styles for the navigation, form, and footer.",
  cafeDetail3:
    "I connected each field to its label and used date, time, and email inputs. I used the browser’s built-in validation to require contact details and limit each request to parties of one to eight.",
  cafeDetail4:
    "I published the site on GitHub Pages. Visitors can fill out the form and check their entries. Checking table availability and confirming bookings would require a backend integration.",
};
