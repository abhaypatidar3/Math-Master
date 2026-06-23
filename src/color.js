export const colors = {
  pinkOrchid: "#CDB4DB",
  pastelPetal: "#FFC8DD",
  blushPop: "#FFAFCC",
  icyBlue: "#BDE0FE",
  skyBlue: "#A2D2FF",

  pinkOrchidLight: "#e0d0e8",
  pinkOrchidDark: "#a88fb8",
  pastelPetalLight: "#ffe0ec",
  pastelPetalDark: "#e6a4b8",
  blushPopLight: "#ffd0e0",
  blushPopDark: "#e08da8",
  icyBlueLight: "#d8edfe",
  icyBlueDark: "#8bbde6",
  skyBlueLight: "#c8e4ff",
  skyBlueDark: "#7ab4e0",

  bgPrimary: "#0f0e1a",
  bgSecondary: "#1a1830",
  bgGradientStart: "#1a1130",
  bgGradientMid: "#151028",
  bgGradientEnd: "#0d0a1a",
  textPrimary: "#f0eef5",
  textSecondary: "#c0b8d0",
  textMuted: "#8880a0",
  success: "#4ade80",
  successBg: "rgba(74, 222, 128, 0.15)",
  error: "#f87171",
  errorBg: "rgba(248, 113, 113, 0.15)",
  warning: "#fbbf24",
  warningBg: "rgba(251, 191, 36, 0.15)",
  timeout: "#fb923c",
  timeoutBg: "rgba(251, 146, 60, 0.15)",
};

export const applyColorsToRoot = () => {
  const root = document.documentElement;
  Object.keys(colors).forEach((key) => {
    // Convert camelCase to kebab-case
    const cssVarName = "--" + key.replace(/([A-Z])/g, "-$1").toLowerCase();
    root.style.setProperty(cssVarName, colors[key]);
  });
};
