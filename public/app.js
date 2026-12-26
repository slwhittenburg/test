(() => {
  const header = document.querySelector(".site-header");
  const navToggle = document.getElementById("navToggle");
  const mobileDrawer = document.getElementById("mobileDrawer");
  const copyEmailBtn = document.getElementById("copyEmailBtn");
  const copyFeedback = document.getElementById("copyFeedback");

  // Header scroll state
  const updateHeader = () => {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 32);
  };
  window.addEventListener("scroll", updateHeader, { passive: true });
  updateHeader();

  // Mobile menu toggle
  if (navToggle && mobileDrawer) {
    navToggle.addEventListener("click", () => {
      const open = mobileDrawer.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(open));
    });

    mobileDrawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mobileDrawer.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Copy contact email
  if (copyEmailBtn && copyFeedback) {
    copyEmailBtn.addEventListener("click", async () => {
      const email = "scott@FARTHER.org";
      try {
        await navigator.clipboard.writeText(email);
        copyFeedback.textContent = "Copied scott@FARTHER.org to clipboard.";
      } catch {
        copyFeedback.textContent = "Email: scott@FARTHER.org";
      }
      window.setTimeout(() => {
        copyFeedback.textContent = "";
      }, 3200);
    });
  }

  // Update reader modal
  const updates = {
    "um-affiliation": {
      tag: "Affiliation",
      date: "August 10, 2026",
      title: "UM and FARTHER Institute Affiliation",
      url: "https://farther.org/f/um-and-farther-institute-affiliation",
      paragraphs: [
        "The FARTHER Institute and the University of Montana have signed a Memorandum of Understanding (MOU) formally designating the institute as an affiliated entity.",
        "This affiliation deepens regional collaboration between university research capabilities and community-based forest and rangeland resilience initiatives across Missoula, Montana, and the wider region."
      ]
    },
    partnerships: {
      tag: "Network",
      date: "November 1, 2025",
      title: "Partnerships Across the Restoration Economy",
      url: "https://farther.org/f/partnerships",
      paragraphs: [
        "FARTHER is building a connected, inclusive partner network spanning research universities, tribal partners, federal and state land management agencies, business and industry, and workforce and economic development groups.",
        "Together, partners co-create products, tools, and services for the restoration economy in forest and rangeland industries—bridging the gap so use-inspired research reaches communities and the market."
      ]
    },
    "nsf-r2i2": {
      tag: "NSF Award",
      date: "August 27, 2025",
      title: "FARTHER Part of NSF R2I2 Development Award",
      url: "https://farther.org/f/farther-part-of-nsf-r212-development-award",
      paragraphs: [
        "FARTHER is a core partner in the Northern Great Plains Regional Incubator for Drought Resiliency (RIDR), supported by a 2-year, $500k Phase 1 NSF R2I2 planning grant positioning the coalition for a $15M Phase 2 proposal in 2027.",
        "Covering Montana, Wyoming, North Dakota, South Dakota, and Nebraska, RIDR integrates remote sensing, predictive modeling, in-situ sensor networks (including UMRB Mesonets), data science, and machine learning directly into the operational workflows of agricultural and resource management entities.",
        "The initiative is led by PI Dr. Kelsey Jencso (Montana State Climatologist and W.A. Franke Endowed Chair of Hydrology, University of Montana) with FARTHER's Dr. Scott Whittenburg serving as co-PI."
      ]
    }
  };

  const backdrop = document.getElementById("updateModal");
  const closeBtn = document.getElementById("modalClose");
  const modalTag = document.getElementById("modalTag");
  const modalDate = document.getElementById("modalDate");
  const modalTitle = document.getElementById("modalTitle");
  const modalBody = document.getElementById("modalBody");
  const modalExtLink = document.getElementById("modalExtLink");

  const closeModal = () => {
    if (!backdrop) return;
    backdrop.classList.remove("is-open");
    backdrop.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  };

  document.querySelectorAll("[data-update-id]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-update-id");
      const item = id ? updates[id] : null;
      if (!item || !backdrop) return;

      modalTag.textContent = item.tag;
      modalDate.textContent = item.date;
      modalTitle.textContent = item.title;
      modalBody.innerHTML = item.paragraphs.map((p) => `<p>${p}</p>`).join("");
      modalExtLink.href = item.url;

      backdrop.classList.add("is-open");
      backdrop.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
      closeBtn?.focus();
    });
  });

  closeBtn?.addEventListener("click", closeModal);
  backdrop?.addEventListener("click", (e) => {
    if (e.target === backdrop) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
  });
})();
