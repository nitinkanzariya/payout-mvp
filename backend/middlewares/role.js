import ApiError from "../utils/ApiError.js";

const authorize = (...allowedRoles) => {
  return (req, res, next) => {
    if (!req.user) {
      throw ApiError.unauthorized("Authentication required.");
    }

    const userRole = req.user.role?.toUpperCase();
    const upperAllowedRoles = allowedRoles.map((r) => r.toUpperCase());

    if (!upperAllowedRoles.includes(userRole)) {
      throw ApiError.forbidden(
        `Access denied. Required role: ${allowedRoles.join(" or ")}. Your role: ${req.user.role}.`,
      );
    }

    next();
  };
};

export default authorize;
