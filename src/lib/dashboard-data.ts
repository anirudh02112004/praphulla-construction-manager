export type DemonstrationProject = {
  name: string;
  status: "In progress" | "Planning" | "On hold";
  received: number;
  expenses: number;
  outstanding: number;
  progress: number;
};

export type DemonstrationTransaction = {
  date: string;
  description: string;
  category: string;
  project: string;
  paymentMode: string;
  amount: number;
  direction: "credit" | "debit";
};

export const demonstrationProjects: DemonstrationProject[] = [
  {
    name: "Railway Project A",
    status: "In progress",
    received: 2480000,
    expenses: 1243500,
    outstanding: 820000,
    progress: 68,
  },
  {
    name: "Railway Project B",
    status: "Planning",
    received: 1165000,
    expenses: 478200,
    outstanding: 390000,
    progress: 34,
  },
  {
    name: "Railway Project C",
    status: "On hold",
    received: 875000,
    expenses: 612400,
    outstanding: 245000,
    progress: 51,
  },
];

export const demonstrationTransactions: DemonstrationTransaction[] = [
  {
    date: "22 Dec 2026",
    description: "Mobilisation advance",
    category: "Project receipt",
    project: "Railway Project A",
    paymentMode: "Bank transfer",
    amount: 450000,
    direction: "credit",
  },
  {
    date: "20 Dec 2026",
    description: "Cement supply — batch 04",
    category: "Materials",
    project: "Railway Project B",
    paymentMode: "Bank transfer",
    amount: 186500,
    direction: "debit",
  },
  {
    date: "18 Dec 2026",
    description: "Site equipment hire",
    category: "Equipment",
    project: "Railway Project A",
    paymentMode: "Cash",
    amount: 24500,
    direction: "debit",
  },
  {
    date: "16 Dec 2026",
    description: "Interim bill payment",
    category: "Project receipt",
    project: "Railway Project C",
    paymentMode: "Bank transfer",
    amount: 325000,
    direction: "credit",
  },
  {
    date: "14 Dec 2026",
    description: "Site team wages",
    category: "Labour",
    project: "Railway Project A",
    paymentMode: "Cash",
    amount: 78500,
    direction: "debit",
  },
];
