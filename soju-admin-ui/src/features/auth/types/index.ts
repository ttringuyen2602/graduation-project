export interface SignUpInterface {
  success: boolean
  message: string
  data: string
}

export interface SignInInterface {
  data: {
    accessToken: string
    refreshToken: string
  }
  message: string
  success: boolean
}
