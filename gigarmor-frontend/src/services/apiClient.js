export const apiClient = {
  get: async (url) => Promise.resolve({ data: { url, ok: true } }),
  post: async (url, body) => Promise.resolve({ data: { url, body, ok: true } })
};
