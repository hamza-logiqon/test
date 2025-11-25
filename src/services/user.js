import api from '../store/api/api';

export const getUserProfile = () => {
  return api.get("/profile");
};
export const updateUserProfile = async (formData) => {
  return await api.put(`/update-profile`, formData, {
    headers: { "Content-Type": "multipart/form-data" },
    withCredentials: true,
  });
};