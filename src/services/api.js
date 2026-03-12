// ===========================
// API SERVICE
// All functions that talk to the FakeStoreAPI
// ===========================

const API_URL = 'https://fakestoreapi.com/products';

// ---- GET PRODUCTS ----

// Fetch a list of products
// You can pass a category to filter (e.g. 'electronics')
export async function getProducts(category = null) {
  try {
    let url = API_URL;

    // If a category is provided, use the category endpoint
    if (category && category !== '') {
      url = `${API_URL}/category/${encodeURIComponent(category)}`;
    }

    const response = await fetch(url);

    // If the server returned an error, throw it
    if (!response.ok) throw new Error('Failed to fetch products');

    return await response.json();
  } catch (error) {
    console.error('getProducts error:', error);
    throw error;
  }
}

// ---- GET SINGLE PRODUCT ----

// Fetch details for one product by its ID
export async function getProduct(id) {
  try {
    const response = await fetch(`${API_URL}/${id}`);

    if (!response.ok) throw new Error('Product not found');

    return await response.json();
  } catch (error) {
    console.error('getProduct error:', error);
    throw error;
  }
}

// ---- GET CATEGORIES ----

// Fetch all available categories from the API
export async function getCategories() {
  try {
    const response = await fetch(`${API_URL}/categories`);

    if (!response.ok) throw new Error('Failed to fetch categories');

    return await response.json();
  } catch (error) {
    console.error('getCategories error:', error);
    throw error;
  }
}

// ---- CREATE PRODUCT (Admin) ----

// Send a POST request to create a new product
// Note: FakeStoreAPI doesn't actually save data, but returns a fake response
export async function createProduct(productData) {
  try {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(productData),
    });

    if (!response.ok) throw new Error('Failed to create product');

    return await response.json();
  } catch (error) {
    console.error('createProduct error:', error);
    throw error;
  }
}

// ---- UPDATE PRODUCT (Admin) ----

// Send a PUT request to update an existing product
export async function updateProduct(id, productData) {
  try {
    const response = await fetch(`${API_URL}/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(productData),
    });

    if (!response.ok) throw new Error('Failed to update product');

    return await response.json();
  } catch (error) {
    console.error('updateProduct error:', error);
    throw error;
  }
}

// ---- DELETE PRODUCT (Admin) ----

// Send a DELETE request to remove a product
export async function deleteProduct(id) {
  try {
    const response = await fetch(`${API_URL}/${id}`, {
      method: 'DELETE',
    });

    if (!response.ok) throw new Error('Failed to delete product');

    return await response.json();
  } catch (error) {
    console.error('deleteProduct error:', error);
    throw error;
  }
}
