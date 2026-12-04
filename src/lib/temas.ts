import type { TemaId } from "./tipos";

export const TEMAS: Record<TemaId, { nome: string; vars: Record<string, string> }> = {
  "dark-gold": {
    nome: "Escuro dourado",
    vars: {
      "--app-bg": "#0a0b0f", "--paper": "#12141a", "--paper-2": "#171a22",
      "--ink": "#eee9dc", "--ink-dim": "#9a9689", "--accent": "#d9a94a",
      "--accent-2": "#7075f0", "--border-soft": "rgba(238,233,220,0.1)", "--on-accent": "#0a0b0f",
    },
  },
  "dark-indigo": {
    nome: "Escuro índigo",
    vars: {
      "--app-bg": "#08080f", "--paper": "#10121c", "--paper-2": "#161927",
      "--ink": "#ece9fc", "--ink-dim": "#9995c0", "--accent": "#7075f0",
      "--accent-2": "#d9a94a", "--border-soft": "rgba(236,233,252,0.1)", "--on-accent": "#ffffff",
    },
  },
  "light-editorial": {
    nome: "Claro editorial",
    vars: {
      "--app-bg": "#f4f1ea", "--paper": "#ffffff", "--paper-2": "#f8f5ee",
      "--ink": "#17150f", "--ink-dim": "#6b6555", "--accent": "#a9741c",
      "--accent-2": "#3b3f9e", "--border-soft": "rgba(23,21,15,0.12)", "--on-accent": "#ffffff",
    },
  },
  "light-emerald": {
    nome: "Claro esmeralda",
    vars: {
      "--app-bg": "#eef4f1", "--paper": "#ffffff", "--paper-2": "#f3f8f5",
      "--ink": "#0f1a15", "--ink-dim": "#5b6b63", "--accent": "#0f8a5f",
      "--accent-2": "#b8860b", "--border-soft": "rgba(15,26,21,0.12)", "--on-accent": "#ffffff",
    },
  },
};

export const varsDoTema = (id: TemaId) => TEMAS[id].vars as React.CSSProperties;
