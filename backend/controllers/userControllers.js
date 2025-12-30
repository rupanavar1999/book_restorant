import jwt from 'jsonwebtoken'
import crypto from 'crypto'

// In-memory store for reset tokens (use database in production)
const resetTokens = new Map()

const adminLogin = async (req, res) => {
    // res.json({ success: true, message: "Login admin sucessfull" })
    try {
        const { email, password } = req.body
        if (email === process.env.ADMIN_EMAIL && password === process.env.ADMIN_PASSWORD) {
            const token = jwt.sign({key: email + password}, process.env.JWT_SECRET, {expiresIn:'7d'})
           
            res.json({success : true , token, message : "Login Sucessfully"})
        }
        else {
            res.json({ success: false, message : 'Invalid Login Details' })
        }
    }

    catch (error) {
        console.log(error);
        res.json({success:false, message: error.message })
    }
}

const forgotPassword = async (req, res) => {
    try {
        const { email } = req.body

        // Verify that the email matches admin email
        if (email !== process.env.ADMIN_EMAIL) {
            return res.json({ 
                success: false, 
                message: 'If this email exists, a password reset link will be sent.' 
            })
        }

        // Generate reset token
        const resetToken = crypto.randomBytes(32).toString('hex')
        const expiresAt = Date.now() + 15 * 60 * 1000 // 15 minutes

        // Store reset token
        resetTokens.set(resetToken, {
            email: email,
            expiresAt: expiresAt
        })

        // Clean up expired tokens periodically
        for (const [token, data] of resetTokens.entries()) {
            if (data.expiresAt < Date.now()) {
                resetTokens.delete(token)
            }
        }

        // In production, send email with reset link
        // For now, we'll return the token (in production, send via email)
        console.log(`Reset token for ${email}: ${resetToken}`)

        res.json({ 
            success: true, 
            message: 'If this email exists, a password reset link has been sent.',
            resetToken: resetToken // In production, remove this and send via email
        })

    } catch (error) {
        console.log(error);
        res.json({ success: false, message: error.message })
    }
}

const resetPassword = async (req, res) => {
    try {
        const { resetToken, newPassword } = req.body

        if (!resetToken || !newPassword) {
            return res.json({ 
                success: false, 
                message: 'Reset token and new password are required.' 
            })
        }

        if (newPassword.length < 6) {
            return res.json({ 
                success: false, 
                message: 'Password must be at least 6 characters long.' 
            })
        }

        // Verify reset token
        const tokenData = resetTokens.get(resetToken)

        if (!tokenData) {
            return res.json({ 
                success: false, 
                message: 'Invalid or expired reset token.' 
            })
        }

        if (tokenData.expiresAt < Date.now()) {
            resetTokens.delete(resetToken)
            return res.json({ 
                success: false, 
                message: 'Reset token has expired. Please request a new one.' 
            })
        }

        // Verify email matches admin email
        if (tokenData.email !== process.env.ADMIN_EMAIL) {
            return res.json({ 
                success: false, 
                message: 'Invalid reset token.' 
            })
        }

        // Delete used token
        resetTokens.delete(resetToken)

        // In production, update password in database or environment variable
        // For now, we'll return success but note that you need to update ADMIN_PASSWORD manually
        // or implement a proper password update mechanism
        res.json({ 
            success: true, 
            message: 'Password reset successful. Please update ADMIN_PASSWORD in your environment variables and restart the server.' 
        })

        console.log(`Password reset requested for: ${tokenData.email}`)
        console.log(`New password: ${newPassword}`)
        console.log(`IMPORTANT: Update ADMIN_PASSWORD in .env file to: ${newPassword}`)

    } catch (error) {
        console.log(error);
        res.json({ success: false, message: error.message })
    }
}

export { adminLogin, forgotPassword, resetPassword }