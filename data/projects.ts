import type { Project } from "@/types";

export const projects: Project[] = [
  {
    id: "taskflow",
    title: "TaskFlow",
    description:
      "Современный менеджер задач с фокусом на продуктивность: канбан-доски, дедлайны и удобный интерфейс.",
    tags: ["Next.js", "TypeScript", "PostgreSQL"],
    github: "https://github.com/AxsionTM/TaskFlow",
    demo: "https://task-flow-wheat-sigma.vercel.app/app",
    icon: "tasks",
    accent: "#a855f7",
    images: Array.from(
      { length: 12 },
      (_, i) => `/projects/taskflow/taskflow-${String(i + 1).padStart(2, "0")}.png`
    ),
  },
  {
    id: "nexora",
    title: "Nexora System",
    description:
      "Многофункциональная система с AI-ассистентом: Django-бэкенд, React-интерфейс и контейнеризация через Docker.",
    tags: ["Django", "React", "Docker"],
    icon: "system",
    accent: "#7c3aed",
  },
  {
    id: "wildberries-tracker",
    title: "Wildberries Tracker",
    description:
      "Отслеживание товаров и аналитика цен на Wildberries: FastAPI-сервис, сбор данных и Telegram-уведомления.",
    tags: ["Python", "FastAPI", "Telegram"],
    icon: "tracker",
    accent: "#c026d3",
  },
  {
    id: "telegram-crm-bot",
    title: "Telegram CRM Bot",
    description:
      "Умный бот для работы с клиентами: учёт обращений, статусы и удобная CRM-логика прямо в Telegram.",
    tags: ["Python", "aiogram", "API"],
    icon: "bot",
    accent: "#8b5cf6",
  },
];
