/* =====================================================================
   SITE CONTENT — the one file you edit to update the portfolio.
   ---------------------------------------------------------------------
   Everything on the page is built from this object by js/main.js.
   Rules of thumb:
     • Keep the quotes and trailing commas when you edit text.
     • Photos: drop originals into _source/<category>/ and run
         python tools/optimize-images.py
       then reference them by key, e.g.  photo: "personal/profile".
       Anything not found in assets/media.js is skipped automatically.
     • Sources: LinkedIn profile export, GitHub repos and the resume
       (assets/resume.pdf). Keep it factual.

   Content model adapted from portfolio-starter-kit by Christian Y. Wu
   (MIT) — see LICENSE.
   ===================================================================== */

const SITE = {
  meta: {
    name: "Dhanush Srinivas",
    url: "https://dev-dhanush-hub.github.io/",
    location: "Arlington, Texas",
    timezone: "America/Chicago",
  },

  links: {
    github: "https://github.com/Dev-Dhanush-hub",
    linkedin: "https://www.linkedin.com/in/dhanush-srinivas-2391b9325/",
    email: "contactdhanushsrinivas@gmail.com",
    resume: "assets/resume.pdf", // set to null to fall back to LinkedIn
  },

  hero: {
    kicker: "Software Developer · Data Engineer — Clinical Imaging Research Center",
    // Rendered as one line; the <em> word gets the accent colour.
    headline: ["Raw signal in.", "<em>Clean data</em> out."],
    summary:
      "I build production data pipelines and software for clinical imaging research at UT Arlington — binary ingestion, signal processing, automated quality checks and analysis-ready outputs. Background in ML at NVIDIA, computer vision and distributed systems.",
    photo: "personal/profile", // used if present in assets/media.js
    status: [
      ["Role", "SWE · Data Engineer"],
      ["Lab", "CIRC · Siemens 3T MRI"],
      ["Degree", "M.S. CS '26 · 3.9"],
      ["Projects", "@projects", "hl"], // "@projects" / "@tools" = live counts
      ["Tech stack", "@tools", "hl"],
    ],
  },

  about: {
    photo: "personal/graduation",
    photoAlt: "Dhanush in a grey suit holding a University of Texas at Arlington diploma cover outdoors on a sunny day",
    photoCaption: "UT Arlington · M.S. Computer Science, 2026",
    paragraphs: [
      "I'm a software developer and data engineer at UT Arlington's Clinical Imaging Research Center (Siemens 3T MRI). I finished my M.S. in Computer Science at UTA in May 2026.",
      "My work turns proprietary, messy inputs into data clinicians can trust: parsing raw Siemens MAGNETOM spectroscopy files byte by byte, running the full signal-processing chain, and producing per-subject reports with automated QA for a 223+ subject cardiac cohort study. Before that I was a machine learning intern at NVIDIA, and built backend and web systems at Oasis Infobyte and GrowthScribe.",
      "Outside the lab I spent 17 months with UTA Campus Recreation — refereeing intramurals, lifeguarding, and eventually running basketball and flag football as a Program Assistant — and I'm part of the EXCEL UTA leadership circle. I also follow launches, rally and Japanese car culture, and I run and lift. My motto: “Failure is not an option.”",
    ],
    facts: [
      ["Now", "SWE · Data Engineer, CIRC"],
      ["Based", "Arlington, TX"],
      ["M.S. Computer Science", "UT Arlington · 2024–2026 · GPA 3.9"],
      ["Campus Rec", "6 roles · Employee of the Year 2026"],
    ],
  },

  /* ---------------------------------------------------------------
     PROJECTS — curated from github.com/Dev-Dhanush-hub (+ resume).
     category: keys from projectFilters. repo: null if code isn't public.
     image: a key from assets/media.js (optional).
     --------------------------------------------------------------- */
  projectFilters: [
    ["all", "All"],
    ["data", "Data"],
    ["ml", "AI / ML"],
    ["vision", "Computer Vision"],
    ["systems", "Systems"],
  ],

  projects: [
    {
      id: "specview",
      title: "SpecView",
      subtitle: "MR spectroscopy average inspector",
      featured: true,
      categories: ["data"],
      year: "2026",
      status: "Active",
      role: "Solo",
      summary:
        "A desktop application for inspecting the individual averages inside a Siemens single-voxel MR spectroscopy (SVS) DICOM series, choosing which ones to keep, and saving their mean back out as a new DICOM.",
      why:
        "One corrupted average — patient motion, a frequency drift — quietly degrades the final spectrum. SpecView makes every average visible and scores it, so the bad ones can be excluded before averaging instead of discovered after.",
      highlights: [
        "Per-average quality metrics: SNR, frequency offset (Hz) and correlation to the median spectrum",
        "Automatically flags averages that correlate below 0.95 with the median; one click excludes them",
        "Grid, single and average views with magnitude and auto-phased real/imaginary display",
        "Writes the selected mean back out as a new DICOM series with freshly generated UIDs",
        "Packaged as a Windows executable with PyInstaller; app icon drawn in code as a Lorentzian peak",
      ],
      stack: ["Python", "PySide6 / Qt", "pyqtgraph", "pydicom", "NumPy", "PyInstaller"],
      repo: "https://github.com/Dev-Dhanush-hub/Spec_view",
      demo: null,
      image: null,
      visual: "spectrum", // drawn in code: an illustration of the app's views, not real data
    },
    {
      id: "stereo",
      title: "3D Reconstruction from Stereo Vision",
      subtitle: "CSE 6367 · Computer Vision research pipeline",
      featured: true,
      categories: ["vision", "data"],
      year: "2025",
      status: "Completed",
      role: "Author",
      summary:
        "A complete classical stereo pipeline that recovers 3D geometry from a pair of 2D images of the Middlebury 2014 dataset — disparity estimation, post-processing, triangulation and point-cloud export.",
      why:
        "Depth without LiDAR or a trained network: a fast, interpretable approach suited to field robotics and low-memory edge devices.",
      highlights: [
        "Sum-of-Absolute-Differences block matching with an 11×11 window over a 0–32 disparity range",
        "Mode filtering, smoothing and outlier clipping to clean the raw disparity map",
        "Depth by triangulation, z = f·b / (d + doffs), using the calibrated camera parameters",
        "≈22,000-point cloud exported as .ply for Blender; ≈28 s end-to-end on an RTX 4060",
      ],
      stack: ["Python", "OpenCV", "Open3D", "NumPy", "Plotly"],
      repo: "https://github.com/Dev-Dhanush-hub/CSE6367_final_project-3D-Reconstruction-using-Stereo-Vision",
      demo: null,
      image: "projects/stereo-pointcloud",
      imageAlt: "Reconstructed 3D point cloud of a red motorcycle in a garage, plotted on X, Y and Z axes",
      imageCaption: "Reconstructed point cloud, ≈22k points, rendered in Plotly",
      secondaryImage: "projects/stereo-disparity",
      secondaryAlt: "Disparity map of the motorcycle scene, nearer surfaces shown in yellow",
      secondaryCaption: "Post-processed SAD disparity map. Brighter means closer to the camera.",
    },
    {
      id: "raft",
      title: "Raft & Two-Phase Commit",
      subtitle: "CSE 5306 · Distributed Systems",
      featured: false,
      categories: ["systems"],
      year: "2025",
      status: "Completed",
      role: "Team project",
      summary:
        "Implementations of Raft leader election, Raft log replication and a two-phase-commit voting protocol, each running as a multi-node cluster of containers talking over gRPC.",
      why:
        "Consensus is the backbone of every reliable distributed database. Building it by hand means confronting timeouts, split votes and partial failure directly.",
      highlights: [
        "Randomised election timeouts (1.5–3 s), RequestVote RPCs and heartbeats in a thread-safe Raft node",
        "Log replication service in Node.js; 2PC coordinator/participants in both Python and JavaScript",
        "Protocol Buffers service definitions shared across languages",
        "Each protocol spun up as a cluster with Docker Compose",
      ],
      stack: ["Python", "Node.js", "gRPC", "Protocol Buffers", "Docker Compose"],
      repo: "https://github.com/Dev-Dhanush-hub/CSE5306_PA2",
      demo: null,
      image: null,
      visual: "nodes",
    },
    {
      id: "sublet",
      title: "Sublet Surfers",
      subtitle: "Rental price analytics",
      featured: false,
      categories: ["data", "ml"],
      year: "",
      status: "Completed",
      role: "Data pipeline",
      summary:
        "A data pipeline over 5K+ rental listings with feature scaling, NLP features and location clustering, serving price predictions through a Flask API and dashboards on AWS EC2.",
      why:
        "Turns noisy, free-text listing data into consistent features and usable price estimates for renters.",
      highlights: [
        "Ingestion and cleaning of 5K+ listings with Pandas",
        "NLP features from listing text plus location clustering",
        "scikit-learn models behind a Flask prediction API",
        "Dashboards and API deployed on AWS EC2",
      ],
      stack: ["Python", "Pandas", "scikit-learn", "Flask", "AWS EC2"],
      repo: null,
      demo: null,
      image: null,
      visual: "scatter",
    },
    {
      id: "pixie",
      title: "Pixie — ResNet18 on CIFAR-10",
      subtitle: "Residual network vs. CNN baseline",
      featured: false,
      categories: ["ml", "vision"],
      year: "2025",
      status: "Completed",
      role: "Team of two",
      summary:
        "ResNet18 implemented from scratch in PyTorch and trained on CIFAR-10, compared head-to-head with a compact CNN baseline across learning curves, confusion matrices and misclassified examples.",
      why:
        "Shows why skip connections matter: an 18-layer residual network (11.17M parameters) against a 620K-parameter CNN on the same data and schedule.",
      highlights: [
        "Residual blocks with batch normalisation, written without pretrained weights",
        "SGD with momentum 0.9, LR 0.1 on a MultiStepLR schedule, weight decay 1e-4, 50 epochs",
        "Random-crop and horizontal-flip augmentation",
        "Per-class accuracy, confusion matrices and error analysis for both models",
      ],
      stack: ["Python", "PyTorch", "torchvision", "scikit-learn", "Matplotlib", "seaborn"],
      repo: "https://github.com/Dev-Dhanush-hub/Pixie",
      demo: null,
      image: "projects/pixie-training-log",
      imageAlt: "Terminal training log showing epoch, loss and accuracy values for the ResNet18 model",
      imageFit: "top", // "top" anchors tall screenshots; "contain" shows the whole image
    },
    {
      id: "docaid",
      title: "Doc-Aid",
      subtitle: "Medical recommender system",
      featured: false,
      categories: ["ml", "data"],
      year: "",
      status: "Completed",
      role: "ML + backend",
      summary:
        "A medical recommender that provides symptom-based suggestions — 10K+ preprocessed medical records behind a MySQL-backed Flask application.",
      why:
        "A hybrid model beat the obvious baseline by a wide margin: +22% accuracy over logistic regression.",
      highlights: [
        "Preprocessing pipeline over 10K+ medical records into MySQL",
        "Hybrid Naive Bayes + artificial neural network model",
        "22% accuracy improvement over a logistic-regression baseline",
        "Served through a Flask web application",
      ],
      stack: ["Python", "MySQL", "Flask", "scikit-learn"],
      repo: null,
      demo: null,
      image: null,
      visual: "bars",
    },
    {
      id: "dcgan",
      title: "Targeted DCGAN",
      subtitle: "Generating a single digit class",
      featured: false,
      categories: ["ml"],
      year: "2026",
      status: "Completed",
      role: "Author",
      summary:
        "A Deep Convolutional GAN in TensorFlow/Keras trained only on MNIST sevens, so the generator specialises in one distribution rather than all ten digits.",
      why:
        "A compact study of adversarial training dynamics, with the generator's progress from noise to structured digits captured frame by frame.",
      highlights: [
        "Generator: dense projection → Conv2DTranspose upsampling with BatchNorm + LeakyReLU",
        "Discriminator: strided convolutions with dropout",
        "Custom tf.GradientTape training loop that updates generator and discriminator separately (Adam, binary cross-entropy)",
        "Training progression rendered to an animated GIF",
      ],
      stack: ["Python", "TensorFlow", "Keras", "NumPy", "Matplotlib"],
      repo: "https://github.com/Dev-Dhanush-hub/Generative_Adverserial_Networks-GANS-",
      demo: null,
      image: "projects/dcgan-progress",
      imageAlt: "Animated grid of generated handwritten sevens sharpening from noise over training epochs",
      imageFit: "contain",
    },
  ],

  /* ---------------------------------------------------------------
     EXPERIENCE — engineering & research roles, newest first.
     type: work | research   (Campus Rec roles live in campusRec below)
     --------------------------------------------------------------- */
  timeline: [
    {
      type: "work", year: "2026", range: "Apr 2026 – Present",
      title: "Software Developer — Data Engineer",
      org: "Clinical Imaging Research Center (Siemens 3T MRI), UT Arlington", place: "Arlington, TX",
      bullets: [
        "Architected a 7-stage clinical data pipeline automating myocardial triglyceride (MTGC) quantification from cardiac ¹H MR spectroscopy for 223+ subjects in the ASHA cardiac cohort study, replacing a discontinued clinical tool (NUTS).",
        "Built a custom binary parser for Siemens MAGNETOM .rda files with no external dependencies — proprietary ASCII/binary headers and little-endian float64 complex FID arrays (1024 points, 2000 Hz spectral width) — enabling DICOM-agnostic clinical data extraction.",
        "Implemented the full MRS signal-processing chain in SciPy: baseline correction, exponential apodization, zero-filled FFT, auto-phasing, water-referenced frequency alignment and pseudo-Voigt fitting to resolve IMCL/EMCL lipid peaks at 3T.",
        "Produced per-subject IMCL/EMCL/MTGC reports with automated QA flags (SNR, FWHM, shim quality), structured as JSON/CSV for downstream clinical analysis; Phase 2 T1/T2 correction in progress.",
      ],
    },
    {
      type: "research", year: "2025", range: "Jan 2025 – May 2026",
      title: "Student Research Volunteer — Computer Vision",
      org: "University of Texas at Arlington", place: "Arlington, TX",
      bullets: [
        "Built an end-to-end stereo vision pipeline (Python, OpenCV, NumPy, PyTorch) for disparity estimation, depth computation and 3D spatial reconstruction on the Middlebury dataset.",
        "Implemented SAD-based stereo matching with thresholding, smoothing and sub-pixel filtering; generated dense point clouds via reprojectImageTo3D, visualised with Open3D and Plotly.",
        "Modeled spatial geometry using camera calibration and coordinate transforms; explored graph/mesh representations for structured ML applications.",
      ],
    },
    {
      type: "work", year: "2024", range: "Feb 2024 – Jun 2024",
      title: "Machine Learning Intern", org: "NVIDIA", place: "Bengaluru, India",
      bullets: ["Built and optimised predictive-maintenance ML models (PyTorch, TensorRT, CUDA); integrated Transformer NLP/CV inference pipelines and improved GPU performance with mixed precision."],
    },
    {
      type: "work", year: "2023", range: "Dec 2023 – Mar 2024",
      title: "Java Developer Intern", org: "Oasis Infobyte", place: "Bengaluru, India",
      bullets: [
        "Developed and optimised Java backend modules — user authentication, data processing and REST API integrations — following object-oriented principles and design patterns.",
        "Wrote unit tests, debugged and resolved performance bottlenecks; worked with front-end developers and project managers on integration and deployment.",
        "Used Git for version control and Maven for project management.",
      ],
    },
    {
      type: "work", year: "2022", range: "Jun 2022 – Aug 2022",
      title: "Full Stack Developer Intern", org: "GrowthScribe", place: "Bengaluru, India",
      bullets: [
        "Designed and built responsive web applications with HTML, CSS, JavaScript and React alongside cross-functional teams.",
        "Optimised pages for speed and performance, integrated third-party APIs and ensured mobile compatibility.",
        "Worked directly with clients on requirements, using Git in an Agile environment.",
      ],
    },
  ],

  education: [
    { degree: "Master of Science, Computer Science", school: "The University of Texas at Arlington", range: "Aug 2024 – May 2026",
      detail: "GPA 3.9 / 4.0 · Data Analysis & Modeling Techniques, Distributed Systems, Design & Analysis of Algorithms, Machine Learning" },
    { degree: "Bachelor of Engineering, Computer Science", school: "VIT-AP University", range: "Aug 2020 – Jul 2024", detail: "" },
    { degree: "12th CBSE · PCM-PE", school: "Delhi Public School (DPS)", range: "Jun 2018 – May 2020", detail: "" },
    { degree: "10th ICSE", school: "Christ Academy Institute for Advanced Studies", range: "May 2018", detail: "" },
  ],

  certifications: [
    { issuer: "NVIDIA DLI", name: "Building Transformer-Based Natural Language Processing Applications" },
    { issuer: "NVIDIA DLI", name: "Applications of AI for Predictive Maintenance" },
    { issuer: "NVIDIA DLI", name: "Deep Learning Fundamentals" },
    { issuer: "NVIDIA DLI", name: "Diffusion Models" },
    { issuer: "AWS Academy", name: "Cloud Foundations" },
    { issuer: "American Red Cross", name: "Lifeguard Certificate" },
    { issuer: "", name: "Simulink" },
  ],

  leadership: {
    title: "EXCEL UTA — Leadership Circle",
    badge: "Leadership",
    text: "Contributing to professional growth and mentorship within UTA's EXCEL leadership circle.",
  },

  /* ---------------------------------------------------------------
     CAMPUS REC — UTA Campus Recreation + officiating.
     start/end are "YYYY-MM" (used to draw the shift chart).
     --------------------------------------------------------------- */
  campusRec: {
    org: "UTA Campus Recreation",
    from: "2025-01",
    to: "2026-05",
    intro:
      "Seventeen months, six roles and two promotions — from intramural official to running basketball and flag football as a Program Assistant.",
    stats: [
      ["06", "Roles"],
      ["17", "Months"],
      ["02", "Promotions"],
      ["2026", "Employee of the Year"],
    ],
    roles: [
      { short: "Program Assistant", title: "Program Assistant — Sports Programs", start: "2026-01", end: "2026-05", range: "Jan 2026 – May 2026", lead: true,
        text: "Primarily basketball and flag football: game-day operations, referee organization and training, and scheduling — keeping everything running from tip-off to the final whistle." },
      { short: "Supervisor", title: "Supervisor — Sports Programs", start: "2025-08", end: "2026-01", range: "Aug 2025 – Jan 2026",
        text: "Assisted Program Assistants in overseeing intramural games and handled Sports Clubs for Campus Recreation." },
      { short: "Lifeguard", title: "Lifeguard", start: "2025-06", end: "2025-12", range: "Jun 2025 – Dec 2025",
        text: "Maintained a safe aquatic environment, responded to emergencies and performed water rescues when necessary." },
      { short: "Orientation Ambassador", title: "Student Orientation Ambassador", start: "2025-06", end: "2025-08", range: "Jun 2025 – Aug 2025",
        text: "Represented Campus Recreation at UTA's New Maverick Orientation as a panelist and orientation guide, supporting programming built on inclusion, health and community." },
      { short: "Front Desk Associate", title: "Front Desk Associate — Maverick Activity Center", start: "2025-04", end: "2025-08", range: "Apr 2025 – Aug 2025",
        text: "Supported building staff while working primarily with Sports Programs and Intramurals as a Senior Student Official." },
      { short: "Intramural Official", title: "Intramural Official — Sports Programs", start: "2025-01", end: "2025-08", range: "Jan 2025 – Aug 2025",
        text: "Senior student official across intramural sports — fair play, safety and smooth game flow through clear communication and quick decisions." },
    ],
    highlight: {
      title: "NIRSA Region 4 Basketball Championship — Referee",
      org: "NIRSA · hosted at UT Austin",
      date: "2026-02",
      range: "Feb 2026",
      text: "Selected to represent UT Arlington based on my performance as an intramural official. Officiated alongside referees from universities across multiple states, was evaluated by experienced officials and recreational sports professionals, and was selected to officiate a men's quarterfinal.",
    },
    award: { title: "Employee of the Year", year: "2026", text: "UTA Campus Recreation · promoted twice" },
    photo: null, // e.g. "sports/campus-rec-01" once added to _source/sports/
  },

  /* ---------------------------------------------------------------
     STACK — from the resume and the projects above.
     --------------------------------------------------------------- */
  stack: [
    { group: "Data Engineering", code: "DATA", items: ["SQL", "Python", "Pandas", "NumPy", "SciPy", "ETL / ELT design", "Schema design & modeling", "Data validation & QA", "Databricks", "MLflow"] },
    { group: "Streaming & Cloud", code: "CLOUD", items: ["Apache Kafka", "AWS S3", "AWS EKS", "AWS EC2", "AWS Lambda", "AWS SQS", "DynamoDB", "GCP Pub/Sub", "Cloud Run", "Vertex AI", "Docker", "Kubernetes", "Terraform", "CI/CD"] },
    { group: "Databases & Systems", code: "SYS", items: ["MySQL", "MongoDB", "Neo4j", "REST APIs", "gRPC", "Protocol Buffers", "Microservices", "Distributed systems", "Git", "Agile / Scrum"] },
    { group: "ML & Vision", code: "ML", items: ["PyTorch", "TensorFlow", "Keras", "scikit-learn", "TensorRT", "CUDA", "OpenCV", "Open3D", "pydicom"] },
    { group: "Languages", code: "LANG", items: ["Python", "SQL", "Java", "C++", "C#", "JavaScript", "TypeScript", "R"] },
    { group: "Apps & Interfaces", code: "UI", items: ["PySide6 / Qt", "pyqtgraph", "PyInstaller", "Flask", "Spring Boot", "Maven", "React", "Next.js", "Node.js", "HTML / CSS"] },
  ],

  /* ---------------------------------------------------------------
     BEYOND THE CODE — photo: a key from assets/media.js (optional),
     e.g. "motorsport/rally-01". Without one, a drawn visual is used.
     --------------------------------------------------------------- */
  interests: [
    { id: "space", code: "01", title: "Space", tag: "ORBIT", text: "Launches, astronomy and the engineering it takes to put hardware somewhere nothing can be fixed by hand.", photo: null },
    { id: "motorsport", code: "02", title: "Motorsport", tag: "STAGE", text: "JDM, rally and touge. Machines tuned to the limit, and the telemetry that tells you where the limit is.", photo: null },
    { id: "basketball", code: "03", title: "Basketball", tag: "COURT", text: "From intramural official to refereeing a NIRSA Region 4 championship quarterfinal — and running basketball and flag football game days for UTA Campus Rec.", photo: null },
    { id: "train", code: "04", title: "Run / Train", tag: "SPLIT", text: "Running and lifting: consistent reps, honest logs, slow compounding progress. Red Cross–certified lifeguard.", photo: null },
  ],

  // Other public repos, listed small so the curated set stays focused.
  alsoOnGithub: [
    { name: "HackUTA 2024", note: "team hackathon app — Next.js, Express, MongoDB", url: "https://github.com/Dev-Dhanush-hub/hackuta-2024" },
    { name: "EDA Patrol", note: "datathon EDA notebook & report", url: "https://github.com/Dev-Dhanush-hub/EDA-Patrol---Datathon" },
    { name: "OXSA (fork)", note: "MATLAB toolbox for MR spectroscopy", url: "https://github.com/Dev-Dhanush-hub/OXSA" },
  ],
};
