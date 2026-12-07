
// ==========================================
// SEKHAWATI EDUCATION HUB
// Complete website JavaScript
// ==========================================

// SUBJECTS FOR CLASSES 1 TO 12
const subjects = {
  1: ["Hindi", "English", "Maths", "EVS"],
  2: ["Hindi", "English", "Maths", "EVS"],
  3: ["Hindi", "English", "Maths", "EVS"],
  4: ["Hindi", "English", "Maths", "EVS"],
  5: ["Hindi", "English", "Maths", "EVS"],
  6: ["Hindi", "English", "Maths", "Science", "Social Science"],
  7: ["Hindi", "English", "Maths", "Science", "Social Science"],
  8: ["Hindi", "English", "Maths", "Science", "Social Science"],
  9: ["Hindi", "English", "Maths", "Science", "Social Science"],
  10: ["Hindi", "English", "Maths", "Science", "Social Science"],
  11: ["Physics", "Chemistry", "Biology", "English", "Hindi"],
  12: ["Physics", "Chemistry", "Biology", "English", "Hindi"]
};

// CHAPTER LISTS
// Class 12 lists are initial examples.
// Verify them against the current RBSE syllabus.
const chapters = {
  Physics: [
    "Electric Charges and Fields",
    "Electrostatic Potential and Capacitance",
    "Current Electricity",
    "Moving Charges and Magnetism",
    "Magnetism and Matter",
    "Electromagnetic Induction",
    "Alternating Current",
    "Electromagnetic Waves",
    "Ray Optics and Optical Instruments",
    "Wave Optics",
    "Dual Nature of Radiation and Matter",
    "Atoms",
    "Nuclei",
    "Semiconductor Electronics"
  ],

  Chemistry: [
    "Solutions",
    "Electrochemistry",
    "Chemical Kinetics",
    "The d- and f-Block Elements",
    "Coordination Compounds",
    "Haloalkanes and Haloarenes",
    "Alcohols, Phenols and Ethers",
    "Aldehydes, Ketones and Carboxylic Acids",
    "Amines",
    "Biomolecules"
  ],

  Biology: [
    "Sexual Reproduction in Flowering Plants",
    "Human Reproduction",
    "Reproductive Health",
    "Principles of Inheritance and Variation",
    "Molecular Basis of Inheritance",
    "Evolution",
    "Human Health and Disease",
    "Microbes in Human Welfare",
    "Biotechnology: Principles and Processes",
    "Biotechnology and its Applications",
    "Organisms and Populations",
    "Ecosystem",
    "Biodiversity and Conservation"
  ],

  English: [
    "Flamingo",
    "Vistas",
    "Reading Skills",
    "Writing Skills",
    "Grammar"
  ],

  Hindi: [
    "गद्य खंड",
    "काव्य खंड",
    "पूरक पुस्तक",
    "व्याकरण",
    "लेखन कौशल"
  ]
};

// SAMPLE NOTES FOR ONE BIOLOGY CHAPTER
// Add verified chapter notes in this same format later.
const notesData = {
  "Sexual Reproduction in Flowering Plants": {
    introduction:
      "Sexual reproduction in flowering plants involves the formation of male and female gametes and their fusion to form a zygote.",

    topics: [
      {
        heading: "1. Flower",
        text:
          "A flower is the reproductive structure of angiosperms. It contains reproductive organs called stamens and pistils."
      },
      {
        heading: "2. Stamen",
        text:
          "The stamen is the male reproductive part of a flower. It consists of anther and filament. The anther produces pollen grains."
      },
      {
        heading: "3. Pistil",
        text:
          "The pistil is the female reproductive part. It consists of stigma, style and ovary. The ovary contains ovules."
      },
      {
        heading: "4. Pollination",
        text:
          "Pollination is the transfer of pollen grains from the anther to the stigma. It may be self-pollination or cross-pollination."
      },
      {
        heading: "5. Fertilisation",
        text:
          "Fertilisation is the fusion of male and female gametes. In flowering plants, double fertilisation involves syngamy and triple fusion."
      }
    ],

    conclusion:
      "After fertilisation, the ovule develops into a seed and the ovary generally develops into a fruit."
  }
};

