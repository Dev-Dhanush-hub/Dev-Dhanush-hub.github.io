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
     • Every fact here is verifiable from GitHub. Keep it that way.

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
    email: "dxs2331@mavs.uta.edu",
    // Set to "assets/resume.pdf" once you add the file. While null, the
    // Resume buttons point visitors to LinkedIn instead (no broken link).
    resume: null,
  },

  hero: {
    kicker: "M.S. Computer Science · UT Arlington",
    // Rendered as three lines; the <em> word gets the accent colour.
    headline: ["Software that", "<em>sees</em>, learns", "& agrees."],
    summary:
      "I build computer-vision pipelines, deep-learning models and distributed systems — and lately, desktop tools for medical spectroscopy data. I like problems where the math has to survive contact with real data.",
    photo: "personal/profile", // used if present in assets/media.js
  },

  about: {
    photo: "personal/graduation",
    photoAlt: "Dhanush holding a University of Texas at Arlington diploma cover outdoors on a sunny day",
    paragraphs: [
      "I'm a Computer Science master's student at the University of Texas at Arlington, focused on AI, machine learning and computer vision.",
      "Most of what I build sits where algorithms meet messy inputs: recovering 3D geometry from two flat photographs, training residual networks from scratch, keeping a cluster of nodes in agreement when one of them drops out, or flagging the bad acquisitions in an MR spectroscopy series before they skew an average.",
      "Away from the keyboard I'm the same person with different instruments — watching launches and orbital mechanics, following rally and Japanese car culture, playing basketball, running, and lifting. All of it rewards the same thing I try to bring to engineering: measure honestly, iterate, and show up again tomorrow.",
    ],
    facts: [
      ["Based", "Arlington, TX"],
      ["Program", "M.S. Computer Science, UTA"],
      ["Focus", "AI · ML · Computer Vision"],
      ["Also into", "Distributed systems, scientific tooling"],
    ],
  },

  /* ---------------------------------------------------------------
     PROJECTS — curated from github.com/Dev-Dhanush-hub.
     category: one of the keys in projectFilters below.
     image: a key from assets/media.js (optional).
     --------------------------------------------------------------- */
  projectFilters: [
    ["all", "All"],
    ["ml", "AI / ML"],
    ["vision", "Computer Vision"],
    ["systems", "Systems"],
    ["software", "Software"],
  ],

  projects: [
    {
      id: "specview",
      title: "SpecView",
      subtitle: "MR spectroscopy average inspector",
      featured: true,
      categories: ["software"],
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
      subtitle: "CSE 6367 · Computer Vision final project",
      featured: true,
      categories: ["vision"],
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
     TIMELINE — newest first. type: education | project | hackathon | work
     Add internships/roles here (type: "work") as you confirm them.
     --------------------------------------------------------------- */
  timeline: [
    { date: "2026 · Nov", type: "project", title: "SpecView", org: "Solo build", text: "Desktop tool for quality-checking MR spectroscopy averages and saving their mean as DICOM." },
    { date: "2026 · Mar", type: "project", title: "Targeted DCGAN", org: "Machine Learning", text: "Adversarial network trained to generate a single MNIST digit class." },
    { date: "2025 · Oct", type: "project", title: "Pixie — ResNet18 on CIFAR-10", org: "with Ashwin Athappan", text: "From-scratch residual network benchmarked against a CNN baseline." },
    { date: "2025 · May", type: "project", title: "Stereo 3D Reconstruction", org: "CSE 6367 · UTA", text: "Classical stereo pipeline from image pair to point cloud." },
    { date: "2025 · Apr", type: "hackathon", title: "EDA Patrol Datathon", org: "Team “Gawkers”", text: "Exploratory data analysis notebook and written report.", link: "https://github.com/Dev-Dhanush-hub/EDA-Patrol---Datathon" },
    { date: "2025 · Apr", type: "project", title: "Raft & Two-Phase Commit", org: "CSE 5306 · UTA", text: "Consensus and atomic-commit protocols over gRPC in Docker." },
    { date: "2024 · Oct", type: "hackathon", title: "HackUTA 2024", org: "Team build", text: "Full-stack hackathon app: Next.js + TypeScript front end, Express + MongoDB API.", link: "https://github.com/Dev-Dhanush-hub/hackuta-2024" },
    { date: "Current", type: "education", title: "M.S. Computer Science", org: "University of Texas at Arlington", text: "Coursework spanning computer vision, machine learning and distributed systems." },
  ],

  /* ---------------------------------------------------------------
     STACK — only tools that appear in the projects above.
     --------------------------------------------------------------- */
  stack: [
    { group: "Languages", code: "LANG", items: ["Python", "JavaScript", "TypeScript"] },
    { group: "Machine Learning", code: "ML", items: ["PyTorch", "TensorFlow", "Keras", "scikit-learn", "NumPy"] },
    { group: "Vision & Imaging", code: "CV", items: ["OpenCV", "Open3D", "pydicom", "Plotly", "Matplotlib", "seaborn"] },
    { group: "Systems & Backend", code: "SYS", items: ["gRPC", "Protocol Buffers", "Docker", "Docker Compose", "Node.js", "Express", "MongoDB"] },
    { group: "Apps & Interfaces", code: "UI", items: ["PySide6 / Qt", "pyqtgraph", "PyInstaller", "React", "Next.js"] },
    { group: "Workflow", code: "OPS", items: ["Git", "GitHub", "Jupyter", "VS Code"] },
  ],

  /* ---------------------------------------------------------------
     BEYOND THE CODE — photo: a key from assets/media.js (optional),
     e.g. "motorsport/rally-01". Without one, a drawn visual is used.
     --------------------------------------------------------------- */
  interests: [
    { id: "space", code: "01", title: "Space", tag: "ORBIT", text: "Launches, astronomy and the engineering it takes to put hardware somewhere nothing can be fixed by hand.", photo: null },
    { id: "motorsport", code: "02", title: "Motorsport", tag: "STAGE", text: "JDM, rally and touge. Machines tuned to the limit, and the telemetry that tells you where the limit is.", photo: null },
    { id: "basketball", code: "03", title: "Basketball", tag: "COURT", text: "Reading the floor, trusting teammates, and competing every possession.", photo: null },
    { id: "train", code: "04", title: "Run / Train", tag: "SPLIT", text: "Running and lifting: consistent reps, honest logs, slow compounding progress.", photo: null },
  ],

  // Other public repos, listed small so the curated set stays focused.
  alsoOnGithub: [
    { name: "OXSA (fork)", note: "MATLAB toolbox for MR spectroscopy analysis", url: "https://github.com/Dev-Dhanush-hub/OXSA" },
    { name: "ML", note: "Machine-learning coursework & presentation", url: "https://github.com/Dev-Dhanush-hub/ML" },
  ],
};
