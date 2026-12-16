export const useInvalidateCache = () => () => {},
  loggerService = { withContext: () => console },
  useOptionalExtensionsContext = () => null,
  PluginInstallReviewDialog = () => null,
  CliIcon = () => null,
  GeminiCli = () => null,
  Anthropic = () => null,
  useMcpServers = () => ({}),
  useInvalidateSkills = () => () => {},
  toast = {};
export const useSystemSkills = () => ({
  skills: [
    {
      id: "demo",
      name: "Cursor helper",
      description: "Local skill",
      directoryPath: "/skills/cursor-helper",
      status: "available",
      placements: [{ sourceName: "Cursor", directoryPath: "/skills/cursor-helper" }],
    },
  ],
  loading: false,
  importing: new Set(),
});
export const ipcApi = { request: async () => [] };
