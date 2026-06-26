import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.5/firebase-app.js";
import { getAnalytics, isSupported } from "https://www.gstatic.com/firebasejs/10.12.5/firebase-analytics.js";
import {
  addDoc,
  collection,
  doc,
  getDoc,
  getFirestore,
  serverTimestamp,
  setDoc
} from "https://www.gstatic.com/firebasejs/10.12.5/firebase-firestore.js";
import {
  getAuth,
  signInWithEmailAndPassword
} from "https://www.gstatic.com/firebasejs/10.12.5/firebase-auth.js";
import { firebaseConfig } from "./firebase-config.js";

const storageKey = "irProductionWebsiteContent";
let db = null;
let auth = null;
let firebaseReady = false;

const defaultContent = {
  heroCopy:
    "From songwriting and arrangement to recording, vocal production, mixing and mastering, we help artists release music they are proud to put their name on.",
  intro:
    "We help independent artists, singers, bands, and creators turn ideas into release-ready records with modern production, clean mixes, and professional mastering.",
  stats: [
    { value: "50+", label: "Songs Produced" },
    { value: "100+", label: "Mixes Delivered" },
    { value: "5-star", label: "Client Satisfaction" },
    { value: "4+", label: "Years Experience" }
  ],
  about:
    "IR Production is an independent music studio focused on commercial-quality production for singers, bands, independent artists, and content creators. Every project is handled with attention to musicality, emotion, and technical excellence from the first idea to the final master.",
  studioDetails: [
    { label: "Environment", value: "Recording, vocal production, editing, and mix review in one focused room." },
    { label: "Approach", value: "Calm direction, clean decisions, and practical feedback during every stage." },
    { label: "Sound", value: "Modern, warm, and release-ready without over-processing the artist." },
    { label: "Clients", value: "Independent musicians, bands, podcasters, and creator-led projects." }
  ],
  process: [
    { title: "Plan", text: "Define the sound, references, session needs, and project outcome." },
    { title: "Record", text: "Capture clean takes with direction that keeps the performance natural." },
    { title: "Finish", text: "Edit, mix, master, and prepare the track or episode for release." }
  ],
  reasons: [
    { title: "Artist-first approach", text: "Every decision supports the artist's identity, not just the latest trend." },
    { title: "Fast turnaround", text: "Clear timelines and organized delivery keep your release moving." },
    { title: "Commercial quality", text: "Modern production, high-end plugins, and industry workflow for polished records." },
    { title: "Online collaboration", text: "Work remotely with smooth communication, feedback, and file delivery." }
  ],
  clients: [
    "Independent Artists",
    "Singers",
    "Bands",
    "Songwriters",
    "Rappers",
    "Music Labels",
    "Content Creators",
    "Podcasters",
    "Brands"
  ],
  timeline: [
    { step: "Step 1", title: "Tell us about your project" },
    { step: "Step 2", title: "Receive quotation" },
    { step: "Step 3", title: "Production begins" },
    { step: "Step 4", title: "Review and feedback" },
    { step: "Step 5", title: "Final master delivered" }
  ],
  services: [
    {
      title: "Recording Sessions",
      text: "Professional vocal and instrument recording with engineering support for clean, confident performances.",
      meta: "For artists, bands, and voice projects"
    },
    {
      title: "Music Production",
      text: "Custom production, arrangements, sound design, and composition built around your artistic identity.",
      meta: "For singles, EPs, and demos"
    },
    {
      title: "Mixing",
      text: "Depth, punch, balance and clarity that translate across every speaker.",
      meta: "For recorded tracks ready to polish"
    },
    {
      title: "Mastering",
      text: "Streaming-ready masters with loudness optimization, tonal balance and commercial polish.",
      meta: "For release-ready final files"
    },
    {
      title: "Vocal Production",
      text: "Pitch correction, timing, layering, vocal editing and tuning that stays natural.",
      meta: "For singers and rappers"
    },
    {
      title: "Podcast Audio",
      text: "Broadcast-quality dialogue cleanup, editing and mastering for creators and brands.",
      meta: "For creators and brands"
    }
  ],
  portfolio: [
    {
      title: "Pop Single Production",
      type: "Pop",
      text: "Commercial arrangement, vocal production, mix, and streaming-ready master."
    },
    {
      title: "Bollywood Vocal Mix",
      type: "Bollywood",
      text: "Clean vocal editing, emotional balance, and polished final mix for release."
    },
    {
      title: "Rock Band Session",
      type: "Rock",
      text: "Instrument recording, performance editing, and punchy mix treatment."
    },
    {
      title: "Devotional Track",
      type: "Devotional",
      text: "Warm arrangement and respectful production focused on emotion and clarity."
    },
    {
      title: "Acoustic Release",
      type: "Acoustic",
      text: "Natural vocal and guitar production with intimate mix direction."
    },
    {
      title: "Brand Podcast",
      type: "Podcast",
      text: "Dialogue cleanup, editing, loudness control, and final publishing audio."
    }
  ],
  pricing: [
    {
      title: "Starter Session",
      price: "Request Quote",
      text: "Best for first-time recording, vocal takes, voice sessions, or guided studio time."
    },
    {
      title: "Single Package",
      price: "Starting From Request",
      text: "Recording, vocal production, mix support, and final delivery for one complete song."
    },
    {
      title: "Mix & Master",
      price: "Request Quote",
      text: "Focused finishing for tracks that are already recorded and ready for release polish."
    }
  ],
  testimonials: [
    {
      quote: "The mix sounded bigger than I imagined.",
      name: "Singer"
    },
    {
      quote: "Very professional communication and excellent production.",
      name: "Independent Artist"
    },
    {
      quote: "The final master felt clean, loud, and ready for release.",
      name: "Band Client"
    },
    {
      quote: "Remote feedback was smooth and the turnaround was fast.",
      name: "Creator Client"
    }
  ],
  faqs: [
    { question: "How long does mixing take?", answer: "Most mixes are completed within a few working days depending on song complexity and revisions." },
    { question: "Can I work remotely?", answer: "Yes. You can send files online and review drafts remotely from anywhere." },
    { question: "How many revisions are included?", answer: "Revision details depend on the package, but every project includes a clear feedback stage." },
    { question: "What file formats do you accept?", answer: "WAV stems are preferred. Reference tracks, demos, tempo, and key details are also helpful." },
    { question: "Do you provide stems?", answer: "Yes, stems can be exported when requested before final delivery." },
    { question: "Can you produce songs from scratch?", answer: "Yes. IR Production can help with arrangement, composition, production, recording, mixing, and mastering." }
  ],
  offers: [
    {
      title: "First Session Offer",
      description: "Book a first studio session and receive a free 20-minute project consultation before recording.",
      valid: "Available this month",
      cta: "Claim the offer",
      active: true
    }
  ],
  contact: {
    email: "hello@irproduction.studio",
    phone: "+91 90000 00000",
    whatsapp: "+91 90000 00000",
    location: "Available by appointment",
    instagram: "@irproduction",
    hours: "Mon-Sat, 10 AM - 8 PM",
    response: "Usually replies within 2-6 hours"
  }
};

