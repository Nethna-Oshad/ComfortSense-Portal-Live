export const site = {
  name: "ComfortSense",
  tag: "Final Year Research Project • 2026",
  tagline: "IoT-Based Micro-Climate and Study-Comfort Indexing for Academic Spaces",
  description:
    "A privacy-preserving edge-to-cloud IoT system combining thermal occupancy sensing, room-adaptive acoustic classification, and predictive CO₂ forecasting to deliver real-time study-comfort guidance for students and lecturers.",
  logo: "/images/brand/logo.jpeg",
  email: "it23347908@my.sliit.lk",
  address: "Faculty of Computing, Sri Lanka Institute of Information Technology (SLIIT), Malabe, Sri Lanka",
  phone: "+94 70 000 0000",
  stats: [
    { value: "4", label: "Team Members" },
    { value: "2", label: "Supervisors" },
    { value: "3-Tier", label: "IoT Architecture" },
    { value: "0–100%", label: "Comfort Index" },
  ],
};

export const domain = [
  {
    title: "Literature Survey",
    text: "Indoor environmental quality (IEQ)—especially CO₂ accumulation, thermal conditions, and classroom acoustics—directly impacts student focus and decision-making. Prior systems either rely on reactive BMS thresholds, privacy-invasive cameras, or isolated single-domain sensors without spatial context.",
  },
  {
    title: "Research Gap",
    text: "Existing smart-campus solutions count occupancy without seating geometry, classify sound without adapting to each room's ambient baseline, forecast CO₂ without actionable lead times, and rarely fuse three or more IEQ parameters into one unified index.",
  },
  {
    title: "Research Problem",
    text: "Uneven student seating creates localized micro-climates and CO₂ pockets inside lecture halls and libraries that wall-mounted sensors miss, while cameras violate privacy standards under Sri Lanka's Personal Data Protection Act No. 9 of 2022.",
  },
  {
    title: "Main Objective",
    text: "Design and evaluate ComfortSense—a privacy-preserving, predictive edge-to-cloud IoT platform that fuses thermal occupancy, room-adaptive acoustics, and CO₂ forecasting into a unified 0–100% Study-Comfort Index.",
  },
  {
    title: "Sub Objectives",
    text: "Build edge nodes with Stationary Human Isolation (SHIA) for seated occupancy and layout detection; implement room-adaptive MFCC acoustic classification; forecast CO₂ with Time-to-Threshold alerts and SHAP explanations; and deliver student and lecturer mobile dashboards.",
  },
  {
    title: "Methodology",
    text: "Following Design Science Research, ESP32-S3/ESP32 edge nodes (MLX90640, INMP441, SCD40) extract anonymized features on-device and stream via MQTT to a FastAPI and PostgreSQL cloud backend running XGBoost, SHAP, and Random Forest/KNN fusion models.",
  },
];

export const tools = [
  {
    group: "Edge Hardware & IoT",
    items: ["ESP32-S3", "ESP32", "MLX90640 Thermal Array", "INMP441 I2S Mic", "SCD40 NDIR CO₂", "MQTT (ISO/IEC 20922)"],
  },
  {
    group: "Machine Learning & XAI",
    items: ["Python", "XGBoost", "SHAP", "Random Forest", "k-NN Fusion", "SHIA Algorithm", "MFCC & ZCR"],
  },
  {
    group: "Cloud & Backend",
    items: ["FastAPI", "PostgreSQL", "Time-Series Sync", "REST APIs (HTTPS)", "Privacy-by-Design"],
  },
  {
    group: "Mobile & Web Interfaces",
    items: ["Flutter / React Native", "Next.js", "TypeScript", "Tailwind CSS", "WCAG 2.1 AA"],
  },
];

export type Status = "Pending" | "In progress" | "Completed";