// SAMPLE QUIZ FOR THE SAME CHAPTER
const quizData = {
  "Sexual Reproduction in Flowering Plants": [
    {
      question: "Which is the male reproductive part of a flower?",
      options: ["Pistil", "Stamen", "Ovary", "Stigma"],
      answer: 1
    },
    {
      question: "Which part of the flower receives pollen grains?",
      options: ["Anther", "Filament", "Stigma", "Ovule"],
      answer: 2
    },
    {
      question: "Where are ovules present?",
      options: ["Anther", "Ovary", "Petal", "Sepal"],
      answer: 1
    },
    {
      question: "What is pollination?",
      options: [
        "Fusion of gametes",
        "Formation of seeds",
        "Transfer of pollen to stigma",
        "Formation of fruit"
      ],
      answer: 2
    },
    {
      question: "Double fertilisation is characteristic of:",
      options: [
        "Algae",
        "Fungi",
        "Angiosperms",
        "Bryophytes"
      ],
      answer: 2
    }
  ]
};

// GET PAGE ELEMENTS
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

let currentChapter = "";
let currentSubject = "";
let currentQuiz = [];

// CREATE CLASS CARDS
for (let i = 1; i <= 12; i++) {
  const card = document.createElement("button");
  card.type = "button";
  card.className = "class-card";

  const icon = document.createElement("span");
  icon.textContent = "📚";

  const name = document.createElement("div");
  name.textContent = "Class " + i;

  card.appendChild(icon);
  card.appendChild(name);

  card.addEventListener("click", function () {
    classSelect.value = String(i);
    updateSubjects();

    document.getElementById("learning").scrollIntoView({
      behavior: "smooth"
    });
  });

  classList.appendChild(card);
}

// FILL CLASS DROPDOWN
for (let i = 1; i <= 12; i++) {
  const option = document.createElement("option");
  option.value = String(i);
  option.textContent = "Class " + i;
  classSelect.appendChild(option);
}

// CLASS CHANGE
classSelect.addEventListener("change", updateSubjects);

function updateSubjects() {
  const selectedClass = classSelect.value;

  subjectSelect.innerHTML =
    '<option value="">Choose Subject</option>';

  subjectSelect.disabled = !selectedClass;
  chapterSearch.disabled = true;
  chapterSearch.value = "";

  chapterList.innerHTML =
    '<p class="empty-message">Choose a subject to see chapters.</p>';

  closeStudyMaterial();

  if (!selectedClass) return;

  const classSubjects = subjects[selectedClass] || [];

  classSubjects.forEach(function (subject) {
    const option = document.createElement("option");
    option.value = subject;
    option.textContent = subject;
    subjectSelect.appendChild(option);
  });
}

// SUBJECT CHANGE
subjectSelect.addEventListener("change", function () {
  currentSubject = this.value;
  chapterSearch.value = "";
  chapterSearch.disabled = !currentSubject;

  closeStudyMaterial();
  showChapters();
});

// DISPLAY CHAPTERS
function showChapters() {
  chapterList.innerHTML = "";

  if (!currentSubject) {
    chapterList.innerHTML =
      '<p class="empty-message">Choose a subject to see chapters.</p>';
    return;
  }

  const chapterData = chapters[currentSubject];

  if (!chapterData) {
    chapterList.innerHTML =
      '<p class="empty-message">Chapter list will be added soon.</p>';
    return;
  }

  const searchText = chapterSearch.value.trim().toLowerCase();

  const filteredChapters = chapterData.filter(function (chapter) {
    return chapter.toLowerCase().includes(searchText);
  });

  if (filteredChapters.length === 0) {
    chapterList.innerHTML =
      '<p class="empty-message">No matching chapter found.</p>';
    return;
  }

  filteredChapters.forEach(function (chapter, index) {
    const card = document.createElement("div");
    card.className = "chapter-card";

    const name = document.createElement("span");
    name.textContent = (index + 1) + ". " + chapter;

    const button = document.createElement("button");
    button.type = "button";
    button.textContent = "Open Chapter";

    button.addEventListener("click", function () {
      openStudyMaterial(chapter);
    });

    card.appendChild(name);
    card.appendChild(button);

    chapterList.appendChild(card);
  });
}

// CHAPTER SEARCH
chapterSearch.addEventListener("input", showChapters);

