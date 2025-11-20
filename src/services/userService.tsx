import apiClient from "./apiClient";

type userResponse = {
    name: string,
    email: string
}

export const fetchUser = async (): Promise<userResponse> => {
    const res = await apiClient.get<userResponse>('user/details')
    return res.data
}