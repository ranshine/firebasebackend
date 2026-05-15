const sendResponse = ({
  res,
  success,
  statusCode = 200,
  message,
  data = null,
  errors = null,
}) => {
  return res.status(statusCode).json({
    success,
    message,
    data,
    errors,
  });
};

const apiResponse = {
  send: (res, { success, statusCode = 200, message, data = null, errors = null }) =>
    sendResponse({ res, success, statusCode, message, data, errors }),

  success: (res, data = null, message = "Request successful") =>
    sendResponse({ res, success: true, statusCode: 200, message, data }),

  created: (res, data = null, message = "Resource created") =>
    sendResponse({ res, success: true, statusCode: 201, message, data }),

  badRequest: (res, message = "Bad request", errors = null) =>
    sendResponse({ res, success: false, statusCode: 400, message, errors }),

  validationError: (res, message = "Validation failed", errors = null) =>
    sendResponse({ res, success: false, statusCode: 422, message, errors }),

  unauthorized: (res, message = "Unauthorized access") =>
    sendResponse({ res, success: false, statusCode: 401, message }),

  forbidden: (res, message = "Access denied") =>
    sendResponse({ res, success: false, statusCode: 403, message }),

  notFound: (res, message = "Resource not found") =>
    sendResponse({ res, success: false, statusCode: 404, message }),

  serverError: (res, message = "Internal server error", errors = null) =>
    sendResponse({ res, success: false, statusCode: 500, message, errors }),

  custom: (res, statusCode, success, message, data = null, errors = null) =>
    sendResponse({ res, success, statusCode, message, data, errors }),
};

module.exports = apiResponse;
