/* Sekhawati Education Hub — content-aware study browser.
   Only chapters with uploaded note files are shown as available. */
(function () {
  "use strict";

  const classList = document.getElementById("class-list");
  const classSelect = document.getElementById("classSelect");
  const subjectSelect = document.getElementById("subjectSelect");
  const chapterSearch = document.getElementById("chapterSearch");
  const chapterList = document.getElementById("chapterList");
  const materialPanel = document.getElementById("materialPanel");
  const materialTitle = document.getElementById("materialTitle");
  const notesContent = document.getElementById("notesContent");
  const downloadNotes = document.getElementById("downloadNotes");
  const videoLink = document.getElementById("videoLink");
  const closeMaterial = document.getElementById("closeMaterial");
  const quizArea = document.getElementById("quizArea");
  const submitQuiz = document.getElementById("submitQuiz");
  const quizResult = document.getElementById("quizResult");
  const quizIntro = document.getElementById("quizIntro");

  const available = {
    "Physics": [
      ["विद्युत आवेश तथा क्षेत्र", "physics/chapter-01-electric-charges-fields-hi.md"],
      ["स्थिरवैद्युत विभव तथा धारिता", "physics/chapter-02-electrostatic-potential-capacitance-hi.md"],
      ["विद्युत धारा", "physics/chapter-03-current-electricity-hi.md"]
    ],
    "Chemistry": [
      ["विलयन", "chemistry/chapter-01-solutions-hi.md"],
      ["विद्युत रसायन", "chemistry/chapter-02-electrochemistry-hi.md"],
      ["रासायनिक बलगतिकी", "chemistry/chapter-03-chemical-kinetics-hi.md"]
    ],
    "Biology": [
      ["पुष्पी पौधों में लैंगिक जनन", "biology/chapter-01-sexual-reproduction-hi.md"],
      ["मानव जनन", "biology/chapter-02-human-reproduction-hi.md"],
      ["जनन स्वास्थ्य", "biology/chapter-03-reproductive-health-hi.md"]
    ],
    "English": [
      ["The Last Lesson", "english/chapter-01-the-last-lesson-hi-en.md"],
      ["Lost Spring", "english/chapter-02-lost-spring-hi-en.md"],
      ["Deep Water", "english/chapter-03-deep-water-hi-en.md"]
    ],
    "Hindi": [
      ["आत्मपरिचय", "hindi/chapter-01-aroh-aatmparichay-hi.md"],
      ["एक गीत", "hindi/chapter-02-aroh-ek-geet-hi.md"],
      ["पतझर में टूटी पत्तियाँ", "hindi/chapter-03-aroh-patjhad-mein-tooti-pattiyan-hi.md"]
    ]
  };

  const classSubjects = {
    1: ["हिंदी", "English", "गणित", "पर्यावरण अध्ययन"],
    2: ["हिंदी", "English", "गणित", "पर्यावरण अध्ययन"],
    3: ["हिंदी", "English", "गणित", "पर्यावरण अध्ययन"],
    4: ["हिंदी", "English", "गणित", "पर्यावरण अध्ययन"],
    5: ["हिंदी", "English", "गणित", "पर्यावरण अध्ययन"],
    6: ["हिंदी", "English", "गणित", "विज्ञान", "सामाजिक विज्ञान"],
    7: ["हिंदी", "English", "गणित", "विज्ञान", "सामाजिक विज्ञान"],
    8: ["हिंदी", "English", "गणित", "विज्ञान", "सामाजिक विज्ञान"],
    9: ["हिंदी", "English", "गणित", "विज्ञान", "सामाजिक विज्ञान"],
    10: ["हिंदी", "English", "गणित", "विज्ञान", "सामाजिक विज्ञान"],
    11: ["भौतिक विज्ञान", "रसायन विज्ञान", "जीव विज्ञान", "English", "हिंदी"],
    12: ["Physics", "Chemistry", "Biology", "English", "Hindi"]
  };

  const quizData = {
    "पुष्पी पौधों में लैंगिक जनन": [
      { q: "फूल का नर जनन भाग कौन-सा है?", o: ["स्त्रीकेसर", "पुंकेसर", "अंडाशय", "वर्तिकाग्र"], a: 1 },
      { q: "परागकण किस भाग में बनते हैं?", o: ["वर्तिकाग्र", "अंडाशय", "परागकोश", "बीजांड"], a: 2 },
      { q: "बीजांड कहाँ पाए जाते हैं?", o: ["अंडाशय", "परागकोश", "पंखुड़ी", "तंतु"], a: 0 },
      { q: "परागण किसे कहते हैं?", o: ["युग्मकों का संलयन", "परागकण का वर्तिकाग्र तक पहुँचना", "बीज बनना", "फल बनना"], a: 1 },
      { q: "द्विनिषेचन किसमें पाया जाता है?", o: ["शैवाल", "कवक", "आवृतबीजी", "ब्रायोफाइट"], a: 2 }
    ]
  };

  let activeChapter = null;
  let activeQuiz = [];

  function clearMaterial() {
    materialPanel.hidden = true;
    activeChapter = null;
    activeQuiz = [];
    if (quizArea) quizArea.replaceChildren();
    if (quizResult) quizResult.textContent = "";
    if (submitQuiz) submitQuiz.hidden = true;
  }

  function makeClassCards() {
    if (!classList) return;
    classList.replaceChildren();
    for (let n = 1; n <= 12; n++) {
      const card = document.createElement("button");
      card.type = "button";
      card.className = "class-card";
      card.innerHTML = "<span aria-hidden='true'>📚</span><div>कक्षा " + n + "</div>";
      card.addEventListener("click", function () {
        if (n === 12) {
          window.location.href = "study-material/class12/index.html";
          return;
        }
        classSelect.value = String(n);
        updateSubjects();
        document.getElementById("learning").scrollIntoView({ behavior: "smooth" });
      });
      classList.appendChild(card);
    }
  }

  function fillClassOptions() {
    if (!classSelect) return;
    for (let n = 1; n <= 12; n++) {
      const option = document.createElement("option");
      option.value = String(n);
      option.textContent = "कक्षा " + n;
      classSelect.appendChild(option);
    }
  }

  function updateSubjects() {
    const grade = Number(classSelect.value);
    subjectSelect.replaceChildren(new Option("विषय चुनें", ""));
    subjectSelect.disabled = !grade;
    chapterSearch.disabled = true;
    chapterSearch.value = "";
    chapterList.replaceChildren();
    clearMaterial();

    if (!grade) {
      showMessage("अध्याय देखने के लिए पहले कक्षा चुनें।");
      return;
    }
    (classSubjects[grade] || []).forEach(function (subject) {
      subjectSelect.add(new Option(subject, subject));
    });
    if (grade !== 12) {
      showMessage("कक्षा " + grade + " के नोट्स अभी इस वेबसाइट पर अपलोड नहीं हैं। आधिकारिक पुस्तक/पाठ्यक्रम देखने के लिए कक्षा 1–12 पोर्टल खोलें।");
      addPortalLink();
    } else {
      showMessage("कक्षा 12 का विषय चुनें। यहाँ केवल अपलोड किए गए अध्याय दिखेंगे।");
    }
  }

  function showMessage(message) {
    const p = document.createElement("p");
    p.className = "empty-message";
    p.textContent = message;
    chapterList.appendChild(p);
  }

  function addPortalLink() {
    const a = document.createElement("a");
    a.href = "study-material/index.html";
    a.className = "btn";
    a.textContent = "RBSE कक्षा 1–12 पोर्टल खोलें";
    chapterList.appendChild(a);
  }

  function showChapters() {
    chapterList.replaceChildren();
    const grade = Number(classSelect.value);
    const subject = subjectSelect.value;
    if (grade !== 12) {
      showMessage("इस कक्षा के अध्यायवार नोट्स अभी उपलब्ध नहीं हैं।");
      addPortalLink();
      return;
    }
    const records = available[subject] || [];
    const term = chapterSearch.value.trim().toLocaleLowerCase("hi");
    const filtered = records.filter(x => x[0].toLocaleLowerCase("hi").includes(term));
    if (!filtered.length) {
      showMessage("इस खोज से मेल खाता उपलब्ध अध्याय नहीं मिला।");
      return;
    }
    filtered.forEach(function (record, i) {
      const card = document.createElement("div");
      card.className = "chapter-card";
      const name = document.createElement("span");
      name.textContent = (i + 1) + ". " + record[0];
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = "नोट्स पढ़ें";
      button.addEventListener("click", function () {
        window.location.href = "study-material/class12/viewer.html?file=" + encodeURIComponent(record[1]);
      });
      card.append(name, button);
      chapterList.appendChild(card);
    });
    const link = document.createElement("p");
    link.innerHTML = "<a href='study-material/class12/index.html'>कक्षा 12 की पूरी उपलब्ध नोट्स सूची देखें</a>";
    chapterList.appendChild(link);
  }

  function openQuiz(chapter) {
    activeQuiz = quizData[chapter] || [];
    quizArea.replaceChildren();
    quizResult.textContent = "";
    if (!activeQuiz.length) {
      quizIntro.textContent = "इस अध्याय का ऑनलाइन टेस्ट अभी उपलब्ध नहीं है।";
      submitQuiz.hidden = true;
      return;
    }
    quizIntro.textContent = "सभी प्रश्न हल करके Submit Quiz दबाएँ।";
    activeQuiz.forEach(function (q, i) {
      const box = document.createElement("fieldset");
      box.className = "question";
      const legend = document.createElement("legend");
      legend.textContent = (i + 1) + ". " + q.q;
      box.appendChild(legend);
      q.o.forEach(function (option, j) {
        const label = document.createElement("label");
        const input = document.createElement("input");
        input.type = "radio";
        input.name = "quiz-" + i;
        input.value = String(j);
        label.append(input, document.createTextNode(" " + option));
        box.appendChild(label);
      });
      quizArea.appendChild(box);
    });
    submitQuiz.hidden = false;
  }

  if (subjectSelect) {
    subjectSelect.addEventListener("change", function () {
      chapterSearch.value = "";
      chapterSearch.disabled = !this.value;
      clearMaterial();
      showChapters();
    });
  }
  if (classSelect) classSelect.addEventListener("change", updateSubjects);
  if (chapterSearch) chapterSearch.addEventListener("input", showChapters);

  if (submitQuiz) submitQuiz.addEventListener("click", function () {
    let score = 0;
    let missing = false;
    activeQuiz.forEach(function (q, i) {
      const selected = document.querySelector('input[name="quiz-' + i + '"]:checked');
      if (!selected) missing = true;
      else if (Number(selected.value) === q.a) score++;
    });
    quizResult.textContent = missing ? "पहले सभी प्रश्नों के उत्तर चुनें।" : "आपका स्कोर: " + score + " / " + activeQuiz.length;
  });

  if (downloadNotes) downloadNotes.addEventListener("click", function () {
    window.print();
  });
  if (videoLink) videoLink.addEventListener("click", function () {
    if (!activeChapter) return;
    const query = encodeURIComponent(activeChapter + " RBSE Class 12 " + (subjectSelect.value || "") + " Hindi");
    window.open("https://www.youtube.com/results?search_query=" + query, "_blank", "noopener,noreferrer");
  });
  if (closeMaterial) closeMaterial.addEventListener("click", clearMaterial);

  makeClassCards();
  fillClassOptions();
  showMessage("अध्याय देखने के लिए पहले कक्षा चुनें।");
})();