const asyncHandler = (fn) => (req, res, next) => {
    Promise.resolve(fn(req, res, next)).catch(next);
};

const ok = (res, data = {}, status = 200) => {
    return res.status(status).json({ success: true, ...data });
};

class ApiError extends Error {
    constructor(statusCode, message, details) {
        super(message);
        this.statusCode = statusCode;
        this.details = details;
    }
}

const errorHandler = (err, req, res, next) => {
    const status = err.statusCode || 500;
    const payload = {
        success: false,
        message: err.message || 'Internal Server Error',
    };
    if (err.details) payload.details = err.details;
    return res.status(status).json(payload);
};

const generateUniqueId = () => {
    return 'id-' + Math.random().toString(36).substr(2, 16);
};

const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
    });
};

const calculateDiscountedPrice = (price, discount) => {
    return price - (price * (discount / 100));
};

module.exports = {
    asyncHandler,
    ok,
    ApiError,
    errorHandler,
    generateUniqueId,
    formatDate,
    calculateDiscountedPrice,
};