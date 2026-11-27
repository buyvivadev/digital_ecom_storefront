// true when an API/service error means the login is no longer valid
export const isSessionExpired = (error) => /session expired|unauthorized|401/i.test(String(error || ''))