let content = loadLocalContent();
let activeTab = "offers";

const fields = {
  offers: [
    ["title", "Title"],
    ["description", "Description", "textarea"],
    ["valid", "Validity"],
    ["cta", "Button text"],
    ["active", "Active", "checkbox"]
  ],
  pricing: [
    ["title", "Package"],
    ["price", "Price"],
    ["text", "Description", "textarea"]
  ],
  services: [
    ["title", "Service"],
    ["text", "Description", "textarea"],
    ["meta", "Best for"]
  ],
  portfolio: [
    ["title", "Project"],
    ["type", "Type"],
    ["text", "Description", "textarea"]
  ],
  about: [
    ["about", "About text", "textarea"],
    ["heroCopy", "Hero subheading", "textarea"],
    ["intro", "Below-hero summary", "textarea"]
  ],
  contact: [
    ["email", "Email"],
    ["phone", "Phone"],
    ["whatsapp", "WhatsApp"],
    ["location", "Location"],
    ["instagram", "Instagram"],
    ["hours", "Working hours"],
    ["response", "Response time"]
  ]
};

function isFirebaseConfigured() {
  return firebaseConfig && firebaseConfig.apiKey && !firebaseConfig.apiKey.includes("PASTE_");
}

function initFirebase() {
  if (!isFirebaseConfigured()) return;
  const app = initializeApp(firebaseConfig);
  db = getFirestore(app);
  auth = getAuth(app);
  isSupported().then((supported) => {
    if (supported) getAnalytics(app);
  });
  firebaseReady = true;
}