export const milestones: {
  title: string;
  desc: string;
  date: string;
  marks: string;
  status: Status;
}[] = [
  {
    title: "Project Proposal",
    desc: "Initial research pitch, problem statement, literature review, and system architecture approval.",
    date: "Sep 2026",
    marks: "10%",
    status: "Completed",
  },
  {
    title: "Progress Presentation 1",
    desc: "Hardware prototyping, edge feature extraction verification, and initial data collection progress.",
    date: "Oct 2026",
    marks: "15%",
    status: "Completed",
  },
  {
    title: "Progress Presentation 2",
    desc: "Predictive ML integration, Study-Comfort Index fusion engine, and mobile application evaluation.",
    date: "Mar 2027",
    marks: "15%",
    status: "In progress",
  },
  {
    title: "Final Assessment",
    desc: "End-to-end live system evaluation, final research paper, and complete documentation submission.",
    date: "May 2027",
    marks: "40%",
    status: "Pending",
  },
  {
    title: "Final Viva",
    desc: "Oral defense of the completed ComfortSense research project before the evaluation panel.",
    date: "June 2027",
    marks: "20%",
    status: "Pending",
  },
];

export interface DownloadItem {
  title: string;
  desc: string;
  href: string;
  fileName: string;
  available: boolean;
  tag?: string;
}

/* INDIVIDUAL MEMBER PROPOSALS (4 MEMBERS) */
export const individualProposals: DownloadItem[] = [
  {
    title: "Chiranjeewa Peellawatta",
    tag: "IT23347908",
    desc: "Individual Project Proposal — Component design, methodology, and implementation plan.",
    href: "/docs/proposal/IT23347908.pdf",
    fileName: "ComfortSense-Proposal-IT23347908.pdf",
    available: true,
  },
  {
    title: "Sihara Edirisinghe",
    tag: "IT23416512",
    desc: "Individual Project Proposal — Component design, methodology, and implementation plan.",
    href: "/docs/proposal/IT23416512.pdf",
    fileName: "ComfortSense-Proposal-IT23416512.pdf",
    available: true,
  },
  {
    title: "Vinuja Mahakumbura",
    tag: "IT23321472",
    desc: "Individual Project Proposal — Component design, methodology, and implementation plan.",
    href: "/docs/proposal/IT23321472.pdf",
    fileName: "ComfortSense-Proposal-IT23321472.pdf",
    available: true,
  },
  {
    title: "Nethna Oshad",
    tag: "IT23387430",
    desc: "Individual Project Proposal — Component design, methodology, and implementation plan.",
    href: "/docs/proposal/IT23387430.pdf",
    fileName: "ComfortSense-Proposal-IT23387430.pdf",
    available: true,
  },
];

/* GROUP DOCUMENTS (WITH RESERVED UPLOAD SLOTS) */
export const documents: DownloadItem[] = [
  {
    title: "Project Charter",
    desc: "Initial scope, objectives, timeline, and stakeholder plan.",
    href: "/docs/project-charter.pdf",
    fileName: "ComfortSense-Project-Charter.pdf",
    available: true,
  },
  {
    title: "Checklist Documents",
    desc: "Assessment submission forms, progress logs, and verification checklists.",
    href: "/docs/checklist-documents.pdf",
    fileName: "ComfortSense-Checklist-Documents.pdf",
    available: false, // Change to true once uploaded
  },
  {
    title: "Research Paper",
    desc: "IEEE-format conference/journal paper presenting ComfortSense architecture and results.",
    href: "/docs/research-paper.pdf",
    fileName: "ComfortSense-Research-Paper.pdf",
    available: false, // Change to true once uploaded
  },
  {
    title: "Final Report",
    desc: "Complete research dissertation, test results, and system documentation.",
    href: "/docs/final-report.pdf",
    fileName: "ComfortSense-Final-Report.pdf",
    available: false, // Change to true once uploaded
  },
];

