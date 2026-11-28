
import jwt from 'jsonwebtoken'

const verifyToken = (req, res, next) => {

    // Get authorization header
    const authHeader = req.headers.authorization

    if (!authHeader) {
        return res.status(401).json({
            message: 'Access token is required'
        })
    }

    // Get token from Bearer token
    const token = authHeader.split(' ')[1]

    if (!token) {
        return res.status(401).json({
            message: 'Invalid authorization format'
        })
    }

    try {
        const payload = jwt.verify(
            token,
            process.env.JWT_ACCESS_SECRET
        )

        if (payload.type !== 'access') {
            return res.status(401).json({
                message: 'Invalid access token'
            })
        }

        // Store username in request
        req.user = payload.sub

        // Continue to next middleware or route
        next()

    } catch (err) {
        return res.status(401).json({
            message: 'Invalid or expired access token'
        })
    }
}

export default verifyToken
