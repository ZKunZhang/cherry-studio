export const ipcApi = {
  request: async (method: string, { url }: { url: string }) => {
    if (method !== "skill.subscription.add") throw Error("Unexpected IPC");
    if (url === "reject/repo") throw Error("simulated failure");
    return { id: "feed" };
  },
};
