const projectData = {
  phishing: {
    number: "CASE FILE 01 / THREAT INVESTIGATION",
    title: "Phishing Email Investigation & IOC Analysis",
    intro: "A simulated SOC-style investigation into a suspicious email, focused on extracting indicators of compromise, reviewing the evidence and documenting a reasoned verdict.",
    sections: [
      ["THE PROJECT", "I investigated a simulated phishing email in the way a SOC analyst might approach an employee-reported message. The work followed the email and its indicators from initial triage through to a documented conclusion."],
      ["WHY I BUILT IT", "I wanted to understand how an analyst assesses a suspicious email, separates useful signals from noise and decides whether the message should be treated as malicious."],
      ["OBJECTIVE", "Analyse the email, identify indicators of compromise (IOCs), examine the sender and linked infrastructure, and produce a clear investigation record."],
      ["TOOLS & TECHNOLOGIES", "Email header analysis · VirusTotal · CyberChef · URL and domain analysis · Threat intelligence sources"],
      ["WHAT I DID", ["Analysed the email headers and sender details.", "Reviewed the sending infrastructure.", "Extracted URLs and other potential indicators.", "Inspected suspicious links and domains.", "Checked indicators against threat intelligence sources.", "Recorded supporting evidence and reached a final verdict."]],
      ["SKILLS DEVELOPED", "Suspicious email analysis · IOC extraction · Threat intelligence research · Evidence handling · Clear technical reporting"],
      ["OUTCOME", "Created a structured phishing investigation report containing the evidence, analysis and final verdict. The report is intended to make the reasoning behind the conclusion reviewable."],
      ["REAL-WORLD RELEVANCE", "Email remains a common route for phishing and credential theft. The workflow reflects practical SOC tasks such as alert triage, indicator enrichment, evidence documentation and communicating findings."],
      ["EVIDENCE", ["Investigation report", "Screenshots of the analysis", "Sample email headers", "IOC list"]]
    ],
    links: ["GitHub repository", "Investigation report", "Analysis screenshots", "Sample email headers", "IOC list", "Technical write-up"]
  },
  soc: {
    number: "LAB BUILD 02 / SECURITY MONITORING",
    title: "Building a Mini SOC Lab for Threat Detection",
    intro: "A small home lab designed to explore how endpoint events can be generated, collected, searched and investigated using a SIEM workflow.",
    sections: [
      ["THE PROJECT", "I built a Windows-based lab environment to practise collecting endpoint telemetry and investigating suspicious activity through a central log platform."],
      ["WHY I BUILT IT", "I wanted to move beyond reading about SIEM platforms and understand how security events are produced, ingested and used during an investigation."],
      ["OBJECTIVE", "Create a small environment where I could generate security events, collect logs, investigate suspicious activity and build a basic detection query."],
      ["TOOLS & TECHNOLOGIES", "Windows virtual machine · Sysmon · Splunk · Windows Event Logs · PowerShell"],
      ["WHAT I DID", ["Set up a Windows virtual machine.", "Installed and configured Sysmon.", "Generated different security events.", "Collected and searched logs in Splunk.", "Investigated suspicious PowerShell activity.", "Created a basic detection query.", "Documented the investigation process."]],
      ["SKILLS DEVELOPED", "Windows security logging · SIEM fundamentals · Log analysis · Detection engineering · Basic threat investigation"],
      ["OUTCOME", "Built a working home SOC environment and created a basic detection for suspicious PowerShell activity."],
      ["REAL-WORLD RELEVANCE", "SOC analysts use endpoint telemetry and SIEM searches to investigate alerts, identify suspicious behaviour and develop detections. This lab demonstrates foundational experience with that workflow."],
      ["EVIDENCE", ["Lab architecture diagram", "Screenshots of the lab", "Splunk detection query", "Sample logs", "Investigation notes", "GitHub repository"]]
    ],
    links: ["GitHub repository", "Architecture diagram", "Lab screenshots", "Splunk detection query", "Sample logs", "Investigation notes"]
  },
  ioc: {
    number: "AUTOMATION 03 / THREAT INTELLIGENCE",
    title: "Python IOC Enrichment Tool",
    intro: "A proof-of-concept security script that accepts an indicator and retrieves threat intelligence data to support an analyst's initial investigation.",
    sections: [
      ["THE PROJECT", "I created a Python tool to take an indicator such as an IP address or domain, query a threat intelligence API and display useful information in a readable format."],
      ["WHY I BUILT IT", "Analysts may need to look up IP addresses, domains or hashes across external sources. I wanted to automate part of this repetitive enrichment process."],
      ["OBJECTIVE", "Build a simple tool that accepts an IOC, retrieves relevant information from a threat intelligence API and presents the response in an analyst-friendly way."],
      ["TOOLS & TECHNOLOGIES", "Python · REST APIs · JSON · VirusTotal API · GitHub"],
      ["WHAT I DID", ["Created a Python script that accepts an IOC as input.", "Connected the script to a threat intelligence API.", "Parsed the API response.", "Extracted useful information from the returned data.", "Displayed results in a simple analyst-friendly format.", "Added basic error handling."]],
      ["SKILLS DEVELOPED", "Python scripting for cybersecurity · API integration · JSON parsing · Automation of repetitive tasks · Technical documentation"],
      ["OUTCOME", "Created a working proof-of-concept IOC enrichment tool that can speed up the initial investigation of suspicious indicators."],
      ["REAL-WORLD RELEVANCE", "IOC enrichment helps analysts add context to alerts and decide what to investigate next. Automation can make repeatable enrichment steps more consistent and efficient."],
      ["EVIDENCE", ["GitHub repository", "Source code", "Terminal screenshots", "Example API response", "Short demo"]]
    ],
    links: ["GitHub repository", "Source code", "Terminal screenshots", "Example API response", "Short demo", "Technical documentation"]
  }
};

