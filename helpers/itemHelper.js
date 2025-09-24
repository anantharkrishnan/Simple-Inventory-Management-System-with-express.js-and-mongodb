
  export const statuscodes = [
    { "code": 200,  "message": "OK - Request completed successfully " },
    { "code": 201,  "message": "Created - A new item was successfully added to inventory" },
    { "code": 204,  "message": "No Content - Item deleted or request successful but no data returned" },

    { "code": 400,  "message": "Bad Request - Invalid input or missing required fields" },
    { "code": 401,  "message": "Unauthorized - User not logged in or credentials missing" },
    { "code": 403,  "message": "Forbidden - User does not have permission to perform this action" },
    { "code": 404,  "message": "Not Found - Requested item or resource does not exist" },
    { "code": 409,  "message": "Conflict - Item already exists (duplicate SKU or constraint violation)" },

    { "code": 500,  "message": "Internal Server Error - Unexpected server failure" },
    { "code": 503,  "message": "Service Unavailable - Inventory system temporarily offline or under maintenance" }
  ]

