import { ArrowUpRight, ArrowDown } from 'lucide-react';
import ProjectDisclosure from '../components/ProjectDisclosure';
import './project-gallery.css';

const demo = 'https://colejorgensen28-jobfinder-mvp-streamlit-app-y5bg8r.streamlit.app/';
const terrainStory = 'https://storymaps.arcgis.com/stories/38c29a40909d4fcd8070e5e6805f54a2';

export default function Home() {
  return <>
    <a className="skip-link" href="#main">Skip to main content</a>
    <header className="header wrap">
      <a href="#home" className="identity" aria-label="Cole Jorgensen home"><span className="monogram">CJ<span>↗</span></span><span>Cole Jorgensen</span></a>
      <nav aria-label="Main navigation"><a href="#home">Home</a><a href="#about">About</a><a href="#work">Projects</a><a href="#connect">Connect</a></nav>
    </header>
    <main id="main">
      <section id="home" className="intro wrap" aria-labelledby="intro-title">
        <div className="eyebrow"><span className="dot" /> GIS · APPLICATIONS · STORYTELLING</div>
        <h1 id="intro-title">A sense of place.<br /><span>A world of possibility.</span></h1>
        <div className="intro-bottom"><p>I’m Cole Jorgensen. I use maps, data, and software to explore places and build useful tools.</p><a className="work-link" href="#work">Explore my work <ArrowDown size={20} /></a></div>
      </section>

      <section id="about" className="about wrap" aria-labelledby="about-title">
        <div className="about-photo"><img src="/images/cole-jorgensen.jpeg" alt="Cole Jorgensen wearing a dark suit and tie" width={3024} height={4032} loading="lazy" /></div>
        <div className="about-copy">
          <div className="eyebrow">BEHIND THE PROJECTS</div><h2 id="about-title">About me</h2>
          <p className="about-lead">I bring maps, data, and application development together to explore how people connect with places.</p>
          <p>My work spans GIS analysis, interactive storytelling, and practical web applications. Through housing suitability, community resilience, hurricane research, and location-based applications, I explore how geography can support planning, explain environmental change, and connect people with opportunities.</p>
          <p>I’m interested in GIS analysis and web mapping roles where I can turn spatial data into clear explanations and useful tools. My projects combine ArcGIS Pro and StoryMaps with Python, JavaScript, Leaflet, and R to analyze geographic data and communicate the results.</p>
          <div className="tags"><span>Geographic information systems</span><span>Web applications</span><span>Interactive storytelling</span></div>
          <div className="evidence-links"><a className="primary-link" href="/resume/cole-jorgensen-resume.pdf" target="_blank" rel="noreferrer">View my résumé (PDF) <ArrowUpRight size={19} /></a><a className="text-link" href="/resume/cole-jorgensen-resume.pdf" download>Download résumé <ArrowDown size={17} /></a></div>
        </div>
        <div className="education" aria-labelledby="education-title">
          <h3 id="education-title">Education</h3><div className="education-grid">
            <article className="education-entry"><p className="education-date">Expected May 2027</p><h4>University of Tennessee, Knoxville</h4><p className="education-degree">Bachelor of Science in Geographic Information Science and Technology</p><p><strong>Relevant coursework:</strong> Geovisualization and Geographic Information Science; GIS Programming; GIS for Terrain Analysis</p><p><strong>Academic focus:</strong> Spatial data analysis and programming for environmental, terrain, and urban applications.</p></article>
            <article className="education-entry"><p className="education-date">June 2022 – December 2025</p><h4>Florida International University</h4><p className="education-degree">Coursework in Crime Science</p><p>Minor in Political Science</p><p>GPA: 3.5</p></article>
          </div>
        </div>
      </section>

      <section id="work" className="work wrap" aria-labelledby="work-title">
        <div className="section-heading"><h2 id="work-title">Projects</h2><span>08 / SELECTED WORK</span></div>
        <p className="gallery-intro">Choose a cover to explore the story, evidence, and tools behind each project.</p>
        <div className="project-gallery">
          <ProjectDisclosure id="resilience-atlas" number="01" category="GIS / COMMUNITY RESILIENCE" title="East Tennessee Resilience Atlas"
            description="An interactive study of where social vulnerability, distance to hospitals, and flood-loss potential overlap across 33 East Tennessee counties and 618 census tracts."
            cover="/images/east-tennessee-atlas.jpg" coverAlt="East Tennessee county map with Monroe County selected in the combined priority view."
            tags={['Spatial analysis', 'Python', 'Leaflet']}>
            <div className="prototype-overview">
              <h4>Which counties stand out when access to hospitals gets more weight?</h4>
              <p>I combined CDC social vulnerability data, mapped hospital locations, and FEMA inland-flood loss scores. Monroe County ranked first under both sets of weights. Its county center lies 27.7 km from the nearest mapped hospital by straight-line distance. Hamilton moved from third to fifth when I increased the weight on hospital distance.</p>
              <p>Explore the county and tract maps, compare model assumptions, or download the evidence behind a ranking. County-center distances describe geographic proximity. Individual travel times and hospital capacity require separate evidence.</p>
              <a className="primary-link" href="/east-tennessee-atlas/#research">Explore the atlas findings <ArrowUpRight size={19} /></a>
            </div>
          </ProjectDisclosure>

          <ProjectDisclosure id="terrain" number="02" category="GIS / URBAN PLANNING" title="Knoxville’s Urban Growth Based on Terrain"
            description="An individual Spring 2026 GEOG 454 project combining terrain and planning factors to investigate housing suitability."
            cover="/evidence/knoxville-housing-suitability.png" coverAlt="Knoxville housing suitability map with a green and red model surface, roads, and the city boundary." coverWidth={2400} coverHeight={1500}
            tags={['ArcGIS Pro', 'Terrain analysis', 'Suitability modeling']}>
<div className="professional-story">
            <section aria-labelledby="terrain-context"><h4 id="terrain-context">Context and purpose</h4><p>Knoxville’s terrain creates opportunities and constraints for housing growth. For my individual Spring 2026 GEOG 454 GIS for Terrain Analysis project, I investigated how terrain, accessibility, environmental constraints, land cover, and zoning could identify relatively suitable housing areas. My goal was to explain a spatial model to a planning audience.</p></section>
            <section aria-labelledby="terrain-role"><h4 id="terrain-role">My role</h4><p>I carried out the GIS analysis, developed the maps, and organized the results into an ArcGIS StoryMap. I used agency datasets credited below; my contribution was combining, analyzing, and communicating them.</p></section>
            <section aria-labelledby="terrain-methods"><h4 id="terrain-methods">Methods and tools</h4><p>In ArcGIS Pro, I put the datasets on the same map reference system and limited them to the study area. I calculated slope from elevation and measured distance to roads, water, and buildings. I scored each factor from 1 to 5, then combined the scores while giving more influence to factors I considered more important (weighted overlay). Slope received the greatest emphasis, followed by road access and proximity to existing development. Gentle slopes of 0–5 degrees received high suitability.</p></section>
            <section aria-labelledby="terrain-results"><h4 id="terrain-results">Results and limits</h4><p>I produced four web maps and a published StoryMap. Higher modeled suitability occurs where gentle terrain, access, suitable land cover and zoning, and fewer environmental constraints coincide. The final map below preserves that result. It describes relative suitability under my assumptions; ownership, costs, utilities, demand, and future zoning require further investigation before a planning decision.</p></section>
            <section aria-labelledby="terrain-reflection"><h4 id="terrain-reflection">Reflection</h4><p>I learned that a suitability map reflects choices about factors, scores, and weights. Explaining those choices is part of making the analysis useful. This project connected my GIS skills with planning and public communication. My next step is to document the exact scores and weights and compare alternatives to assess how sensitive the results are.</p></section>
          </div>

          <figure className="terrain-evidence" aria-labelledby="terrain-evidence-title">
            <h4 id="terrain-evidence-title">Evidence · Final housing suitability map</h4>
            <p>This static export preserves the final model as evidence on my personal portfolio. It can be viewed here without signing into ArcGIS.</p>
            <a href="/evidence/knoxville-housing-suitability.png" target="_blank" rel="noreferrer" aria-label="Open the full-resolution Knoxville housing suitability map"><img src="/evidence/knoxville-housing-suitability.png" alt="Knoxville housing suitability model with roads and the city boundary. Green indicates higher relative suitability and red lower suitability. A detailed text description follows." width={2400} height={1500} loading="lazy" /></a>
            <div className="map-legend" aria-label="Relative modeled suitability, lower to higher"><span>Lower suitability</span><span className="legend-ramp" aria-hidden="true" /><span>Higher suitability</span></div>
            <figcaption><strong>Knoxville housing suitability — final model.</strong> Analysis and map by Cole Jorgensen, Spring 2026. This map shows where my model rated land as more or less suitable for housing, alongside roads and the city boundary. It documents a course analysis and should be read with the limitations above.</figcaption>
            <details className="evidence-description"><summary>Map description and source credits</summary><p>The map shows the irregular Knoxville city boundary in black with a network of gray roads. Most of the displayed modeled area is green, with lower-suitability red areas in narrower patches, including along parts of the river corridor. Colors change from red through yellow to green as the model’s suitability score increases. These scores compare areas under my chosen assumptions; they do not approve individual properties for development or predict where homes will be built. White areas have no suitability surface shown in this export. The description provides a text equivalent without relying only on color.</p><p>Project data sources credited in the original StoryMap: USGS 3DEP elevation; U.S. Census Bureau TIGER/Line roads and water; Microsoft Building Footprints; FEMA flood zones; Esri/USGS National Land Cover Database; City of Knoxville boundary; Knoxville–Knox County Planning zoning; and KGIS. Static rendering produced through Esri’s public map-printing service. <a href="/evidence/terrain-evidence-notes.txt">Read the evidence and attribution notes</a>.</p></details>
            <div className="evidence-links"><a className="text-link" href="/evidence/knoxville-housing-suitability.png" download>Download map evidence <ArrowDown size={17} /></a><a className="text-link" href={terrainStory} target="_blank" rel="noreferrer">Read the original StoryMap <ArrowUpRight size={17} /></a></div>
            <p className="project-note">The original interactive StoryMap is hosted through UTK ArcGIS. The map image and explanation on this page are stored separately in my personal GitHub repository.</p>
          </figure>

          </ProjectDisclosure>

          <ProjectDisclosure id="snail-kite" number="03" category="GEOVISUALIZATION / WILDLIFE" title="The Everglade Snail Kite"
            description="An individual Spring 2026 GEOG 311 StoryMap connecting a wildlife narrative with a species-focused critical-habitat map."
            cover="/evidence/snail-kite-critical-habitat.png" coverAlt="Map of peninsular Florida with designated Everglade snail kite critical habitat highlighted in dark red." coverWidth={2400} coverHeight={1500}
            tags={['ArcGIS StoryMaps', 'Web mapping', 'Geographic communication']}>
            <p className="project-lead">Giving an ecological story a geographic context.</p>
            <div className="professional-story">
              <section aria-labelledby="kite-context"><h4 id="kite-context">Context and purpose</h4><p>For my individual Spring 2026 GEOG 311 Geovisualization and Geographic Information Science project at the University of Tennessee, Knoxville, I created a StoryMap introducing the Everglade snail kite. I wanted to connect a wildlife narrative with a map locating designated critical habitat in Florida.</p></section>
              <section aria-labelledby="kite-role"><h4 id="kite-role">My role</h4><p>I composed the StoryMap, organized supporting information, and configured the species-focused web map. My contribution was organizing and explaining geographic information for readers. Habitat boundaries came from the U.S. Fish and Wildlife Service; ecological information and photographs were credited to their original sources.</p></section>
              <section aria-labelledby="kite-methods"><h4 id="kite-methods">Methods and tools</h4><p>I used ArcGIS StoryMaps to combine narrative, attributed imagery, and an interactive map, drawing on information cited from USFWS and the Florida Fish and Wildlife Conservation Commission. In ArcGIS Map Viewer, I selected the areas labeled “Everglade snail kite” from the public USFWS habitat dataset. I added that focused map and a color key to the story so readers could locate the places discussed in the text.</p></section>
              <section aria-labelledby="kite-results"><h4 id="kite-results">Results and limits</h4><p>The result was a published StoryMap, first published April 1, 2026, and an accompanying interactive habitat map. The static map below preserves the geographic evidence independently of university access. The map shows areas officially designated as critical habitat by the U.S. Fish and Wildlife Service. It does not show every place the bird occurs, or the locations of individual birds or nests. This project did not produce new field observations or a population estimate.</p></section>
              <section aria-labelledby="kite-reflection"><h4 id="kite-reflection">Reflection</h4><p>I learned that narrative introduces a subject while a map places it geographically. Clear labels and source credits help readers distinguish my presentation work from the underlying agency data. This strengthened my interest in environmental communication. In future revisions, I would review the map description alongside the narrative to keep its scope and limitations clear.</p></section>
            </div>
            <figure className="terrain-evidence" aria-labelledby="kite-evidence-title">
              <h4 id="kite-evidence-title">Evidence · Designated critical habitat map</h4>
              <p>This personally hosted static rendering preserves the map evidence independently of my university ArcGIS account.</p>
              <a href="/evidence/snail-kite-critical-habitat.png" target="_blank" rel="noreferrer" aria-label="Open the full-resolution Everglade snail kite critical habitat map"><img src="/evidence/snail-kite-critical-habitat.png" alt="Central and southern peninsular Florida with designated critical habitat in dark red, including areas along Lake Okeechobee and inland from southeastern coastal cities. A detailed description and credits follow." width={2400} height={1500} loading="lazy" /></a>
              <p className="habitat-key"><span aria-hidden="true" /> Dark red: final designated critical habitat</p>
              <figcaption><strong>Everglade snail kite critical habitat in Florida.</strong> Map accompanying my Spring 2026 StoryMap. The shaded areas show officially designated critical habitat. I selected the snail kite habitat areas and created the map and story using USFWS boundary data. This export uses the source services available when rendered and is not a frozen April 2026 dataset snapshot.</figcaption>
              <details className="evidence-description"><summary>Map description and source credits</summary><p>Dark red areas show designated critical habitat over a beige land and pale blue water basemap. Highlighted areas appear along part of Lake Okeechobee, inland wetlands west of the southeastern coastal cities, and smaller inland patches farther north. Unshaded areas do not establish that the species is absent or that habitat is unsuitable.</p><p>Critical habitat data: U.S. Fish and Wildlife Service, shared by Esri_US_Federal_Data under <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noreferrer">Creative Commons Attribution 4.0</a>, filtered to the Everglade snail kite. Basemap credits printed in the image include Esri, TomTom, Garmin, FAO, NOAA, USGS, OpenStreetMap contributors, the GIS User Community, and CGIAR. <a href="/evidence/snail-kite-evidence-notes.txt">Read the complete evidence and attribution notes</a>.</p></details>
              <div className="evidence-links"><a className="text-link" href="/evidence/snail-kite-critical-habitat.png" download>Download map evidence <ArrowDown size={17} /></a><a className="text-link" href="https://storymaps.arcgis.com/stories/651b5e42fbf14de0bf85e3101c221870" target="_blank" rel="noreferrer">Read the original StoryMap <ArrowUpRight size={17} /></a></div>

            </figure>
          </ProjectDisclosure>

          <ProjectDisclosure id="church-atlas-project" number="04" category="WEB MAPPING / PROTOTYPE" title="Church Atlas"
            description="A geographic search interface for exploring sample church listings, comparing profiles, and planning a visit."
            cover="/images/church-atlas-cover.jpg" coverAlt="Church Atlas interface with location and denomination filters, a map of sample listings, and nearby church cards."
            tags={['JavaScript', 'Leaflet', 'Web GIS', 'Interface design']}>
            <div className="prototype-overview"><h4>Exploring communities through location</h4><p>Church Atlas combines an interactive map with structured filters to help visitors explore sample church listings. Users can search an area, adjust a geographic radius, filter by denomination and visit needs, compare profiles, and save favorites and a visit plan in their browser.</p><p><strong>Skills demonstrated:</strong> Geographic filtering, organizing categorical data, JavaScript interface development, and building an interactive web map with Leaflet.</p><a className="primary-link" href="/church-atlas/">Open Church Atlas demo <ArrowUpRight size={19} /></a><p className="project-note">The prototype uses sample listings and illustrative source-status labels. Favorites and visit plans are stored locally in the browser.</p><h4>Evidence</h4><p>The cover screenshot shows the actual prototype’s filters, sample markers, search radius, and results. Interface by Cole Jorgensen; map rendered with Leaflet, © OpenStreetMap contributors. The application source is stored in my personal GitHub repository.</p><p><a className="text-link" href="/images/church-atlas-cover.jpg" target="_blank" rel="noreferrer">View full screenshot <ArrowUpRight size={17} /></a></p></div>
          </ProjectDisclosure>

          <ProjectDisclosure id="jobfinder-project" number="05" category="PYTHON / PROTOTYPE" title="JobFinder"
            description="A location-aware job-search prototype with interactive job markers, road-route estimates, and commute comparisons."
            cover="/images/jobfinder-cover.jpg" coverAlt="JobFinder prototype map showing sample job markers and geographic search controls."
            tags={['Python', 'Streamlit', 'GIS', 'Application development']}>
            <div className="prototype-overview"><h4>The job search, with location in focus</h4><p>JobFinder is a Python and Streamlit prototype for exploring jobs on a map, narrowing results with filters, and comparing opportunities with commute and job-fit information. The updated map requests a driving road route when a job is selected. Google Maps views let users choose a saved starting location and explore driving, transit, walking, or bicycling directions when the Maps Embed integration is configured.</p><p><strong>Skills demonstrated:</strong> Python application development, location-based information design, and turning search criteria into an interactive workflow.</p><a className="primary-link" href={demo} target="_blank" rel="noreferrer">Open JobFinder demo <ArrowUpRight size={19} /></a><p className="project-note">Updated November 17, 2026. Prototype with demonstration data. Road routes are estimates, not live-traffic guarantees; a labeled straight-line estimate is shown if routing is unavailable. Opens on Streamlit; the demo may need to wake after inactivity.</p><h4>Evidence</h4><p>The cover screenshot records an earlier version of the map interface with sample job locations; open the demo to explore the updated routing controls. The screenshot is stored on my personal portfolio so it remains viewable when the demo is asleep. Application by Cole Jorgensen; map attribution appears in the screenshot and includes CARTO and OpenStreetMap contributors.</p><p><a className="text-link" href="/images/jobfinder-cover.jpg" target="_blank" rel="noreferrer">View full screenshot <ArrowUpRight size={17} /></a></p></div>
          </ProjectDisclosure>
          <ProjectDisclosure id="helene" number="06" category="GEOG 413 / REMOTE SENSING" title="Hurricane Helene: Remote Sensing Analysis and Presentation"
            description="A GEOG 413 project combining an illustrated study of landscape change in western North Carolina with a presentation of my elevation and vegetation analysis."
            cover="/helene/asheville-sites.png" coverAlt="Map of the 404 study locations around Asheville and Black Mountain, colored by the share of each circle where both changes appeared."
            tags={['Satellite imagery', 'Elevation models', 'Python', 'Google Earth Engine']}>
            <div className="prototype-overview">
              <p className="project-lead">One GEOG 413 project, from remote sensing analysis to presentation.</p>
              <p>Our group investigated landscape change around Hurricane Helene in western North Carolina. My contribution focused on comparing elevation and vegetation change near Asheville. The illustrated study brings that work together with the group’s river, flood, and transportation analyses; my accompanying 15-slide presentation explains the landscape methods, findings, and limits.</p>
              <h4>A closer look at Gashes Creek Road</h4>
              <p>For the landscape portion of this group study, I compared ground surveys from 2017 and 2025 with satellite images taken before and after Helene in September 2024. We drew a 200-meter circle around each of 404 locations so that we could compare riverbanks, slopes, and road crossings at the same scale.</p>
              <figure><a href="/helene/gashes-creek.png"><img src="/helene/gashes-creek.png" loading="lazy" style={{width:'100%',height:'auto'}} alt="Three maps of the same Gashes Creek Road site showing ground-height differences, changes in vegetation greenness, and where the two overlap." /></a>
              <figcaption>At Gashes Creek Road near the Swannanoa River, the two changes overlapped on 0.83 hectares, or 8.21% of the land we could measure there. This was the highest share among the study sites.</figcaption></figure>
              <h4>What the other records tell us</h4>
              <p>Across the combined study area, both changes appeared on 24.98 hectares. Requiring a height difference greater than two meters instead of one reduced that area to 3.09 hectares. The ground surveys span eight years, so several years of erosion, construction, or other changes could contribute to what we see.</p>
              <p>Our group also mapped vegetation along the Broad River, compared satellite views of open water with high-water marks left by the flood, and examined 120 road incident records. Timing mattered. At Asheville, the French Broad River gauge recorded its provisional crest on September 27, a day before the post-storm satellite comparison began. A road closure could therefore sit beside a riverbank that appeared dry in the later image.</p>
              <h4>Analysis and presentation</h4>
              <p>Read the integrated study for the site comparisons and group findings, or download the presentation for a step-by-step explanation of my broader landscape analysis. The presentation reports results across the shared elevation and satellite footprint; the site figures above describe the 404 study locations.</p>
              <div className="evidence-links">
                <a className="primary-link" href="/helene/helene-study.pdf">Read the illustrated study (PDF)</a>
                <a className="primary-link" href="/helene/helene-landscape-presentation.pptx" download>Download the presentation (PowerPoint · 15 slides · 15.4 MB)</a>
              </div>
              <figure className="terrain-evidence">
                <a href="/helene/helene-landscape-presentation.pptx" aria-label="Download Cole Jorgensen’s Hurricane Helene landscape presentation"><img src="/helene/presentation-cover.png" alt="Presentation cover: Landscape change around Hurricane Helene. Ground height and vegetation near Asheville, North Carolina. Cole Jorgensen." width={1280} height={720} loading="lazy" /></a>
                <figcaption>My presentation compares 2017 and 2025 lidar elevation models with Sentinel-2 imagery from September 22 and October 12, 2024. Data and imagery credits appear in the slides and speaker notes.</figcaption>
              </figure>
            </div>
          </ProjectDisclosure>
          <ProjectDisclosure id="helene-ocean" number="07" category="GEOG 415 / QUANTITATIVE METHODS" title="Hurricane Helene over water"
            description="Our group followed Helene for 60 hours to see how ocean temperature, wind shear, and humidity varied as its winds rose from 40 to 120 knots."
            cover="/helene-ocean/storm-track.png" coverAlt="Map of the eleven overwater positions sampled along Helene’s September 2024 track."
            tags={['RStudio', 'Climate data', 'Spatial analysis']}>
            <div className="prototype-overview">
              <h4>What changed before Helene’s winds picked up?</h4>
              <p><strong>My contribution:</strong> I completed the ocean temperature and wind shear sections of this GEOG 415 group project. The paper and presentation combine those sections with our group’s humidity analysis.</p>
              <p>We compared conditions at 11 storm locations with the same places and dates from 1991 through 2020. The sea surface averaged 1.03°C warmer, and the air in the middle atmosphere averaged 34.33 percentage points more humid. Wind shear, the change in wind speed and direction with height, averaged 7.30 meters per second weaker.</p>
              <p>Of the three measurements, weaker shear had the closest relationship with larger wind gains over the next six hours. Those ten intervals follow a single storm, so they tell us when Helene strengthened without isolating what caused it.</p>
              <div className="evidence-links">
                <a className="primary-link" href="/helene-ocean/paper.pdf">Read the research paper (PDF)</a>
                <a className="primary-link" href="/helene-ocean/slides.pdf">View the presentation (PDF)</a>
              </div>
            </div>
          </ProjectDisclosure>
          <ProjectDisclosure id="nearcast" number="08" category="WEB GIS / EVENT PLANNING" title="Nearcast"
            description="Find East Tennessee events by county, distance, or a boundary you draw. Compare dates to see when nearby events overlap."
            cover="/images/nearcast.png" coverAlt="Nearcast map of downtown Knoxville and the UT campus beside November event listings."
            tags={['JavaScript', 'Leaflet', 'Spatial analysis', 'Event planning']}>
            <div className="prototype-overview"><h4>Which days have the most events nearby?</h4>
              <p><a className="text-link" href="https://nearcast-demo.colejorgensen28.chatgpt.site/" target="_blank" rel="noreferrer">Try the interactive demo <ArrowUpRight size={17} /></a></p>
              <p>I built Nearcast to help residents discover events and businesses review nearby schedules. Start with downtown Knoxville and the University of Tennessee in November 2026. Set a radius around a storefront, then open Business insights to compare days.</p>
              <p>The demo uses fixed public calendar snapshots. All 33 East Tennessee counties are searchable, but coverage varies. Event counts do not predict attendance or customer traffic. Map data © <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>.</p>
            </div>
          </ProjectDisclosure>
        </div>

      </section>


      <section id="connect" className="connect wrap" aria-labelledby="connect-title"><div><div className="eyebrow">LET’S CONNECT</div><h2 id="connect-title">Connect</h2><p>Interested in GIS, web mapping, or spatial application development? Connect with me on LinkedIn or Handshake, or explore my project code and portfolio repository on GitHub.</p></div><div className="contact-links"><a className="primary-link" href="https://www.linkedin.com/in/cole-jorgensen/" target="_blank" rel="noreferrer">Connect on LinkedIn <ArrowUpRight size={19} /></a><a className="text-link" href="https://app.joinhandshake.com/profiles/p7em9r" target="_blank" rel="noreferrer">Find me on Handshake <ArrowUpRight size={17} /></a><a className="text-link" href="https://github.com/colejorgensen28" target="_blank" rel="noreferrer">Explore my GitHub <ArrowUpRight size={19} /></a></div></section>
    </main>
    <footer className="footer wrap"><div><strong>Cole Jorgensen</strong><p>Maps, software, and stories.</p></div><a href="#home">Back to home <ArrowUpRight size={17} /></a></footer>
  </>;
}

