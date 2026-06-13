<template>
  <div class="category-list">
    <div class="header">
      <h2>Categories</h2>
      <button @click="showForm = true" class="btn btn-primary">Add Category</button>
    </div>

    <div v-if="loading" class="loading">
      Loading categories...
    </div>

    <div v-else-if="error" class="error">
      {{ error }}
      <button @click="fetchCategories" class="btn btn-secondary">Retry</button>
    </div>

    <div v-else-if="categories.length === 0" class="empty">
      No categories found. Create one to get started!
    </div>

    <table v-else class="table">
      <thead>
        <tr>
          <th>ID</th>
          <th>Name</th>
          <th>Description</th>
          <th>Active</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="category in categories" :key="category.id">
          <td>{{ category.id }}</td>
          <td>{{ category.name }}</td>
          <td>{{ category.dec }}</td>
          <td>
            <span v-if="category.is_active" class="badge badge-success">Yes</span>
            <span v-else class="badge badge-secondary">No</span>
          </td>
          <td>
            <button @click="editCategory(category)" class="btn btn-sm btn-info">Edit</button>
            <button @click="deleteCategory(category.id)" class="btn btn-sm btn-danger">Delete</button>
          </td>
        </tr>
      </tbody>
    </table>

    <CategoryForm
      v-if="showForm"
      :category="editingCategory"
      @save="saveCategory"
      @cancel="closeForm"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import categoryService, { type Category } from '@/services/categoryService'
import CategoryForm from './CategoryForm.vue'

const categories = ref<Category[]>([])
const loading = ref(false)
const error = ref<string | null>(null)
const showForm = ref(false)
const editingCategory = ref<Category | null>(null)

const fetchCategories = async () => {
  loading.value = true
  error.value = null
  try {
    categories.value = await categoryService.getAll()
  } catch (err) {
    error.value = 'Failed to load categories. Please try again.'
    console.error(err)
  } finally {
    loading.value = false
  }
}

const editCategory = (category: Category) => {
  editingCategory.value = { ...category }
  showForm.value = true
}

const saveCategory = async (category: Category) => {
  try {
    if (category.id) {
      await categoryService.update(category.id, category)
    } else {
      await categoryService.create(category)
    }
    await fetchCategories()
    closeForm()
  } catch (err) {
    error.value = 'Failed to save category. Please try again.'
    console.error(err)
  }
}

const deleteCategory = async (id: number | undefined) => {
  if (!id) return

  if (confirm('Are you sure you want to delete this category?')) {
    try {
      await categoryService.delete(id)
      await fetchCategories()
    } catch (err) {
      error.value = 'Failed to delete category. Please try again.'
      console.error(err)
    }
  }
}

const closeForm = () => {
  showForm.value = false
  editingCategory.value = null
}

onMounted(() => {
  fetchCategories()
})
</script>

<style scoped>
.category-list {
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
}

.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 30px;
}

.header h2 {
  margin: 0;
  font-size: 28px;
  color: #333;
}

.loading,
.empty {
  padding: 40px;
  text-align: center;
  color: #666;
  background: #f5f5f5;
  border-radius: 4px;
  font-size: 16px;
}

.error {
  padding: 20px;
  background: #f8d7da;
  border: 1px solid #f5c6cb;
  border-radius: 4px;
  color: #721c24;
  margin-bottom: 20px;
}

.table {
  width: 100%;
  border-collapse: collapse;
  background: white;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  border-radius: 4px;
  overflow: hidden;
}

.table th {
  background: #f8f9fa;
  padding: 15px;
  text-align: left;
  font-weight: 600;
  color: #333;
  border-bottom: 2px solid #dee2e6;
}

.table td {
  padding: 15px;
  border-bottom: 1px solid #dee2e6;
}

.table tbody tr:hover {
  background: #f5f5f5;
}

.badge {
  padding: 4px 8px;
  border-radius: 4px;
  font-size: 12px;
  font-weight: 500;
}

.badge-success {
  background: #d4edda;
  color: #155724;
}

.badge-secondary {
  background: #e2e3e5;
  color: #383d41;
}

.btn {
  padding: 8px 16px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
  transition: background 0.2s;
  margin-right: 5px;
}

.btn-primary {
  background: #007bff;
  color: white;
}

.btn-primary:hover {
  background: #0056b3;
}

.btn-secondary {
  background: #6c757d;
  color: white;
}

.btn-secondary:hover {
  background: #545b62;
}

.btn-info {
  background: #17a2b8;
  color: white;
  padding: 5px 10px;
  font-size: 12px;
}

.btn-info:hover {
  background: #117a8b;
}

.btn-danger {
  background: #dc3545;
  color: white;
  padding: 5px 10px;
  font-size: 12px;
}

.btn-danger:hover {
  background: #c82333;
}

.btn-sm {
  padding: 5px 10px;
  font-size: 12px;
}
</style>