// OPEN CHAPTER MATERIAL
function openStudyMaterial(chapter) {
  currentChapter = chapter;

  materialPanel.hidden = false;
  materialTitle.textContent = chapter;

  notesContent.innerHTML = "";
  quizArea.innerHTML = "";
  quizResult.textContent = "";

  const notes = notesData[chapter];

  if (notes) {
    const intro = document.createElement("p");
    intro.textContent = notes.introduction;
    notesContent.appendChild(intro);

    notes.topics.forEach(function (topic) {
      const heading = document.createElement("h3");
      heading.textContent = topic.heading;

      const paragraph = document.createElement("p");
      paragraph.textContent = topic.text;

      notesContent.appendChild(heading);
      notesContent.appendChild(paragraph);
    });

    const conclusionHeading = document.createElement("h3");
    conclusionHeading.textContent = "Conclusion";

    const conclusion = document.createElement("p");
    conclusion.textContent = notes.conclusion;

    notesContent.appendChild(conclusionHeading);
    notesContent.appendChild(conclusion);

  } else {
    const message = document.createElement("p");
    message.textContent =
      "Notes for this chapter have not been uploaded yet. Please check back later.";

    notesContent.appendChild(message);
  }

  // QUIZ
  currentQuiz = quizData[chapter] || [];

  if (currentQuiz.length > 0) {
    document.getElementById("quizIntro").textContent =
      "Attempt all questions and submit your answers.";

    currentQuiz.forEach(function (question, index) {
      const box = document.createElement("div");
      box.className = "question";

      const title = document.createElement("p");
      title.textContent = (index + 1) + ". " + question.question;
      box.appendChild(title);

      question.options.forEach(function (option, optionIndex) {
        const label = document.createElement("label");

        const radio = document.createElement("input");
        radio.type = "radio";
        radio.name = "question-" + index;
        radio.value = optionIndex;

        label.appendChild(radio);
        label.appendChild(document.createTextNode(option));

        box.appendChild(label);
      });

      quizArea.appendChild(box);
    });

    submitQuiz.hidden = false;

  } else {
    document.getElementById("quizIntro").textContent =
      "Practice questions for this chapter will be added soon.";

    submitQuiz.hidden = true;
  }

  materialPanel.scrollIntoView({ behavior: "smooth" });
}

// SUBMIT QUIZ
submitQuiz.addEventListener("click", function () {
  let score = 0;
  let unanswered = 0;

  currentQuiz.forEach(function (question, index) {
    const selected = document.querySelector(
      'input[name="question-' + index + '"]:checked'
    );

    if (!selected) {
      unanswered++;
      return;
    }

    if (Number(selected.value) === question.answer) {
      score++;
    }
  });

  if (unanswered > 0) {
    quizResult.textContent =
      "Please answer all questions before submitting.";
    return;
  }

  quizResult.textContent =
    "Your Score: " + score + " / " + currentQuiz.length;
});

// DOWNLOAD NOTES AS PDF
// Creates a printable PDF using the browser's Print / Save as PDF.
downloadNotes.addEventListener("click", function () {
  const notes = notesData[currentChapter];

  if (!notes) {
    alert("Notes PDF is not available for this chapter yet.");
    return;
  }

  const printableText = [
    "SEKHAWATI EDUCATION HUB",
    currentChapter,
    "",
    notes.introduction,
    "",
    ...notes.topics.flatMap(function (topic) {
      return [topic.heading, topic.text, ""];
    }),
    "Conclusion",
    notes.conclusion
  ].join("\n");

  const printWindow = window.open("", "_blank");

  if (!printWindow) {
    alert("Please allow pop-ups to print or save the notes.");
    return;
  }

  const safeText = printableText
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");

  printWindow.document.write(`
    <!DOCTYPE html>
    <html>
    <head>
      <title>${currentChapter} - Notes</title>
      <style>
        body {
          font-family: Arial, sans-serif;
          padding: 35px;
          line-height: 1.7;
          white-space: pre-wrap;
        }
        h1 { color: #173b72; }
      </style>
    </head>
    <body>
      <h1>Sekhawati Education Hub</h1>
      <pre>${safeText}</pre>
      <script>
        window.onload = function () {
          window.print();
        };
      <\/script>
    </body>
    </html>
  `);

  printWindow.document.close();
});

// FIND VIDEO LECTURE ON YOUTUBE
videoLink.addEventListener("click", function () {
  const query = encodeURIComponent(
    currentChapter + " Class 12 " + currentSubject + " lesson"
  );

  window.open(
    "https://www.youtube.com/results?search_query=" + query,
    "_blank",
    "noopener"
  );
});

// CLOSE MATERIAL
closeMaterial.addEventListener("click", closeStudyMaterial);

function closeStudyMaterial() {
  materialPanel.hidden = true;
  currentChapter = "";
  currentQuiz = [];
  quizArea.innerHTML = "";
  quizResult.textContent = "";
  submitQuiz.hidden = true;
}
