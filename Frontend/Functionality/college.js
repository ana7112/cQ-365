document.addEventListener("DOMContentLoaded", () => {
  const details = {
    science: {
      description: "The science stream opens doors to careers in medicine, engineering, research, IT, and more.",
      courses: ["MBBS", "B.Tech", "B.Sc.", "Diploma in Engineering"],
      jobProfiles: ["Doctor", "Engineer", "Scientist", "Pilot"]
    },
    commerce: {
      description: "Ideal for those interested in business, finance, and economics.",
      courses: ["CA", "BBA", "MBA", "Economics (Hons)", "Diploma in Banking"],
      jobProfiles: ["Accountant", "Business Analyst", "Financial Advisor", "Entrepreneur"]
    },
    arts: {
      description: "Covers humanities, social sciences, and creative arts.",
      courses: ["BA", "Bachelor of Fine Arts", "Bachelor of Design", "Diploma in Social Work"],
      jobProfiles: ["Journalist", "Graphic Designer", "Teacher", "Social Worker"]
    },
    medicine: {
      description: "Healthcare is one of the most respected and rewarding fields.",
      courses: ["MBBS", "BDS", "BAMS", "BHMS", "BPT", "Nursing"],
      jobProfiles: ["Doctor", "Dentist", "Physiotherapist", "Nurse", "Pharmacist"]
    },
    engineering: {
      description: "Engineering builds the foundation of modern technology and infrastructure.",
      courses: ["B.Tech", "M.Tech", "Diploma in Engineering", "Integrated MSc"],
      jobProfiles: ["Software Engineer", "Civil Engineer", "Mechanical Engineer", "Electrical Engineer"]
    },
    law: {
      description: "Law provides a foundation for careers in justice, governance, and corporate consultancy.",
      courses: ["LLB", "BA LLB", "BBA LLB", "LLM"],
      jobProfiles: ["Lawyer", "Judge", "Corporate Legal Advisor", "Human Rights Activist"]
    },
    design: {
      description: "The design field blends creativity with technology.",
      courses: ["B.Des", "M.Des", "Bachelor of Fine Arts", "Diploma in Animation"],
      jobProfiles: ["UI/UX Designer", "Graphic Designer", "Interior Designer", "Fashion Designer"]
    },
    management: {
      description: "Management focuses on leadership, strategy, and decision-making in business.",
      courses: ["BBA", "MBA", "PGDM", "Diploma in HR/Finance"],
      jobProfiles: ["Business Manager", "HR Manager", "Marketing Manager", "Operations Manager"]
    }
  };

  const detailSection = document.getElementById("details");
  const searchInput = document.getElementById("searchBar");
  const careerCards = document.querySelectorAll(".card");
  

  // Show career details on button click
  document.querySelectorAll("[data-career]").forEach(btn => {
    btn.addEventListener("click", () => {
      const option = btn.getAttribute("data-career");
      const career = details[option];

      if (career) {
        detailSection.innerHTML = `
          <h3>${option.charAt(0).toUpperCase() + option.slice(1)} Stream</h3>
          <p><strong>Description:</strong> ${career.description}</p>
          <p><strong>Courses:</strong> ${career.courses.join(", ")}</p>
          <p><strong>Job Profiles:</strong> ${career.jobProfiles.join(", ")}</p>
        `;
        detailSection.scrollIntoView({ behavior: "smooth" });
      }
    });
  });

  // Search filter
  searchInput.addEventListener("input", () => {
    const query = searchInput.value.toLowerCase().trim();
    let found = false;

    careerCards.forEach(card => {
      const text = card.innerText.toLowerCase();
      if (text.includes(query)) {
        card.style.display = "block";
        found = true;
      } else {
        card.style.display = "none";
      }
    });

    if (!found && query !== "") {
      detailSection.innerHTML = `<p style="color:red; font-weight:bold;">No careers found for "${query}"</p>`;
    } else if (query === "") {
      detailSection.innerHTML = `<p>Select a career option to view details.</p>`;
    }
  });
});
