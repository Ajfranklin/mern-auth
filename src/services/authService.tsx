import apiClient from "./apiClient";

type registerData = {
    name: string,
    email: string,
    password: string
}

type commonResponse = {
    success: boolean,
    message: string
}

type loginData = {
    email: string,
    password: string
}

type verifyData = {
    verificationToken: string
}

export const registerUser = async (data: registerData): Promise<commonResponse> => {
    const res = await apiClient.post<commonResponse>('auth/register', data)
    return res.data
}

export const login = async (data: loginData): Promise<commonResponse> => {
    const res = await apiClient.post<commonResponse>('auth/login', data)
    return res.data
}

export const verifyEmail = async (data: verifyData): Promise<commonResponse> => {
    const res = await apiClient.post<commonResponse>('auth/verify-email', data)
    return res.data
}

export const resendVerification = async (data: verifyData): Promise<commonResponse> => {
    const res = await apiClient.post<commonResponse>('auth/resend-verification', data)
    return res.data
}

export const logout = async (): Promise<commonResponse> => {
    const res = await apiClient.get<commonResponse>('auth/logout')
    return res.data
}