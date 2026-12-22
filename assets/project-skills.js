/* Graham Meridian — applied skills only.
   Edit the project list below as work is actually demonstrated.
   Each entry is [skill name, evidence/application, show on homepage].
   The homepage and project pages use this same source of truth.
   Do not add skills which are only planned or currently being learned. */
const appliedProjectSkills = {
  "coffee": [
    [
      "Excel",
      "50-indicator sustainability assessment framework and research source register",
      true
    ],
    [
      "Research & indicator design",
      "Developed the sustainability dimensions, indicators and scope",
      true
    ],
    [
      "Data sourcing",
      "Compiled a preliminary register of research sources",
      true
    ],
    [
      "Git & GitHub",
      "Published the project repository, charter and framework workbook",
      true
    ],
    [
      "Technical documentation",
      "Created charter and project README",
      false
    ]
  ],
  "telecommunications": [
      [
          "QGIS",
          "Integrated and styled point, line and polygon infrastructure layers in a regional pilot",
          true
      ],
      [
          "CAD-to-GIS / DXF",
          "Converted DWG engineering drawings to ASCII DXF for GIS import",
          true
      ],
      [
          "GeoPackage & spatial data management",
          "Consolidated the pilot boundary, assets and associated source attributes in a structured database",
          true
      ],
      [
          "Spatial data QA/QC",
          "Used expressions and spatial checks to test for missing attributes, duplicate IDs, geometry issues and out-of-scope records",
          true
      ],
      [
          "Coordinate reference systems",
          "Verified common projected CRS for map layers and meter-based measurement",
          false
      ],
      [
          "Spatial extraction & geometric predicates",
          "Isolated in-scope pole and equipment features while retaining source records",
          false
      ],
      [
          "Attribute schema & traceability",
          "Reviewed standardized asset identifiers, classifications, CAD handles and source fields",
          false
      ],
      [
          "GIS expression writing",
          "Applied conditional, aggregate and geometry expressions for integrity and completeness checks",
          false
      ],
      [
          "Grouped statistical analysis",
          "Summarized asset classes and cable lengths using Statistics by Categories",
          false
      ],
      [
          "Linear measurement",
          "Validated stored geometry lengths against calculated planar lengths",
          false
      ],
      [
          "Geometry validation",
          "Checked null/empty and invalid geometries and identical geometry representations",
          false
      ],
      [
          "Infrastructure asset mapping & cartography",
          "Designed an A3 categorized label-free infrastructure inventory map and legend",
          false
      ],
      [
          "Technical documentation",
          "Recorded inventory metrics, quality results and the source map for the technical case study",
          false
      ]
  ],
  "hka": [
    [
      "QGIS",
      "Mapped public transit services and essential destinations",
      true
    ],
    [
      "GTFS",
      "Processed transit routes and stop information",
      true
    ],
    [
      "Vector spatial analysis",
      "Prepared and mapped route and destination features",
      true
    ],
    [
      "Cartography",
      "Produced a regional transit network map",
      true
    ],
    [
      "Spatial data management",
      "Organized the transit and community destination inventories",
      false
    ]
  ],
  "surf-atlas": [
    ["Web-GIS", "Developed, tested and deployed a responsive interactive geospatial web application", true],
    ["QGIS", "Prepared and curated coastal road and surf-location layers", true],
    ["Leaflet.js", "Developed an interactive web mapping application", true],
    ["JavaScript", "Implemented dynamic filtering, asynchronous data loading and map interactions", true],
    ["GeoJSON", "Integrated spatial point and line datasets", true],
    ["HTML & CSS", "Developed and styled a responsive web interface", true],
    ["GitHub Pages", "Published a publicly accessible geospatial application", true],
    ["Spatial data QA/QC", "Validated feature counts, geometry types and spatial attributes", true],
    ["Cartographic design", "Designed custom terrain, symbology and geographic labels", true]
  ],
  "coastal": [],
  "healthcare": [
    [
      "QGIS",
      "Imported points and performed regional spatial analysis",
      true
    ],
    [
      "Geodesic buffer analysis",
      "Created 50- and 100-mile distance zones",
      true
    ],
    [
      "Spatial data QA/QC",
      "Grouped designation records by unique facility identifier to prevent double counting",
      true
    ],
    [
      "Cartography",
      "Produced the regional geographic proximity map",
      true
    ],
    [
      "Spatial data management",
      "Maintained the selected hospital inventory and associated attributes",
      false
    ],
    [
      "Coordinate reference systems",
      "Imported WGS 84 point coordinates",
      false
    ],
    [
      "Proximity analysis",
      "Compared geographic coverage at two distance thresholds",
      false
    ],
    [
      "Dissolve geoprocessing",
      "Merged overlapping geodesic zones separately at each distance",
      false
    ],
    [
      "Excel",
      "Organized the facility research workbook",
      false
    ],
    [
      "Source verification",
      "Checked JCI directory records and compiled map source information",
      false
    ],
    [
      "Technical documentation",
      "Produced the technical report with findings, methodology and limitations",
      false
    ]
  ]
};

(function renderAppliedSkills() {
  "use strict";
  const element = (tag, text, className) => {
    const node = document.createElement(tag);
    if (text) node.textContent = text;
    if (className) node.className = className;
    return node;
  };
  document.querySelectorAll("[data-applied-summary]").forEach(target => {
    const project = appliedProjectSkills[target.dataset.appliedSummary] || [];
    const featured = project.filter(skill => skill[2]).slice(0, 4);
    target.replaceChildren();
    if (!featured.length) {
      target.append(element("span", "Applied skills not yet recorded", "skills-pending"));
      return;
    }
    const list = element("ul", "", "skill-tags");
    list.setAttribute("aria-label", "Selected applied skills");
    featured.forEach(skill => list.append(element("li", skill[0])));
    target.append(list);
  });
  document.querySelectorAll("[data-applied-skills]").forEach(target => {
    const project = appliedProjectSkills[target.dataset.appliedSkills] || [];
    target.replaceChildren();
    if (!project.length) {
      target.append(element("p", "No applied technical skills recorded yet. This project is currently planned.", "skill-note"));
      return;
    }
    const list = element("dl", "", "applied-list");
    project.forEach(skill => {
      const row = element("div");
      row.append(element("dt", skill[0]), element("dd", skill[1]));
      list.append(row);
    });
    target.append(list);
  });
})();
