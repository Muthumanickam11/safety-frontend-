import apiClient from "../api-client"

export const contentApi = {
  generateBlog: async (data: any) => {
    const response = await apiClient.post("/generate-blog", data)
    return response.data
  },
  generateSocial: async (data: any) => {
    const response = await apiClient.post("/generate-social", data)
    return response.data
  },
  generateImage: async (data: any) => {
    const response = await apiClient.post("/generate-image", data)
    return response.data
  },
  saveBlog: async (data: any) => {
    const response = await apiClient.post("/save-blog", data)
    return response.data
  },
  schedule: async (data: any) => {
    const response = await apiClient.post("/schedule", data)
    return response.data
  },
  getHistory: async () => {
    const response = await apiClient.get("/history")
    return response.data
  },
}