function loadLocalContent() {
  const saved = localStorage.getItem(storageKey);
  if (!saved) return structuredClone(defaultContent);
  try {
    return { ...structuredClone(defaultContent), ...JSON.parse(saved) };
  } catch {
    return structuredClone(defaultContent);
  }
}

async function loadRemoteContent() {
  if (!firebaseReady) return;
  try {
    const snapshot = await getDoc(doc(db, "siteContent", "main"));
    if (snapshot.exists()) {
      content = { ...structuredClone(defaultContent), ...snapshot.data() };
      localStorage.setItem(storageKey, JSON.stringify(content));
    }
  } catch (error) {
    console.warn("Firestore content load failed. Using local content.", error);
  }
}

async function saveContent() {
  localStorage.setItem(storageKey, JSON.stringify(content));
  if (!firebaseReady) return;
  await setDoc(doc(db, "siteContent", "main"), {
    ...content,
    updatedAt: serverTimestamp()
  });
}

async function saveInquiry(form) {
  const payload = Object.fromEntries(new FormData(form).entries());
  payload.createdAt = firebaseReady ? serverTimestamp() : new Date().toISOString();
  payload.source = "IR Production website";

  if (firebaseReady) {
    await addDoc(collection(db, "inquiries"), payload);
    return;
  }

  const saved = JSON.parse(localStorage.getItem("irProductionInquiries") || "[]");
  saved.push(payload);
  localStorage.setItem("irProductionInquiries", JSON.stringify(saved));
}

function text(value) {
  return value == null ? "" : String(value);
}

function render() {
  document.getElementById("heroCopy").textContent = content.heroCopy;
  document.getElementById("introCopy").textContent = content.intro;
  document.getElementById("aboutText").textContent = content.about;

  renderCards("heroStats", content.stats || [], (item) => `
    <div>
      <strong>${text(item.value)}</strong>
      <span>${text(item.label)}</span>
    </div>
  `);

  renderCards("servicesList", content.services, (item) => `
    <article class="service-card">
      <h3>${text(item.title)}</h3>
      <p>${text(item.text)}</p>
      <span class="service-meta">${text(item.meta)}</span>
    </article>
  `);

  renderCards("reasonList", content.reasons || [], (item) => `
    <article class="reason-card">
      <h3>${text(item.title)}</h3>
      <p>${text(item.text)}</p>
    </article>
  `);

  renderCards("studioDetails", content.studioDetails, (item) => `
    <div>
      <dt>${text(item.label)}</dt>
      <dd>${text(item.value)}</dd>
    </div>
  `);

  renderCards("processList", content.process, (item, index) => `
    <article class="process-item">
      <span>${index + 1}</span>
      <h3>${text(item.title)}</h3>
      <p>${text(item.text)}</p>
    </article>
  `);

  renderCards("clientList", content.clients || [], (item) => `
    <span>${text(item)}</span>
  `);

  renderCards("timelineList", content.timeline || [], (item) => `
    <article class="timeline-item">
      <span>${text(item.step)}</span>
      <h3>${text(item.title)}</h3>
    </article>
  `);

  renderCards("portfolioList", content.portfolio, (item) => `
    <article class="work-card">
      <span class="work-type">${text(item.type)}</span>
      <div>
        <h3>${text(item.title)}</h3>
        <p>${text(item.text)}</p>
      </div>
    </article>
  `);

  renderCards("pricingList", content.pricing, (item) => `
    <article class="price-card">
      <h3>${text(item.title)}</h3>
      <p>${text(item.text)}</p>
      <span class="price">${text(item.price)}</span>
    </article>
  `);

  renderCards("testimonialList", content.testimonials, (item) => `
    <article class="testimonial-card">
      <span class="stars">5 star review</span>
      <p>"${text(item.quote)}"</p>
      <strong>${text(item.name)}</strong>
    </article>
  `);

  renderCards("faqList", content.faqs || [], (item) => `
    <details>
      <summary>${text(item.question)}</summary>
      <p>${text(item.answer)}</p>
    </details>
  `);

  const activeOffer = content.offers.find((offer) => offer.active);
  document.getElementById("offerPanel").innerHTML = activeOffer
    ? `
      <article class="offer-card">
        <p class="eyebrow">Current Offer</p>
        <h3>${text(activeOffer.title)}</h3>
        <p>${text(activeOffer.description)}</p>
        <div class="valid">${text(activeOffer.valid)}</div>
        <a class="primary-button" href="#contact">${text(activeOffer.cta)}</a>
      </article>
    `
    : "";

  document.getElementById("contactDetails").innerHTML = `
    <span>Email: ${text(content.contact.email)}</span>
    <span>Phone: ${text(content.contact.phone)}</span>
    <span>WhatsApp: ${text(content.contact.whatsapp)}</span>
    <span>Instagram: ${text(content.contact.instagram)}</span>
    <span>Location: ${text(content.contact.location)}</span>
    <span>Working Hours: ${text(content.contact.hours)}</span>
    <span>Response Time: ${text(content.contact.response)}</span>
  `;
}

