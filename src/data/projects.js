// Set image to a public image path; null uses the built-in preview fallback.
// period holds the displayed date range, year, or status.
const projects = [
  {
    "title": "Hydroferma",
    "period": "2022 – 2023",
    "description": "An automated machine-learning-based hydroponic vertical farming system for plant monitoring, growth analysis, and connected farm management.",
    "tags": [
      "Machine Learning",
      "Image Processing",
      "Python",
      "Flutter",
      "Firebase",
      "Arduino",
      "IoT",
      "Data Analysis"
    ],
    "image": `${import.meta.env.BASE_URL}projects/hydroferma.png`,
    "actionLabel": "Video Demo",
    "actionUrl": "https://youtu.be/5X76oaXH9AY",
    "actionType": "video"
  },
  {
    "title": "PPDHero",
    "period": "2023 – 2024",
    "description": "A human-centered digital system designed to empower new mothers and improve awareness and access to information around postpartum depression.",
    "tags": [
      "Human-Centered Design",
      "Information Analysis",
      "Digital Health",
      "Figma"
    ],
    "image": `${import.meta.env.BASE_URL}projects/ppdhero.png`,
    "actionLabel": "View Demo",
    "actionUrl": "https://www.figma.com/proto/f3H7rbXIescY8QwqMDEVUy/PPD-UI?node-id=1-2&p=f&t=hgnDtKcvkeBpO8oG-1&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=1%3A2&show-proto-sidebar=1",
    "actionType": "prototype"
  },
  {
    "title": "The Last of Us",
    "period": "2023",
    "description": "A Blender-based graphical simulation of a post-apocalyptic environment developed as a visual computing project.",
    "tags": [
      "Blender",
      "3D Graphics",
      "Simulation"
    ],
    "image": `${import.meta.env.BASE_URL}projects/last-of-us.png`,
    "actionLabel": "Video Demo",
    "actionUrl": "https://youtu.be/VOcx3P577XQ",
    "actionType": "video"
  },
  {
    "title": "Phoenix 2.0",
    "period": "Video Demo",
    "description": "A robotics project from the MIST Mongol Barota rover platform, documented through a public demonstration video.",
    "tags": [
      "Robotics",
      "Rover Project",
      "Demonstration"
    ],
    "image": `${import.meta.env.BASE_URL}projects/phoenix-2.png`,
    "actionLabel": "Video",
    "actionUrl": "https://youtu.be/wBwTMOv7OeM?si=Fy921qCMn8OrQq1C",
    "actionType": "video"
  },
  {
    "title": "Phoenix",
    "period": "Video Demo",
    "description": "A Phoenix-series rover project from MIST Mongol Barota, documented through a public demonstration video.",
    "tags": [
      "Robotics",
      "Rover Project",
      "Demonstration"
    ],
    "image": `${import.meta.env.BASE_URL}projects/phoenix.png`,
    "actionLabel": "Video",
    "actionUrl": "https://youtu.be/0ezyJEdleQM?si=vHAGCW39qlHX6Dcv",
    "actionType": "video"
  },
  {
    "title": "NLP Sentiment Robustness Study",
    "period": "2026",
    "description": "A comparative study of a TF-IDF + Logistic Regression baseline and a fine-tuned DistilBERT model for IMDb sentiment classification, with evaluation of robustness to spelling perturbations, prediction flips, and confidence behavior.",
    "tags": [
      "Natural Language Processing",
      "Hugging Face Transformers",
      "PyTorch",
      "Scikit-learn",
      "TF-IDF",
      "DistilBERT",
      "Python",
      "Google Colab"
    ],
    "image": null,
    "showPreview": false,
    "displayGroup": "additional",
    "actionLabel": "View Code",
    "actionUrl": "https://github.com/TasfiaSarah/NLP-typo-robust-sentiment",
    "actionType": "code"
  },
  {
    "title": "Unraveling the Threads",
    "period": "Current",
    "description": "A comparative study of Jamdani and non-Jamdani fabric classification using deep learning and image-based analysis.",
    "tags": [
      "Machine Learning",
      "Deep Learning",
      "Image Processing",
      "Python",
      "Data Analysis"
    ],
    "image": null,
    "actionLabel": null,
    "actionUrl": null,
    "actionType": null
  },
  {
    "title": "Conveyor Belt Infrared Counter",
    "period": "2022",
    "description": "An Arduino-based conveyor counting system using an infrared sensor, motor control, and display integration for automated object counting.",
    "tags": [
      "Arduino",
      "IoT Sensors",
      "Embedded Systems",
      "IR Sensor"
    ],
    "image": null,
    "actionLabel": null,
    "actionUrl": null,
    "actionType": null
  },
  {
    "title": "MCC Virtual Assistant",
    "period": "2022",
    "description": "A web-based management system developed for MIST Computer Club.",
    "tags": [
      "HTML",
      "CSS",
      "PHP",
      "Web Development"
    ],
    "image": null,
    "actionLabel": null,
    "actionUrl": null,
    "actionType": null
  },
  {
    "title": "Subscriptia",
    "period": "2022",
    "description": "An e-commerce application developed using Python, Django, CSS, and Firebase.",
    "tags": [
      "Python",
      "Django",
      "CSS",
      "Firebase"
    ],
    "image": `${import.meta.env.BASE_URL}projects/subscriptia.png`,
    "actionLabel": "View Code",
    "actionUrl": "https://github.com/Mahdi3M/Subscriptia",
    "actionType": "code"
  },
  {
    "title": "Student Study Portal",
    "period": "2022",
    "description": "A student-focused study portal developed using Python, Django, CSS, and Firebase.",
    "tags": ["Python", "Django", "CSS", "Firebase"],
    "image": `${import.meta.env.BASE_URL}projects/student-study-portal.png`,
    "actionLabel": "View Code",
    "actionUrl": "https://github.com/TasfiaSarah/studyportal",
    "actionType": "code"
  }
];

export default projects;
