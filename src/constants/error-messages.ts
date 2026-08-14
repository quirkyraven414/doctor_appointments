export const ERROR_MESSAGES = {
  USER_NOT_FOUND: 'User not found',
  BOOK_NOT_FOUND: 'Book not found',
  BORROWING_NOT_FOUND: 'Borrowing not found',
  UNAUTHORIZED: 'User ID header is required',
  FORBIDDEN: 'Only library staff can perform this action',
  BOOK_NOT_AVAILABLE: 'Book is not available for borrowing',
  INVALID_USER_TYPE: 'Invalid user type',
  EMAIL_ALREADY_EXISTS: 'Email already exists',
  ISBN_ALREADY_EXISTS: 'ISBN already exists',
  BOOK_ALREADY_BORROWED: 'Book is already borrowed by this user',
  BORROWING_ALREADY_RETURNED: 'This borrowing has already been returned',
} as const;
