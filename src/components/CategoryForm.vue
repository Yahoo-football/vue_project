<template>
  <div class="modal-overlay" @click="emit('cancel')">
    <div class="modal" @click.stop>
      <div class="modal-header">
        <h3>{{ isEditMode ? 'Edit Category' : 'Add Category' }}</h3>
        <button @click="emit('cancel')" class="close-btn">&times;</button>
      </div>

      <form @submit.prevent="handleSubmit" class="modal-body">
        <div class="form-group">
          <label for="name">Name *</label>
          <input
            id="name"
            v-model="form.name"
            type="text"
            required
            maxlength="255"
            placeholder="Enter category name"
            class="form-control"
          />
          <span v-if="errors.name" class="error-message">{{ errors.name[0] }}</span>
        </div>

        <div class="form-group">
          <label for="description">Description *</label>
          <textarea
            id="description"
            v-model="form.dec"
            required
            placeholder="Enter category description"
            class="form-control"
            rows="4"
          ></textarea>
          <span v-if="errors.dec" class="error-message">{{ errors.dec[0] }}</span>
        </div>

        <div class="form-group">
          <label for="is_active">
            <input
              id="is_active"
              v-model="form.is_active"
              type="checkbox"
            />
            Active
          </label>
        </div>

        <div class="modal-footer">
          <button type="button" @click="emit('cancel')" class="btn btn-secondary">
            Cancel
          </button>
          <button type="submit" class="btn btn-primary" :disabled="submitting">
            {{ submitting ? 'Saving...' : 'Save' }}
          </button>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { type Category } from '@/services/categoryService'

interface Props {
  category?: Category | null
}

interface Errors {
  name?: string[]
  dec?: string[]
}

const props = withDefaults(defineProps<Props>(), {
  category: null,
})

const emit = defineEmits<{
  save: [category: Category]
  cancel: []
}>()

const form = ref<Category>({
  name: '',
  dec: '',
  is_active: false,
})

const errors = ref<Errors>({})
const submitting = ref(false)

const isEditMode = computed(() => form.value.id !== undefined)

watch(
  () => props.category,
  (newCategory) => {
    if (newCategory) {
      form.value = { ...newCategory }
    } else {
      form.value = {
        name: '',
        dec: '',
        is_active: false,
      }
    }
    errors.value = {}
  },
  { immediate: true, deep: true }
)

const handleSubmit = async () => {
  errors.value = {}
  submitting.value = true

  try {
    emit('save', form.value)
  } catch (err: any) {
    if (err.errors) {
      errors.value = err.errors
    }
    console.error('Submission error:', err)
  } finally {
    submitting.value = false
  }
}
</script>

<style scoped>
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
}

.modal {
  background: white;
  border-radius: 8px;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.3);
  width: 90%;
  max-width: 500px;
  overflow: hidden;
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px;
  border-bottom: 1px solid #dee2e6;
}

.modal-header h3 {
  margin: 0;
  font-size: 20px;
  color: #333;
}

.close-btn {
  background: none;
  border: none;
  font-size: 28px;
  cursor: pointer;
  color: #999;
  padding: 0;
  width: 30px;
  height: 30px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.close-btn:hover {
  color: #333;
}

.modal-body {
  padding: 20px;
}

.form-group {
  margin-bottom: 20px;
}

.form-group label {
  display: block;
  margin-bottom: 8px;
  font-weight: 500;
  color: #333;
}

.form-group label input[type='checkbox'] {
  margin-right: 8px;
  cursor: pointer;
}

.form-control {
  width: 100%;
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 14px;
  font-family: inherit;
  box-sizing: border-box;
  transition: border-color 0.2s;
}

.form-control:focus {
  outline: none;
  border-color: #007bff;
  box-shadow: 0 0 0 3px rgba(0, 123, 255, 0.25);
}

.form-control textarea {
  resize: vertical;
}

.error-message {
  display: block;
  color: #dc3545;
  font-size: 12px;
  margin-top: 5px;
}

.modal-footer {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  padding: 15px 20px;
  border-top: 1px solid #dee2e6;
  background: #f8f9fa;
}

.btn {
  padding: 8px 16px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
  transition: background 0.2s;
}

.btn-primary {
  background: #007bff;
  color: white;
}

.btn-primary:hover:not(:disabled) {
  background: #0056b3;
}

.btn-primary:disabled {
  background: #6c757d;
  cursor: not-allowed;
}

.btn-secondary {
  background: #6c757d;
  color: white;
}

.btn-secondary:hover {
  background: #545b62;
}
</style>
