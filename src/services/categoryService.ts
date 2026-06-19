import { requestJson } from './apiClient'
import type { ApiResponse } from './apiClient'

export interface Category {
  id?: number;
  name: string;
  dec: string;
  is_active?: boolean;
  created_at?: string;
  updated_at?: string;
}

class CategoryService {
  async getAll(): Promise<Category[]> {
    try {
      const data = await requestJson<ApiResponse<Category[]>>('/categories')
      return data.data || []
    } catch (error) {
      console.error('Error fetching categories:', error)
      throw error
    }
  }

  async getById(id: number): Promise<Category> {
    try {
      const data = await requestJson<ApiResponse<Category>>(`/categories/${id}`)
      return data.data as Category
    } catch (error) {
      console.error('Error fetching category:', error)
      throw error
    }
  }

  async create(category: Category): Promise<Category> {
    try {
      const data = await requestJson<ApiResponse<Category>>('/categories', {
        method: 'POST',
        body: JSON.stringify(category),
      })
      return data.data as Category
    } catch (error) {
      console.error('Error creating category:', error)
      throw error
    }
  }

  async update(id: number, category: Category): Promise<Category> {
    try {
      const data = await requestJson<ApiResponse<Category>>(`/categories/${id}`, {
        method: 'PUT',
        body: JSON.stringify(category),
      })
      return data.data as Category
    } catch (error) {
      console.error('Error updating category:', error)
      throw error
    }
  }

  async delete(id: number): Promise<void> {
    try {
      await requestJson<void>(`/categories/${id}`, {
        method: 'DELETE',
      })
    } catch (error) {
      console.error('Error deleting category:', error)
      throw error
    }
  }
}

export default new CategoryService();
