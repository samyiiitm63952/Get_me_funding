"use server"

// Fetch user profile from DB by email
export const fetchuser = async (email) => {
    // TODO: Replace with actual DB call (e.g. mongoose User.findOne({ email }))
    // Returning a mock object for now
    return {
        name: "",
        email: email || "",
        username: "",
        profilepic: "",
        coverpic: "",
        razorpayid: "",
        razorpaysecret: "",
    }
}

// Update user profile in DB
export const updateProfile = async (data, email) => {
    // TODO: Replace with actual DB call (e.g. mongoose User.findOneAndUpdate({ email }, data))
    console.log("updateProfile called with:", data, email)
    return { success: true }
}
