
import express from 'express'
import loginLimiter from '../middleware/rateLimiter.js'

import {
    doLogin,
    refreshAccessToken,
    doLogout
} from '../services/auth.js'

const router = express.Router()

// Cookie settings
const cookieOptions = {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    maxAge: 7 * 24 * 60 * 60 * 1000,
    path: '/auth'
}

// Login
router.post('/login', loginLimiter, (req, res) => {

    const { username, password } = req.body

    if (!username || !password) {
        return res.status(400).json({
            error: 'Username and password are required'
        })
    }

    const result = doLogin(username, password)

    if (!result) {
        return res.status(401).json({
            error: 'Invalid credentials'
        })
    }

    const { refresh_token, ...response } = result

    return res
        .cookie('refresh_token', refresh_token, cookieOptions)
        .status(200)
        .json(response)
})

// Refresh access token
router.post('/refresh', (req, res) => {

    const refreshToken = req.cookies?.refresh_token

    if (!refreshToken) {
        return res.status(401).json({
            error: 'Refresh token is missing'
        })
    }

    const result = refreshAccessToken(refreshToken)

    if (!result) {
        return res.status(401).json({
            error: 'Invalid or expired refresh token'
        })
    }

    return res.status(200).json(result)
})

// Logout
router.post('/logout', (req, res) => {

    const refreshToken = req.cookies?.refresh_token

    if (refreshToken) {
        doLogout(refreshToken)
    }

    res.clearCookie('refresh_token', cookieOptions)

    return res.status(200).json({
        message: 'Logged out successfully'
    })
})

export default router