function renderCards(id, items, template) {
  document.getElementById(id).innerHTML = items.map(template).join("");
}

function openAdmin() {
  document.body.classList.add("admin-open");
  document.getElementById("adminPanel").classList.add("open");
  document.getElementById("adminPanel").setAttribute("aria-hidden", "false");
}

function closeAdmin() {
  document.body.classList.remove("admin-open");
  document.getElementById("adminPanel").classList.remove("open");
  document.getElementById("adminPanel").setAttribute("aria-hidden", "true");
}

async function unlockAdmin() {
  const code = document.getElementById("adminCode").value.trim();
  const status = document.getElementById("adminLoginStatus");
  if (code !== "admin123") {
    document.getElementById("adminCode").focus();
    status.textContent = "Access code is incorrect.";
    return;
  }

  if (firebaseReady) {
    const email = document.getElementById("adminEmail").value.trim();
    const password = document.getElementById("adminPassword").value;
    if (!email || !password) {
      status.textContent = "Enter the Firebase admin email and password to edit live content.";
      return;
    }
    try {
      status.textContent = "Checking Firebase admin access...";
      await signInWithEmailAndPassword(auth, email, password);
    } catch (error) {
      console.error("Firebase admin login failed.", error);
      status.textContent = "Firebase login failed. Check the admin email and password.";
      return;
    }
  }

  document.getElementById("loginBox").hidden = true;
  document.getElementById("editor").hidden = false;
  renderEditor();
}

function renderEditor() {
  document.querySelectorAll(".tab").forEach((tab) => {
    tab.classList.toggle("active", tab.dataset.tab === activeTab);
  });

  const fieldWrap = document.getElementById("editorFields");
  document.getElementById("addItem").hidden = ["about", "contact"].includes(activeTab);

  if (activeTab === "about") {
    fieldWrap.innerHTML = `
      <div class="editor-list">
        ${fields.about.map(([key, label, type]) => inputField(key, label, content[key], type)).join("")}
      </div>
    `;
    bindSingleEditor();
    return;
  }

  if (activeTab === "contact") {
    fieldWrap.innerHTML = `
      <div class="editor-list">
        ${fields.contact.map(([key, label, type]) => inputField(key, label, content.contact[key], type)).join("")}
      </div>
    `;
    bindSingleEditor("contact");
    return;
  }

  const section = content[activeTab];
  fieldWrap.innerHTML = `
    <div class="editor-list">
      ${section
        .map(
          (item, index) => `
          <article class="editor-card" data-index="${index}">
            <div class="editor-grid">
              ${fields[activeTab].map(([key, label, type]) => inputField(key, label, item[key], type, index)).join("")}
            </div>
            <button class="remove-row" type="button" data-remove="${index}">Remove</button>
          </article>
        `
        )
        .join("")}
    </div>
  `;
  bindListEditor();
}

