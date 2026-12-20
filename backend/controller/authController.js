import generateTokenAndSetCookie from "../utilis/generateToken.js";

export const adminLogin = async (req, res) => {
    const { email, password } = req.body;
    try {
        if (!email || !password) {
            return res.status(400).json({ error: "Email and Password are required" });
        }

        if (email === process.env.ADMIN_EMAIL && password === process.env.ADMIN_PASSWORD) {
            const token = await generateTokenAndSetCookie("admin", res);
            return res.status(200).json({ message: "Login successful", token });
        } else {
            return res.status(401).json({ error: "Invalid credentials" });
        }
    }
    catch (error) {
        console.log("Error in adminLogin controller", error.message);
        return res.status(500).json({ error: "Internal server error" });
    }

}

export const logout = (req, res) => {
    try {

        res.cookie("admin_jwt", "", { maxAge: 0 });
        res.status(200).json({

            message: "Logged out successfully!"
        });

    } catch (error) {
        console.log("Error in logout controller", error.message)
        res.status(500).json({
            error: "Internal server error"
        });
    }

}