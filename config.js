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
     • Sources: GitHub repos + resume (assets/resume.pdf). Keep it factual.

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
    kicker: "Data Engineer · M.S. Computer Science, UT Arlington",
    // Rendered as one line; the <em> word gets the accent colour.
    headline: ["Raw signal in.", "<em>Clean data</em> out."],
    summary:
      "I design and own production data pipelines end to end — binary ingestion, schema design, transformation, automated quality checks and analysis-ready outputs. Background in ML engineering at NVIDIA, computer vision and distributed systems.",
    photo: "personal/profile", // used if present in assets/media.js
    status: [
      ["Role", "Data Engineer"],
      ["Lab", "UTA CIRC · 3T MRI"],
      ["Degree", "M.S. CS '26 · 3.9"],
      ["Projects", "@projects", "hl"], // "@projects" / "@tools" = live counts
      ["Tech stack", "@tools", "hl"],
    ],
  },

  about: {
    photo: "personal/graduation",
    photoAlt: "Dhanush holding a University of Texas at Arlington diploma cover outdoors on a sunny day",
    photoCaption: "UT Arlington · M.S. Computer Science, 2026",
    paragraphs: [
      "I'm a data engineer with an M.S. in Computer Science from the University of Texas at Arlington, where I now build clinical imaging data pipelines in Dr. Nelson's lab at UTA CIRC.",
      "My day-to-day is turning proprietary, messy inputs into data people can trust: decoding raw Siemens MR spectroscopy files byte by byte, standardising the signals, checking quality automatically for every subject, and shipping structured outputs that downstream analysis can rely on. Before that I optimised GPU inference pipelines as an ML engineering intern at NVIDIA, and built APIs and full-stack apps as an intern at Oasis Infobyte and GrowthScribe.",
      "Away from the keyboard I'm the same person with different instruments — following launches and orbital mechanics, rally and Japanese car culture, playing basketball, running and lifting. All of it rewards the same thing I try to bring to engineering: measure honestly, iterate, and show up again tomorrow.",
    ],
    facts: [
      ["Now", "Data Engineer, UTA CIRC"],
      ["Based", "Arlington, TX"],
      ["M.S. Computer Science", "UT Arlington · 2026 · GPA 3.9"],
      ["B.Tech. Computer Science", "VIT-AP · 2024"],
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
     EXPERIENCE — newest first. type: work | research | education
     --------------------------------------------------------------- */
  timeline: [
    {
      type: "work", year: "2026", range: "May 2026 – Present",
      title: "Data Engineer — Clinical Imaging & MRS Data Pipelines",
      org: "UTA CIRC / Dr. Nelson Lab (Siemens 3T MRI)", place: "Arlington, TX",
      bullets: [
        "Architected and own a 7-stage Python ETL pipeline that turns raw MR spectroscopy data into structured clinical metrics for 223+ subjects in the ASHA cohort study, replacing a discontinued legacy tool.",
        "Built a zero-dependency binary ingestion layer for proprietary Siemens .rda files — ASCII/binary headers and little-endian float64 arrays — feeding a source-agnostic extraction layer.",
        "Designed the transformation stage (baseline correction, FFT, alignment, peak fitting) that standardises raw signals into analysis-ready features.",
        "Automated per-subject data-quality checks (SNR, FWHM, shim quality) with JSON/CSV outputs; evolving the schema with Phase 2 fields while staying backward compatible; runs tracked in Databricks/MLflow.",
      ],
    },
    {
      type: "education", year: "2026", range: "May 2026",
      title: "M.S. Computer Science", org: "University of Texas at Arlington", place: "GPA 3.9 / 4.0",
      bullets: ["Data Analysis & Modeling Techniques, Distributed Systems, Design & Analysis of Algorithms, Machine Learning."],
    },
    {
      type: "research", year: "2025", range: "Jan 2025 – May 2026",
      title: "Student Research Volunteer — Computer Vision",
      org: "University of Texas at Arlington", place: "Arlington, TX (Hybrid)",
      bullets: ["Built an end-to-end stereo-vision data pipeline (Python, OpenCV, NumPy, PyTorch) for disparity estimation, depth computation and 3D reconstruction on the Middlebury dataset; visualised dense point clouds with Open3D and Plotly."],
    },
    {
      type: "education", year: "2024", range: "Jul 2024",
      title: "B.Tech. Computer Science", org: "Vellore Institute of Technology – AP", place: "",
      bullets: [],
    },
    {
      type: "work", year: "2024", range: "Feb 2024 – Jun 2024",
      title: "Machine Learning Engineering Intern", org: "NVIDIA", place: "Bangalore, India",
      bullets: ["Built and optimised predictive-maintenance ML models (PyTorch, TensorRT, CUDA); integrated Transformer NLP/CV inference pipelines and improved GPU performance with mixed precision."],
    },
    {
      type: "work", year: "2023", range: "Dec 2023 – Jan 2024",
      title: "Java Developer Intern", org: "Oasis Infobyte", place: "Remote",
      bullets: ["Developed REST APIs backed by MySQL and automated build pipelines with Spring Boot and Maven; handled backend integration, unit testing and API documentation."],
    },
    {
      type: "work", year: "2022", range: "Jun 2022 – Aug 2022",
      title: "Full-Stack Developer Intern", org: "GrowthScribe", place: "Remote",
      bullets: ["Built full-stack apps (React, Flask, MongoDB) deployed on AWS EC2 with S3 data storage; implemented authentication and routing."],
    },
  ],

  certifications: [
    { issuer: "AWS Academy", name: "Cloud Foundations" },
    { issuer: "NVIDIA DLI", name: "Deep Learning Fundamentals" },
    { issuer: "NVIDIA DLI", name: "Transformer NLP" },
    { issuer: "NVIDIA DLI", name: "Diffusion Models" },
    { issuer: "NVIDIA DLI", name: "Predictive Maintenance AI" },
  ],

  leadership: {
    title: "Program Assistant — UTA Campus Recreation",
    badge: "Employee of the Year 2026",
    text: "Promoted twice. Ran game-day operations and trained and scheduled officials.",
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
    { group: "Apps & Interfaces", code: "UI", items: ["PySide6 / Qt", "pyqtgraph", "PyInstaller", "Flask", "Spring Boot", "React", "Next.js", "Node.js"] },
  ],

  /* ---------------------------------------------------------------
     BEYOND THE CODE — photo: a key from assets/media.js (optional),
     e.g. "motorsport/rally-01". Without one, a drawn visual is used.
     --------------------------------------------------------------- */
  interests: [
    { id: "space", code: "01", title: "Space", tag: "ORBIT", text: "Launches, astronomy and the engineering it takes to put hardware somewhere nothing can be fixed by hand.", photo: null },
    { id: "motorsport", code: "02", title: "Motorsport", tag: "STAGE", text: "JDM, rally and touge. Machines tuned to the limit, and the telemetry that tells you where the limit is.", photo: null },
    { id: "basketball", code: "03", title: "Basketball", tag: "COURT", text: "Reading the floor and competing every possession — and running game days and training officials for UTA Campus Recreation.", photo: null },
    { id: "train", code: "04", title: "Run / Train", tag: "SPLIT", text: "Running and lifting: consistent reps, honest logs, slow compounding progress.", photo: null },
  ],

  // Other public repos, listed small so the curated set stays focused.
  alsoOnGithub: [
    { name: "HackUTA 2024", note: "team hackathon app — Next.js, Express, MongoDB", url: "https://github.com/Dev-Dhanush-hub/hackuta-2024" },
    { name: "EDA Patrol", note: "datathon EDA notebook & report", url: "https://github.com/Dev-Dhanush-hub/EDA-Patrol---Datathon" },
    { name: "OXSA (fork)", note: "MATLAB toolbox for MR spectroscopy", url: "https://github.com/Dev-Dhanush-hub/OXSA" },
  ],
};
