const checkRole = (req, res, next) => {
    const role = req.body.role;
    if (role === "Admin") {
        next();
    } else {
        res.status(403).json({ message: "Access denied. Admins only." });
    }
}
export default checkRole;