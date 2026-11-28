
const authUsers = [
    { username: 'jk', password: 'sala' },
    { username: 'pl', password: 'pass' }
]

// Store active refresh tokens
const refreshTokens = []

export const getAuthUser = (username) => {
    return authUsers.find(u => u.username === username)
}

// Save refresh token
export const saveRefreshToken = (username, token) => {
    refreshTokens.push({
        username: username,
        token: token
    })
}

// Get refresh token
export const getRefreshToken = (username) => {
    return refreshTokens.find(t => t.username === username)
}

// Delete refresh token
export const deleteRefreshToken = (username) => {
    const index = refreshTokens.findIndex(
        t => t.username === username
    )

    if (index !== -1) {
        refreshTokens.splice(index, 1)
    }
}
