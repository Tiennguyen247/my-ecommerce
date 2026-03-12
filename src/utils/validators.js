// ===========================
// VALIDATORS
// Functions that check if form data is correct
// ===========================

// Validate a product form (used in Admin panel)
// Returns an object with error messages for each field
export function validateProductForm(data) {
  const errors = {};

  // Title must not be empty
  if (!data.title || data.title.trim() === '') {
    errors.title = 'Product name is required';
  }

  // Price must be a number greater than 0
  if (!data.price || isNaN(data.price) || Number(data.price) <= 0) {
    errors.price = 'Price must be a positive number';
  }

  // Description must not be empty
  if (!data.description || data.description.trim() === '') {
    errors.description = 'Description is required';
  }

  // Category must be selected
  if (!data.category || data.category.trim() === '') {
    errors.category = 'Please select a category';
  }

  // Image URL must start with http or https (basic check)
  if (!data.image || !data.image.startsWith('http')) {
    errors.image = 'Please enter a valid image URL (starting with http)';
  }

  return errors; // If empty {}, form is valid
}

// Check if an email address has the right format
export function isValidEmail(email) {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
}

// Check if a form object has no errors (all fields valid)
export function isFormValid(errors) {
  return Object.keys(errors).length === 0;
}
