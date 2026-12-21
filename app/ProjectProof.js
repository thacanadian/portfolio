import {transferTrace} from './TransferTraceStudy';

export const proof = [
  transferTrace,
  {
    cover: "/projects/apex.png",
    id: "apex-aircraft-care", name: "Apex Aircraft Care", tool: "AeroDetail OS",
    status: "Live business", outcome: "Used the internal tool for 2 completed detailing jobs.",
    choice: "Python, JavaScript and SQLite keep quoting and job records in a local workspace.",
    image: "/projects/aero-dashboard.webp", alt: "AeroDetail OS operations dashboard",
    repo: "https://github.com/thacanadian/AeroDetail-OS",
    steps: [
      ["Review prospects", "Review the lead queue and move a qualified prospect through the CRM pipeline."],
      ["Prepare a quote", "Build a proposal from the service details and prepare it for the client."],
      ["Track the job", "Record job progress and quality checks in the operations workspace."]
    ]
  },
  {
    cover: "/projects/formforge.png",
    id: "formforge", name: "FormForge", tool: "Fitness workspace",
    status: "In beta", outcome: "Tested with 20+ beta users.",
    choice: "A Go backend supports the fitness workspace, with local-first storage and an optional AI coach.",
    image: "/projects/formforge-dashboard.webp", alt: "FormForge fitness dashboard",
    repo: "https://github.com/thacanadian/Formforge",
    steps: [
      ["Log activity", "Track workouts and nutrition in the workspace."],
      ["Check in", "Review the previous week, how you feel and your next focus."],
      ["Plan ahead", "Use the check-in to inform the next training and nutrition plan."]
    ]
  },
  {
    cover: "/projects/leadsai.png",
    id: "leadsai", name: "LeadsAI", tool: "Prospecting workspace",
    status: "In beta", outcome: "Sourced 2,000+ business leads; used by 3 people.",
    choice: "React Native and Electron clients share a Node.js API and SQLite storage.",
    repo: "https://github.com/thacanadian/LeadsAI",
    steps: [
      ["Discover", "Search for businesses matching a target market."],
      ["Review", "Inspect contact details, enrichment and duplicate indicators."],
      ["Follow up", "Prepare outreach drafts and track progress in the sales pipeline."]
    ]
  },
  {
    cover: "/projects/casper.png",
    id: "casper", name: "CASPER", tool: "Android assistant",
    status: "In development", outcome: "Personally tested Gmail sending, document creation and Monday item creation.",
    choice: "Android permissions and a separate risk policy keep confirmation decisions outside the model.",
    repo: "https://github.com/thacanadian/casper",
    steps: [
      ["Ask", "Give the Android assistant a task by voice or text."],
      ["Review", "For gated external actions, review the pending action before confirming."],
      ["Execute", "The integration performs the approved action and records activity. GitHub access and cross-chat recall still need testing."]
    ]
  }
];