const modal = document.getElementById("projectModal");
const modalTitle = document.getElementById("modalTitle");
const modalKicker = document.getElementById("modalKicker");
const modalIntro = document.getElementById("modalIntro");
const modalContent = document.getElementById("modalContent");
const toast = document.getElementById("toast");
let lastFocused = null;
let toastTimer;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
}

function openProject(key) {
  const project = projectData[key];
  if (!project) return;
  lastFocused = document.activeElement;
  modalKicker.textContent = project.number;
  modalTitle.textContent = project.title;
  modalIntro.textContent = project.intro;
  modalContent.replaceChildren();

  project.sections.forEach(([heading, content]) => {
    const block = document.createElement("section");
    block.className = "detail-block" + (heading === "WHAT I DID" || heading === "EVIDENCE" ? " wide" : "");
    const h3 = document.createElement("h3");
    h3.textContent = heading;
    block.appendChild(h3);
    if (Array.isArray(content)) {
      const list = document.createElement("ul");
      content.forEach(item => {
        const li = document.createElement("li");
        li.textContent = item;
        list.appendChild(li);
      });
      block.appendChild(list);
    } else {
      const p = document.createElement("p");
      p.textContent = content;
      block.appendChild(p);
    }
    modalContent.appendChild(block);
  });

  const evidence = document.createElement("section");
  evidence.className = "detail-block wide";
  const evidenceTitle = document.createElement("h3");
  evidenceTitle.textContent = "PROJECT LINKS & EVIDENCE";
  evidence.appendChild(evidenceTitle);
  const buttons = document.createElement("div");
  buttons.className = "evidence-buttons";
  project.links.forEach(label => {
    const button = document.createElement("button");
    button.className = "evidence-button";
    button.type = "button";
    button.textContent = label + "  ↗";
    button.addEventListener("click", () => showToast("Add your real " + label.toLowerCase() + " URL in the project data before publishing."));
    buttons.appendChild(button);
  });
  evidence.appendChild(buttons);
  const note = document.createElement("p");
  note.textContent = "Evidence link placeholders — no repository, document or demo URL was supplied.";
  note.style.marginTop = "13px";
  evidence.appendChild(note);
  modalContent.appendChild(evidence);

  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  document.getElementById("modalClose").focus();
}
function closeProject() {
  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  if (lastFocused) lastFocused.focus();
}

document.querySelectorAll(".project-card").forEach(card => {
  card.addEventListener("click", () => openProject(card.dataset.project));
  card.addEventListener("keydown", event => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openProject(card.dataset.project);
    }
  });
});
document.getElementById("modalClose").addEventListener("click", closeProject);
modal.querySelectorAll("[data-close-modal]").forEach(el => el.addEventListener("click", closeProject));
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && modal.classList.contains("is-open")) closeProject();
});

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");
menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});
mainNav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  mainNav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}));

document.querySelectorAll(".placeholder-link").forEach(link => {
  link.addEventListener("click", event => {
    event.preventDefault();
    showToast("Add the real " + link.dataset.placeholder.toLowerCase() + " URL in index.html.");
  });
});
document.getElementById("year").textContent = new Date().getFullYear();

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach(el => observer.observe(el));
} else {
  document.querySelectorAll(".reveal").forEach(el => el.classList.add("visible"));
}

document.querySelectorAll(".profile-placeholder").forEach(link => { link.addEventListener("click", event => { event.preventDefault(); showToast("Add your real " + link.dataset.placeholder.toLowerCase() + " in index.html."); }); });
