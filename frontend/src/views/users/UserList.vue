<template>
  <div>
    <div class="d-flex justify-space-between align-center mb-6">
      <h1 class="text-h3 font-weight-bold">Users Management</h1>
      <v-btn
        v-if="authStore.hasPermission('users.create')"
        color="primary"
        prepend-icon="mdi-plus"
        @click="openCreateDialog"
        class="text-none"
      >
        Create User
      </v-btn>
    </div>

    <v-card class="rounded-lg" elevation="3">
      <v-card-title>
        <v-text-field
          v-model="search"
          prepend-inner-icon="mdi-magnify"
          label="Search users..."
          single-line
          hide-details
          variant="outlined"
          density="compact"
          class="mb-4"
        />
      </v-card-title>

      <v-data-table
        :headers="headers"
        :items="users"
        :loading="loading"
        :search="search"
        class="elevation-0"
      >
        <template #[`item.is_active`]="{ item }">
          <v-chip :color="item.is_active ? 'success' : 'error'" size="small">
            {{ item.is_active ? 'Active' : 'Inactive' }}
          </v-chip>
        </template>

        <template #[`item.roles`]="{ item }">
          <v-chip
            v-for="role in item.roles"
            :key="role.id"
            color="primary"
            size="small"
            class="mr-1"
          >
            {{ role.name }}
          </v-chip>
        </template>

        <template #[`item.actions`]="{ item }">
          <v-btn
            v-if="authStore.hasPermission('users.edit')"
            icon="mdi-pencil"
            size="small"
            variant="text"
            @click="editUser(item)"
          />
          <v-btn
            v-if="authStore.hasPermission('users.delete')"
            icon="mdi-delete"
            size="small"
            variant="text"
            color="error"
            @click="deleteUser(item)"
          />
        </template>
      </v-data-table>
    </v-card>

    <!-- Create/Edit Dialog -->
    <v-dialog v-model="dialog" max-width="600px">
      <v-card>
        <v-card-title class="text-h5 font-weight-bold">
          {{ editMode ? 'Edit User' : 'Create User' }}
        </v-card-title>
        <v-card-text>
          <v-form ref="userForm">
            <v-text-field
              v-model="formData.name"
              label="Name"
              :rules="[v => !!v || 'Name is required']"
              variant="outlined"
              class="mb-4"
            />
            <v-text-field
              v-model="formData.email"
              label="Email"
              type="email"
              :rules="[v => !!v || 'Email is required']"
              variant="outlined"
              class="mb-4"
            />
            <v-text-field
              v-if="!editMode"
              v-model="formData.password"
              label="Password"
              type="password"
              :rules="[v => !!v || 'Password is required']"
              variant="outlined"
              class="mb-4"
            />
            <v-text-field
              v-if="!editMode"
              v-model="formData.password_confirmation"
              label="Confirm Password"
              type="password"
              :rules="[v => !!v || 'Password confirmation is required']"
              variant="outlined"
              class="mb-4"
            />
            <v-select
              v-model="formData.role"
              :items="availableRoles"
              label="Role"
              variant="outlined"
              :rules="[v => !!v || 'Role is required']"
              class="mb-4"
            />
            <v-switch
              v-model="formData.is_active"
              label="Active"
              color="primary"
            />
          </v-form>
        </v-card-text>
        <v-card-actions>
          <v-spacer />
          <v-btn @click="dialog = false" class="text-none">Cancel</v-btn>
          <v-btn color="primary" @click="saveUser" :loading="saving" class="text-none">
            {{ editMode ? 'Update' : 'Create' }}
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useAuthStore } from '@/stores/auth'
import apiClient from '@/plugins/axios'

const authStore = useAuthStore()

const users = ref([])
const search = ref('')
const loading = ref(false)
const dialog = ref(false)
const editMode = ref(false)
const saving = ref(false)
const userForm = ref(null)
const availableRoles = ref(['admin', 'manager', 'user'])

const formData = ref({
  name: '',
  email: '',
  password: '',
  password_confirmation: '',
  role: 'user',
  is_active: true
})

const headers = [
  { title: 'Name', key: 'name' },
  { title: 'Email', key: 'email' },
  { title: 'Role', key: 'roles' },
  { title: 'Status', key: 'is_active' },
  { title: 'Actions', key: 'actions', sortable: false }
]

const fetchUsers = async () => {
  try {
    loading.value = true
    const response = await apiClient.get('/users')
    users.value = response.data.data
  } catch (error) {
    console.error('Error fetching users:', error)
  } finally {
    loading.value = false
  }
}

const openCreateDialog = () => {
  editMode.value = false
  formData.value = {
    name: '',
    email: '',
    password: '',
    password_confirmation: '',
    role: 'user',
    is_active: true
  }
  dialog.value = true
}

const editUser = (user) => {
  editMode.value = true
  formData.value = {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.roles[0]?.name || 'user',
    is_active: user.is_active
  }
  dialog.value = true
}

const saveUser = async () => {
  const { valid } = await userForm.value.validate()
  if (!valid) return

  try {
    saving.value = true
    if (editMode.value) {
      await apiClient.put(`/users/${formData.value.id}`, formData.value)
    } else {
      await apiClient.post('/users', formData.value)
    }
    dialog.value = false
    await fetchUsers()
  } catch (error) {
    console.error('Error saving user:', error)
  } finally {
    saving.value = false
  }
}

const deleteUser = async (user) => {
  if (confirm(`Are you sure you want to delete ${user.name}?`)) {
    try {
      await apiClient.delete(`/users/${user.id}`)
      await fetchUsers()
    } catch (error) {
      console.error('Error deleting user:', error)
    }
  }
}

onMounted(() => {
  fetchUsers()
})
</script>
