const profile = {
  name: "Tasfia Akter Sara",
  title: "Lecturer | Researcher | Computer Science Engineer",

  location: "Philadelphia, PA, USA",

  emails: {
    academic: "tasfiaakter@cse.mist.ac.bd",
    personal: "tasfiasara1000@gmail.com",
  },

  phone: "+1 (267) 457-8307",

  bio: `Computer Science and Engineering graduate and former lecturer at the Military Institute of Science and Technology with research interests in Human-Computer Interaction, Machine Learning, Artificial Intelligence, Computer Vision, Digital Image Processing, Data Science, and IoT.`,

  researchInterests: [
    "Human-Computer Interaction",
    "Machine Learning",
    "Artificial Intelligence",
    "Computer Vision",
    "Digital Image Processing",
    "Data Science",
    "IoT",
  ],

  links: {
    github: "",
    googleScholar: "https://scholar.google.com/citations?user=VN2Ap5gAAAAJ&hl=en",
    linkedin: "https://www.linkedin.com/in/tasfia-sara-a690571b3/",
  },

  cvUrl: `${import.meta.env.BASE_URL}cv.pdf?v=b130e64a1d57`,
  image: `${import.meta.env.BASE_URL}profile.jpg`,
};

export default profile;
