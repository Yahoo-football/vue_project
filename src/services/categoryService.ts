const RAW_API_BASE_URL = import.meta.env.VITE_API_BASE_URL?.replace(/\/$/, '') || '/api';
const USE_PROXY = import.meta.env.DEV;

const buildApiUrl = (path: string) => {
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;

  if (USE_PROXY) {
    return `/api${normalizedPath}`;
  }

  return `${RAW_API_BASE_URL}${normalizedPath}`;
};

export interface Category {
  id?: number;
  name: string;
  dec: string;
  is_active?: boolean;
  created_at?: string;
  updated_at?: string;
}

export interface ApiResponse<T> {
  success?: boolean;
  message: string;
  data?: T;
  errors?: Record<string, string[]>;
}

class CategoryService {
  async getAll(): Promise<Category[]> {
    try {
      const response = await fetch(buildApiUrl('/categories'), {
        headers: {
          Accept: 'application/json',
        },
      });
      const data: ApiResponse<Category[]> = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Failed to fetch categories');
      }

      return data.data || [];
    } catch (error) {
      console.error('Error fetching categories:', error);
      throw error;
    }
  }

  async getById(id: number): Promise<Category> {
    try {
      const response = await fetch(buildApiUrl(`/categories/${id}`), {
        headers: {
          Accept: 'application/json',
        },
      });
      const data: ApiResponse<Category> = await response.json();
      if (!response.ok) {
        throw new Error(data.message || 'Failed to fetch category');
      }
      return data.data as Category;
    } catch (error) {
      console.error('Error fetching category:', error);
      throw error;
    }
  }

  async create(category: Category): Promise<Category> {
    try {
      const response = await fetch(buildApiUrl('/categories'), {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify(category),
      });

      const data: ApiResponse<Category> = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Failed to create category');
      }

      return data.data as Category;
    } catch (error) {
      console.error('Error creating category:', error);
      throw error;
    }
  }

  async update(id: number, category: Category): Promise<Category> {
    try {
      const response = await fetch(buildApiUrl(`/categories/${id}`), {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify(category),
      });

      const data: ApiResponse<Category> = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Failed to update category');
      }

      return data.data as Category;
    } catch (error) {
      console.error('Error updating category:', error);
      throw error;
    }
  }

  async delete(id: number): Promise<void> {
    try {
      const response = await fetch(buildApiUrl(`/categories/${id}`), {
        method: 'DELETE',
        headers: {
          'Accept': 'application/json',
        },
      });

      if (!response.ok) {
        const data: ApiResponse<null> = await response.json();
        throw new Error(data.message || 'Failed to delete category');
      }
    } catch (error) {
      console.error('Error deleting category:', error);
      throw error;
    }
  }
}

export default new CategoryService();
