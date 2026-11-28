
import jwt from 'jsonwebtoken'

import {
    getAuthUser,
    saveRefreshToken,
    getRefreshToken,
    deleteRefreshToken
} from '../databases/auth.js'

const ACCESS_TOKEN_EXPIRES = '15m'
const REFRESH_TOKEN_EXPIRES = '7d'

const generateAccessToken = (username) => {
    return jwt.sign(
        { sub: username, type: 'access' },
        process.env.JWT_ACCESS_SECRET,
        {
            expiresIn: ACCESS_TOKEN_EXPIRES
        }
    )
}

const generateRefreshToken = (username) => {
    return jwt.sign(
        { sub: username, type: 'refresh' },
        process.env.JWT_REFRESH_SECRET,
        {
            expiresIn: REFRESH_TOKEN_EXPIRES
        }
    )
}

export function doLogin(username, password) {
    const user = getAuthUser(username)

    if (!user || user.password !== password) {
        return null
    }

    const accessToken = generateAccessToken(username)
    const refreshToken = generateRefreshToken(username)

    // Save refresh token
    saveRefreshToken(username, refreshToken)

    return {
        user: username,
        access_token: accessToken,
        refresh_token: refreshToken,
        token_type: 'Bearer',
        expires_in: 900
    }
}

export const refreshAccessToken = (refreshToken) => {
    try {
        const payload = jwt.verify(
            refreshToken,
            process.env.JWT_REFRESH_SECRET
        )

        if (payload.type !== 'refresh') {
            return null
        }

        const user = getAuthUser(payload.sub)
        const savedToken = getRefreshToken(payload.sub)

        if (!user || !savedToken || savedToken.token !== refreshToken) {
            return null
        }

        const accessToken = generateAccessToken(payload.sub)

        return {
            access_token: accessToken,
            token_type: 'Bearer',
            expires_in: 900
        }

    } catch (err) {
        return null
    }
}

// Logout and invalidate refresh token
export const doLogout = (refreshToken) => {
    try {
        const payload = jwt.verify(
            refreshToken,
            process.env.JWT_REFRESH_SECRET
        )

        if (payload.type !== 'refresh') {
            return false
        }

        const savedToken = getRefreshToken(payload.sub)

        if (!savedToken || savedToken.token !== refreshToken) {
            return false
        }

        deleteRefreshToken(payload.sub)

        return true

    } catch (err) {
        return false
    }
}
