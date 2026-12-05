
    (function() {
      // ----- JOB DATA (Port Harcourt localized, naira) -----
      const jobsData = [
        {
          id: 1,
          title: "Fence repair & paint",
          company: "Greenfield Residence",
          pay: "₦45,000",
          duration: "1 day",
          location: "GRA Phase 2",
          skills: ["carpentry", "painting"],
          description: "Replace 3 wooden fence panels and repaint a 20ft section. Tools provided.",
          urgent: true,
          contact: "Mrs. Ada"
        },
        {
          id: 2,
          title: "Bathroom faucet replacement",
          company: "Harbor Apartments",
          pay: "₦28,000",
          duration: "3-4 hours",
          location: "Diobu",
          skills: ["plumbing"],
          description: "Replace two leaky bathroom faucets in flats 4B and 7C. Parts available.",
          urgent: false,
          contact: "Mr. Emeka"
        },
        {
          id: 3,
          title: "Living room electrical outlets",
          company: "Cedar Family Home",
          pay: "₦55,000",
          duration: "1 day",
          location: "Rumuola",
          skills: ["electrical"],
          description: "Install 4 new grounded outlets and replace a light switch. Must have own tools.",
          urgent: true,
          contact: "Ngozi K."
        },
        {
          id: 4,
          title: "Move furniture & boxes",
          company: "Sage Storage",
          pay: "₦35,000",
          duration: "6 hours",
          location: "Trans Amadi",
          skills: ["moving"],
          description: "Help load a 16ft truck with furniture and ~30 boxes. Need two strong people.",
          urgent: false,
          contact: "Derek W."
        },
        {
          id: 5,
          title: "Garden cleanup & mulching",
          company: "Willow Court",
          pay: "₦30,000",
          duration: "1 day",
          location: "Woji",
          skills: ["gardening"],
          description: "Weed, trim bushes, and spread 2 yards of mulch in a small backyard garden.",
          urgent: false,
          contact: "Sophie L."
        },
        {
          id: 6,
          title: "Interior painting (2 rooms)",
          company: "Lakeside Cottage",
          pay: "₦60,000",
          duration: "1-2 days",
          location: "Elelenwo",
          skills: ["painting"],
          description: "Paint two bedrooms (walls only). Paint and supplies provided. Quick turnaround.",
          urgent: true,
          contact: "James R."
        },
        {
          id: 7,
          title: "Kitchen sink & disposal",
          company: "Bistro 42",
          pay: "₦42,000",
          duration: "4 hours",
          location: "Rumuokoro",
          skills: ["plumbing"],
          description: "Unclog kitchen sink and replace garbage disposal. Commercial kitchen.",
          urgent: true,
          contact: "Chef Marco"
        },
        {
          id: 8,
          title: "Deep cleaning (3-bedroom flat)",
          company: "Choba Student Lodge",
          pay: "₦25,000",
          duration: "1 day",
          location: "Choba",
          skills: ["cleaning"],
          description: "Deep clean a 3-bedroom flat before new tenants move in. Supplies provided.",
          urgent: false,
          contact: "Blessing O."
        }
      ];

      // ----- STATE -----
      let activeSkill = "all";

      // DOM elements
      const jobGrid = document.getElementById('jobGrid');
      const jobCountSpan = document.getElementById('jobCount');
      const activeFilterLabel = document.getElementById('activeFilterLabel');
      const skillFilterContainer = document.getElementById('skillFilterContainer');

      // ----- REGISTRATION TABS -----
      const regTabs = document.querySelectorAll('.reg-tab');
      const seekerForm = document.getElementById('seekerForm');
      const posterForm = document.getElementById('posterForm');

      regTabs.forEach(tab => {
        tab.addEventListener('click', function() {
          regTabs.forEach(t => t.classList.remove('active'));
          this.classList.add('active');
          const target = this.getAttribute('data-tab');
          if (target === 'seeker') {
            seekerForm.classList.add('active');
            posterForm.classList.remove('active');
          } else {
            posterForm.classList.add('active');
            seekerForm.classList.remove('active');
          }
        });
      });

      // Handle form submissions (prevent actual submission, show success)
      seekerForm.addEventListener('submit', function(e) {
        e.preventDefault();
        alert('✅ Registration successful! You are now visible to employers in Port Harcourt.\n\nYou will be contacted via WhatsApp for day jobs matching your skill.');
        this.reset();
      });

      posterForm.addEventListener('submit', function(e) {
        e.preventDefault();
        alert('✅ Day job posted! Your job will appear on the board shortly.\n\nSkilled workers in Port Harcourt will contact you directly.');
        this.reset();
      });

      // ----- HELPER: get skill display name -----
      function getSkillDisplayName(skill) {
        const names = {
          all: "all skills",
          carpentry: "carpentry",
          plumbing: "plumbing",
          electrical: "electrical",
          painting: "painting",
          moving: "moving",
          gardening: "gardening",
          cleaning: "cleaning"
        };
        return names[skill] || skill;
      }

      // ----- FILTER JOBS based on activeSkill -----
      function getFilteredJobs() {
        if (activeSkill === 'all') return jobsData;
        return jobsData.filter(job => job.skills.includes(activeSkill));
      }

      // ----- RENDER JOB CARDS -----
      function renderJobs() {
        const filtered = getFilteredJobs();

        jobCountSpan.textContent = filtered.length;
        activeFilterLabel.textContent = activeSkill === 'all'
          ? 'Showing all skills'
          : `Showing ${getSkillDisplayName(activeSkill)} jobs`;

        if (filtered.length === 0) {
          jobGrid.innerHTML = `
            <div class="empty-message">
              😕 No day jobs match this skill right now in Port Harcourt. Try another skill or check back soon!
            </div>
          `;
          return;
        }

        const cardsHTML = filtered.map(job => {
          const skillTags = job.skills.map(s =>
            `<span class="skill-tag">${getSkillDisplayName(s)}</span>`
          ).join('');

          const urgentBadge = job.urgent
            ? '<span class="urgent-badge">⚡ urgent</span>'
            : '';

          return `
            <div class="job-card" data-job-id="${job.id}">
              <div class="job-header">
                <div class="job-title">${job.title}</div>
                <div class="pay-badge">${job.pay}</div>
              </div>
              <div class="job-meta">
                <span>📍 ${job.location}</span>
                <span>⏱️ ${job.duration}</span>
                <span>🏢 ${job.company}</span>
              </div>
              <div class="job-desc">${job.description}</div>
              <div class="skill-tags">
                ${skillTags}
              </div>
              <div class="job-footer">
                <button class="apply-btn" data-job-id="${job.id}" data-job-title="${job.title}" data-contact="${job.contact}">
                  ⚡ I'm available today
                </button>
                ${urgentBadge}
              </div>
            </div>
          `;
        }).join('');

        jobGrid.innerHTML = cardsHTML;

        document.querySelectorAll('.apply-btn').forEach(btn => {
          btn.addEventListener('click', function(e) {
            e.stopPropagation();
            const jobTitle = this.getAttribute('data-job-title') || 'this job';
            const contact = this.getAttribute('data-contact') || 'the poster';
            alert(`✅ You've shown interest in "${jobTitle}".\n\nA confirmation has been sent to ${contact}.\nThey will contact you shortly to confirm the day job in Port Harcourt.`);
          });
        });
      }

      // ----- UPDATE ACTIVE BUTTON STYLE -----
      function updateActiveSkillButton() {
        const buttons = skillFilterContainer.querySelectorAll('.skill-btn');
        buttons.forEach(btn => {
          const skill = btn.getAttribute('data-skill');
          if (skill === activeSkill) {
            btn.classList.add('active');
          } else {
            btn.classList.remove('active');
          }
        });
      }

      // ----- HANDLE SKILL FILTER CLICK -----
      skillFilterContainer.addEventListener('click', function(e) {
        const target = e.target.closest('.skill-btn');
        if (!target) return;
        const skill = target.getAttribute('data-skill');
        if (!skill) return;

        activeSkill = skill;
        updateActiveSkillButton();
        renderJobs();
      });


      renderJobs();
      updateActiveSkillButton();
    })();

  