<template>
  <div>
    <div class="d-flex justify-space-between align-center mb-6">
      <h1 class="text-h3 font-weight-bold">Roles Management</h1>
      <v-btn
        v-if="authStore.hasPermission('roles.create')"
        color="primary"
        prepend-icon="mdi-plus"
        @click="openCreateDialog"
        class="text-none"
      >
        Create Role
      </v-btn>
    </div>

    <v-row>
      <v-col
        v-for="role in roles"
        :key="role.id"
        cols="12"
        md="4"
      >
        <v-card class="rounded-lg" elevation="3">
          <v-card-title class="d-flex justify-space-between align-center bg-primary text-white">
            <span class="text-h5 font-weight-bold text-capitalize">{{ role.name }}</span>
            <v-menu>
              <template #activator="{ props }">
                <v-btn icon="mdi-dots-vertical" variant="text" v-bind="props" />
              </template>
              <v-list>
                <v-list-item
                  v-if="authStore.hasPermission('roles.edit')"
                  @click="editRole(role)"
                >
                  <v-list-item-title>
                    <v-icon size="small" class="mr-2">mdi-pencil</v-icon>
                    Edit
                  </v-list-item-title>
                </v-list-item>
                <v-list-item
                  v-if="authStore.hasPermission('roles.delete') && !['admin', 'manager', 'user'].includes(role.name)"
                  @click="deleteRole(role)"
                >
                  <v-list-item-title class="text-error">
                    <v-icon size="small" class="mr-2">mdi-delete</v-icon>
                    Delete
                  </v-list-item-title>
                </v-list-item>
              </v-list>
            </v-menu>
          </v-card-title>

          <v-card-text>
            <div class="text-caption text-grey mb-2">Permissions:</div>
            <v-chip-group column>
              <v-chip
                v-for="permission in role.permissions"
                :key="permission.id"
                size="small"
                color="primary"
                variant="outlined"
              >
                {{ permission.name }}
              </v-chip>
            </v-chip-group>
            <div v-if="!role.permissions?.length" class="text-center text-grey py-4">
              No permissions assigned
            </div>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>

    <!-- Create/Edit Dialog -->
    <v-dialog v-model="dialog" max-width="600px">
      <v-card>
        <v-card-title class="text-h5 font-weight-bold">
          {{ editMode ? 'Edit Role' : 'Create Role' }}
        </v-card-title>
        <v-card-text>
          <v-form ref="roleForm">
            <v-text-field
              v-model="formData.name"
              label="Role Name"
              :rules="[v => !!v || 'Role name is required']"
              variant="outlined"
              class="mb-4"
            />

            <div class="text-subtitle-2 mb-2">Permissions:</div>
            <v-card variant="outlined" class="pa-4">
              <div v-for="(perms, group) in groupedPermissions" :key="group" class="mb-4">
                <div class="text-caption text-grey mb-2 text-capitalize">{{ group }}</div>
                <v-checkbox
                  v-for="permission in perms"
                  :key="permission.id"
                  v-model="formData.permissions"
                  :label="permission.name"
                  :value="permission.name"
                  density="compact"
                  hide-details
                  class="mb-1"
                />
              </div>
            </v-card>
          </v-form>
        </v-card-text>
        <v-card-actions>
          <v-spacer />
          <v-btn @click="dialog = false" class="text-none">Cancel</v-btn>
          <v-btn color="primary" @click="saveRole" :loading="saving" class="text-none">
            {{ editMode ? 'Update' : 'Create' }}
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import { useAuthStore } from '@/stores/auth'
import apiClient from '@/plugins/axios'

const authStore = useAuthStore()

const roles = ref([])
const permissions = ref({})
const dialog = ref(false)
const editMode = ref(false)
const saving = ref(false)
const roleForm = ref(null)

const formData = ref({
  name: '',
  permissions: []
})

const groupedPermissions = computed(() => permissions.value)

const fetchRoles = async () => {
  try {
    const response = await apiClient.get('/roles')
    roles.value = response.data.roles
  } catch (error) {
    console.error('Error fetching roles:', error)
  }
}

const fetchPermissions = async () => {
  try {
    const response = await apiClient.get('/permissions')
    permissions.value = response.data.permissions
  } catch (error) {
    console.error('Error fetching permissions:', error)
  }
}

const openCreateDialog = () => {
  editMode.value = false
  formData.value = {
    name: '',
    permissions: []
  }
  dialog.value = true
}

const editRole = (role) => {
  editMode.value = true
  formData.value = {
    id: role.id,
    name: role.name,
    permissions: role.permissions.map(p => p.name)
  }
  dialog.value = true
}

const saveRole = async () => {
  const { valid } = await roleForm.value.validate()
  if (!valid) return

  try {
    saving.value = true
    if (editMode.value) {
      await apiClient.put(`/roles/${formData.value.id}`, formData.value)
    } else {
      await apiClient.post('/roles', formData.value)
    }
    dialog.value = false
    await fetchRoles()
  } catch (error) {
    console.error('Error saving role:', error)
  } finally {
    saving.value = false
  }
}

const deleteRole = async (role) => {
  if (confirm(`Are you sure you want to delete the ${role.name} role?`)) {
    try {
      await apiClient.delete(`/roles/${role.id}`)
      await fetchRoles()
    } catch (error) {
      console.error('Error deleting role:', error)
      alert(error.response?.data?.message || 'Cannot delete default roles')
    }
  }
}

onMounted(() => {
  fetchRoles()
  fetchPermissions()
})
</script>
