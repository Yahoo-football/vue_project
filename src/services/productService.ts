import { type ApiResponse, requestJson } from './apiClient'

export interface Product {
  id?: number
  name: string
  description?: string
  price?: number
  stock?: number
  category_id?: number
  is_active?: boolean
  created_at?: string
  updated_at?: string
}

class ProductService {
  async getAll(): Promise<Product[]> {
    const data = await requestJson<ApiResponse<Product[]>>('/products')
    return data.data || []
  }

  async getById(id: number): Promise<Product> {
    const data = await requestJson<ApiResponse<Product>>(`/products/${id}`)
    return data.data as Product
  }

  async create(product: Product): Promise<Product> {
    const data = await requestJson<ApiResponse<Product>>('/products', {
      method: 'POST',
      body: JSON.stringify(product),
    })
    return data.data as Product
  }

  async update(id: number, product: Product): Promise<Product> {
    const data = await requestJson<ApiResponse<Product>>(`/products/${id}`, {
      method: 'PUT',
      body: JSON.stringify(product),
    })
    return data.data as Product
  }

  async delete(id: number): Promise<void> {
    await requestJson<void>(`/products/${id}`, {
      method: 'DELETE',
    })
  }
}

export default new ProductService()
