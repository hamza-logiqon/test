import api from '../store/api/api';

export const checkUsername = (username) => {
  return api.post(`/check-username?username=${username}`);
};
export const signup = (data) =>{
    return api.post('/register', data);
}
export const verifyOtp = (data) =>{
    return api.post('/verify-otp', data);
}
export const login = (data) =>{
    return api.post('/login', data);
}
export const forgotPassword = (data) =>{
    return api.post('/forgot-password', data);
}
export const resetPasswordOtp = (data) =>{
    return api.post('/forget-password-otp', data);
}

export const resetPassowrd = (data) =>{
    return api.post('/reset-password', data);
}
export const resendOtp = (data) =>{
    return api.post('/resend-register-otp', data);
}