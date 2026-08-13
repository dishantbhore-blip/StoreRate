import api from "./api";

export const getStores = async () => {
    const response = await api.get("/stores");
    return response.data;
};

export const getStoreById = async (id: number) => {
    const response = await api.get(`/stores/${id}`);
    return response.data;
};