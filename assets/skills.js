/* Shared skill rendering for project case studies and the portfolio Skills page. */
(function () {
  "use strict";
  const order = ["applied", "learning", "future"];
  const headings = { applied: "Applied", learning: "Learning", future: "Future development" };
  const descriptions = {
    applied: "Used in a portfolio project.",
    learning: "Currently developing through project work.",
    future: "Planned for a future project phase."
  };
  const ranks = { applied: 3, learning: 2, future: 1 };

  // Combine shared skills: the strongest demonstrated status is shown once.
  // Preserve each project-specific status alongside its evidence link.
  function aggregate(projects) {
    const result = new Map();
    projects.forEach(project => {
      project.skills.forEach(skill => {
        const name = skill.name.trim();
        if (!name || !ranks[skill.status]) return;
        const key = name.toLowerCase();
        let item = result.get(key);
        if (!item) {
          item = { name, status: skill.status, application: skill.application || "", projects: [] };
          result.set(key, item);
        }
        if (ranks[skill.status] > ranks[item.status]) item.status = skill.status;
        const existing = item.projects.find(p => p.id === project.id);
        if (!existing) item.projects.push({ id: project.id, title: project.title, status: skill.status });
        else if (ranks[skill.status] > ranks[existing.status]) existing.status = skill.status;
      });
    });
    const groups = Object.fromEntries(order.map(status => [status, []]));
    result.forEach(item => groups[item.status].push(item));
    order.forEach(status => groups[status].sort((a, b) => a.name.localeCompare(b.name)));
    return groups;
  }
  const create = (tag, text, className) => {
    const el = document.createElement(tag);
    if (text) el.textContent = text;
    if (className) el.className = className;
    return el;
  };
  function groupSection(status, items, overview) {
    const section = create("section", "", "skills-group");
    const heading = create(overview ? "h2" : "h3", headings[status], "skills-heading");
    heading.append(create("span", String(items.length).padStart(2, "0"), "skills-count"));
    section.append(heading);
    if (overview) section.append(create("p", descriptions[status], "skills-description"));
    if (!items.length) {
      section.append(create("p", "No skills recorded yet.", "skills-description"));
      return section;
    }
    const list = create("ul", "", "skills-list");
    items.forEach(item => {
      const li = create("li", "", "skill-entry");
      li.append(create("span", item.name, "skill-name"));
      if (!overview && item.application) li.append(create("div", item.application, "skill-application"));
      if (overview) {
        const evidence = create("div", "", "skill-evidence");
        item.projects.forEach(project => {
          const link = create("a", project.title);
          link.href = "projects/" + encodeURIComponent(project.id) + ".html";
          link.title = headings[project.status] + " in this project";
          evidence.append(link);
          evidence.append(create("span", " · " + headings[project.status], "evidence-status"));
          evidence.append(create("span", "", "evidence-break"));
        });
        li.append(evidence);
      }
      list.append(li);
    });
    section.append(list);
    return section;
  }
  const records = window.GrahamProjectSkills || [];
  const overview = document.querySelector("[data-skills-overview]");
  if (overview) {
    const groups = aggregate(records);
    order.forEach(status => overview.append(groupSection(status, groups[status], true)));
  }
  const target = document.querySelector("[data-project-skills]");
  if (target) {
    const record = records.find(p => p.id === target.dataset.projectSkills);
    if (record) {
      const groups = aggregate([record]);
      order.forEach(status => {
        if (groups[status].length) target.append(groupSection(status, groups[status], false));
      });
    } else {
      target.append(create("p", "No technical skills recorded yet.", "skills-description"));
    }
  }
  // Expose pure aggregation for local tests and future site extensions.
  window.GrahamSkills = { aggregate };
})();
