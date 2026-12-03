export type Tool = { key: string; name: string; icon: string };

const t = (key: string, name: string): Tool => ({ key, name, icon: `/tools/${key}.webp` });

export const tools = {
  photoshop: t("photoshop", "Photoshop"),
  illustrator: t("illustrator", "Illustrator"),
  figma: t("figma", "Figma"),
  canva: t("canva", "Canva"),
  clipstudio: t("clipstudio", "Clip Studio Paint"),
  premiere: t("premiere", "Premiere Pro"),
  aftereffects: t("aftereffects", "After Effects"),
  davinci: t("davinci", "DaVinci Resolve"),
  blender: t("blender", "Blender"),
  unity: t("unity", "Unity"),
  vscode: t("vscode", "VS Code"),
};

export const allTools: Tool[] = Object.values(tools);
