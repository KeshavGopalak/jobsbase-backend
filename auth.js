import crypto from "crypto";
import "dotenv/config";

const secret = process.env.AUTH_SECRET || "jobsbase-development-secret";

const encode = (value) => Buffer.from(JSON.stringify(value)).toString("base64url");
const decode = (value) => JSON.parse(Buffer.from(value, "base64url").toString("utf8"));

export const createToken = (user) => {
    const payload = encode({ id: String(user._id), role: user.role, exp: Date.now() + 1000 * 60 * 60 * 24 });
    const signature = crypto.createHmac("sha256", secret).update(payload).digest("base64url");
    return `${payload}.${signature}`;
};

export const authenticate = (req, res, next) => {
    const header = req.get("authorization") || "";
    const [scheme, token] = header.split(" ");
    if (scheme !== "Bearer" || !token) return res.status(401).json({ error: "Authentication required" });

    try {
        const [payload, signature] = token.split(".");
        const expected = crypto.createHmac("sha256", secret).update(payload).digest("base64url");
        if (!payload || !signature || !crypto.timingSafeEqual(Buffer.from(signature), Buffer.from(expected))) throw new Error("Invalid token");
        const session = decode(payload);
        if (!session.id || !session.role || session.exp < Date.now()) throw new Error("Expired token");
        req.auth = session;
        return next();
    } catch {
        return res.status(401).json({ error: "Invalid or expired authentication token" });
    }
};

export const requireRole = (...roles) => (req, res, next) => {
    if (!req.auth || !roles.includes(req.auth.role)) return res.status(403).json({ error: "You do not have permission to access this resource" });
    return next();
};
