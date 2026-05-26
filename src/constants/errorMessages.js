export const ERROR_MESSAGES = {
  // SERVER
  INTERNAL_SERVER_ERROR: "Something went wrong on the server",
  TOKEN_EXPIRED: "Your verification token has expired",
  INVALID_TOKEN: "Invalid verification token",
  INVALID_ID: "Invalid resource identifier",
  NETWORK_ERROR: "Cannot connect to server",

  // AUTH
  UNAUTHORIZED: "You are not authorized",
  FORBIDDEN: "Access denied",
  AUTH_ERROR: "Authentication failed",
  USER_ALREADY_EXISTS: "User with this email already exists",
  USER_NOT_FOUND: "User not found",
  VALIDATION_ERROR: "Validation failed",
  ALREADY_VERIFIED: "Account is already verified",
  VERIFICATION_ERROR: "Verification failed",
  INVALID_CREDENTIALS: "Invalid email or password",

  // FRIENDS
  FRIEND_ALREADY_EXISTS: "You are already friends",
  REQUEST_ALREADY_EXISTS: "Friend request already sent",
  CANNOT_ADD_YOURSELF: "You cannot add yourself",
  REQUEST_NOT_FOUND: "Friend request not found",
  FRIEND_NOT_FOUND: "Friend not found",

  // POSTS
  POST_NOT_FOUND: "Post not found",
};
