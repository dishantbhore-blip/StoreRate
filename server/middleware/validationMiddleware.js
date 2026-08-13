const validateRegistration = (req, res, next) => {
    const { name, email, password, address } = req.body;

    const errors = [];

    // Name validation
    if (!name || name.trim().length < 20 || name.trim().length > 60) {
        errors.push("Name must be between 20 and 60 characters");
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!email || !emailRegex.test(email.trim())) {
        errors.push("Please provide a valid email address");
    }

    // Address validation
    if (!address || address.trim().length > 400) {
        errors.push("Address must not exceed 400 characters");
    }

    // Password validation
    const passwordRegex =
        /^(?=.*[A-Z])(?=.*[^A-Za-z0-9]).{8,16}$/;

    if (!password || !passwordRegex.test(password)) {
        errors.push(
            "Password must be 8-16 characters and contain at least one uppercase letter and one special character"
        );
    }

    if (errors.length > 0) {
        return res.status(400).json({
            success: false,
            errors
        });
    }

    next();
};

module.exports = {
    validateRegistration
};