/* PRESENTATIONS (PP1 READY, PP2 & FINAL RESERVED FOR UPLOAD) */
export const presentations: DownloadItem[] = [
  {
    title: "Proposal Presentation",
    desc: "Problem framing, research objectives, and three-tier IoT design.",
    href: "/slides/proposal-slides.pdf",
    fileName: "ComfortSense-Proposal-Slides.pdf",
    available: true,
  },
  {
    title: "Progress Presentation 1",
    desc: "Sensor node setup, SHIA thermal pipeline, and initial testing.",
    href: "/slides/pp1-slides.pdf",
    fileName: "ComfortSense-PP1-Slides.pdf",
    available: true,
  },
  {
    title: "Progress Presentation 2",
    desc: "Acoustic calibration, XGBoost CO₂ forecasting, and mobile prototype.",
    href: "/slides/pp2-slides.pdf",
    fileName: "ComfortSense-PP2-Slides.pdf",
    available: false, // Change to true once uploaded
  },
  {
    title: "Final Presentation",
    desc: "Integrated system demo, evaluation metrics, and research outcomes.",
    href: "/slides/final-slides.pdf",
    fileName: "ComfortSense-Final-Slides.pdf",
    available: false, // Change to true once uploaded
  },
];

export const gallery = [
  { src: "/images/gallery/gallery-1.jpg", caption: "Edge Sensor Node Prototyping" },
  { src: "/images/gallery/gallery-2.jpg", caption: "Lecture Hall Sensor Installation" },
  { src: "/images/gallery/gallery-3.jpg", caption: "ComfortSense Mobile Dashboard Testing" },
  { src: "/images/gallery/gallery-4.jpg", caption: "Thermal Occupancy Array Calibration" },
  { src: "/images/gallery/gallery-5.jpg", caption: "Acoustic Baseline Field Measurement" },
  { src: "/images/gallery/gallery-6.jpg", caption: "Team Review & System Integration" },
];

export interface TeamMember {
  name: string;
  role: string;
  bio: string;
  email: string;
  photo: string;
}

export const team: TeamMember[] = [
  {
    name: "Chiranjeewa Peellawatta",
    role: "Research Team Member",
    bio: "Undergraduate, Faculty of Computing, Sri Lanka Institute of Information Technology (SLIIT), Malabe, Sri Lanka.",
    email: "it23347908@my.sliit.lk",
    photo: "/images/team/chiranjeewa.jpeg",
  },
  {
    name: "Sihara Edirisinghe",
    role: "Research Team Member",
    bio: "Undergraduate, Faculty of Computing, Sri Lanka Institute of Information Technology (SLIIT), Malabe, Sri Lanka.",
    email: "it23416512@my.sliit.lk",
    photo: "/images/team/sihara.jpeg",
  },
  {
    name: "Vinuja Mahakumbura",
    role: "Research Team Member",
    bio: "Undergraduate, Faculty of Computing, Sri Lanka Institute of Information Technology (SLIIT), Malabe, Sri Lanka.",
    email: "it23321472@my.sliit.lk",
    photo: "/images/team/vinuja.jpeg",
  },
  {
    name: "Nethna Oshad",
    role: "Research Team Member",
    bio: "Undergraduate, Faculty of Computing, Sri Lanka Institute of Information Technology (SLIIT), Malabe, Sri Lanka.",
    email: "it23387430@my.sliit.lk",
    photo: "/images/team/nethna.jpg",
  },
  {
    name: "Uthpala Samarakoon",
    role: "Supervisor",
    bio: "Faculty of Computing, Sri Lanka Institute of Information Technology (SLIIT), Malabe, Sri Lanka.",
    email: "uthpala.s@sliit.lk",
    photo: "/images/team/supervisor.jpeg",
  },
  {
    name: "Dinithi Pandithage",
    role: "Co-Supervisor",
    bio: "Faculty of Computing, Sri Lanka Institute of Information Technology (SLIIT), Malabe, Sri Lanka.",
    email: "dinithi.p@sliit.lk",
    photo: "/images/team/co-supervisor.jpeg",
  },
];