function inputField(key, label, value, type = "input", index = "") {
  const data = `data-key="${key}" ${index !== "" ? `data-index="${index}"` : ""}`;
  if (type === "textarea") {
    return `<label class="wide">${label}<textarea rows="4" ${data}>${text(value)}</textarea></label>`;
  }
  if (type === "checkbox") {
    return `<label>${label}<select ${data}><option value="true" ${value ? "selected" : ""}>Visible</option><option value="false" ${!value ? "selected" : ""}>Hidden</option></select></label>`;
  }
  return `<label>${label}<input type="text" value="${text(value).replaceAll('"', "&quot;")}" ${data} /></label>`;
}

function bindListEditor() {
  document.querySelectorAll("#editorFields input, #editorFields textarea, #editorFields select").forEach((field) => {
    field.addEventListener("input", () => {
      const index = Number(field.dataset.index);
      const key = field.dataset.key;
      content[activeTab][index][key] = key === "active" ? field.value === "true" : field.value;
    });
  });

  document.querySelectorAll("[data-remove]").forEach((button) => {
    button.addEventListener("click", () => {
      content[activeTab].splice(Number(button.dataset.remove), 1);
      renderEditor();
    });
  });
}

function bindSingleEditor(sectionName) {
  document.querySelectorAll("#editorFields input, #editorFields textarea").forEach((field) => {
    field.addEventListener("input", () => {
      if (sectionName === "contact") {
        content.contact[field.dataset.key] = field.value;
      } else {
        content[field.dataset.key] = field.value;
      }
    });
  });
}

function addItem() {
  const templates = {
    offers: { title: "New Offer", description: "Add offer details.", valid: "Limited time", cta: "Claim offer", active: true },
    pricing: { title: "New Package", price: "Quote-based", text: "Add package details." },
    services: { title: "New Service", text: "Add service description.", meta: "Best for..." },
    portfolio: { title: "New Project", type: "Project Type", text: "Add project details." }
  };
  content[activeTab].push(templates[activeTab]);
  renderEditor();
}

function initEvents() {
  const navToggle = document.getElementById("navToggle");
  const siteNav = document.getElementById("siteNav");

  navToggle.addEventListener("click", () => {
    const open = siteNav.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(open));
  });

  siteNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      siteNav.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });

  document.getElementById("bookingForm").addEventListener("submit", async (event) => {
    event.preventDefault();
    const status = document.getElementById("formStatus");
    status.textContent = "Sending inquiry...";
    try {
      await saveInquiry(event.currentTarget);
      status.textContent = "Inquiry received. IR Production will reply with next steps.";
      event.currentTarget.reset();
    } catch (error) {
      console.error("Inquiry save failed.", error);
      status.textContent = "Inquiry could not be saved. Please contact the studio directly.";
    }
  });

  document.getElementById("adminOpen").addEventListener("click", openAdmin);
  document.getElementById("adminClose").addEventListener("click", closeAdmin);
  document.getElementById("adminLogin").addEventListener("click", unlockAdmin);
  document.getElementById("adminCode").addEventListener("keydown", (event) => {
    if (event.key === "Enter") unlockAdmin();
  });

  document.querySelectorAll(".tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      activeTab = tab.dataset.tab;
      renderEditor();
    });
  });

  document.getElementById("addItem").addEventListener("click", addItem);
  document.getElementById("saveChanges").addEventListener("click", async () => {
    const saveButton = document.getElementById("saveChanges");
    saveButton.textContent = "Publishing...";
    try {
      await saveContent();
      render();
      renderEditor();
      saveButton.textContent = "Published";
      setTimeout(() => {
        saveButton.textContent = "Publish Changes";
      }, 1400);
    } catch (error) {
      console.error("Content save failed.", error);
      saveButton.textContent = "Save Failed";
      setTimeout(() => {
        saveButton.textContent = "Publish Changes";
      }, 1800);
    }
  });
  document.getElementById("resetContent").addEventListener("click", () => {
    content = structuredClone(defaultContent);
    saveContent();
    render();
    renderEditor();
  });
}

async function start() {
  initFirebase();
  await loadRemoteContent();
  render();
  initEvents();
}

start();
