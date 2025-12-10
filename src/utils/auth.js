export const saveUserToLocalStorage = (userData) => {
  try {
    localStorage.setItem('user', JSON.stringify(userData))
    return true
  } catch (error) {
    console.error('Error saving user to localStorage:', error)
    return false
  }
}

export const getUserFromLocalStorage = () => {
  try {
    const user = localStorage.getItem('user')
    return user ? JSON.parse(user) : null
  } catch (error) {
    console.error('Error getting user from localStorage:', error)
    return null
  }
}

export const removeUserFromLocalStorage = () => {
  try {
    localStorage.removeItem('user')
    return true
  } catch (error) {
    console.error('Error removing user from localStorage:', error)
    return false
  }
}

export const isUserLoggedIn = () => {
  const user = getUserFromLocalStorage()
  return user !== null
}



