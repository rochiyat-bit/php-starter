<template>
  <div>
    <h1 class="text-h3 font-weight-bold mb-6">Dashboard</h1>

    <v-row>
      <v-col cols="12" md="4">
        <v-card class="rounded-lg" elevation="3">
          <v-card-text>
            <div class="d-flex align-center justify-space-between">
              <div>
                <p class="text-caption text-grey">Welcome</p>
                <h2 class="text-h4 font-weight-bold">{{ authStore.user?.name }}</h2>
              </div>
              <v-avatar color="primary" size="60">
                <v-icon size="30">mdi-account-circle</v-icon>
              </v-avatar>
            </div>
          </v-card-text>
        </v-card>
      </v-col>

      <v-col cols="12" md="4">
        <v-card class="rounded-lg" elevation="3">
          <v-card-text>
            <div class="d-flex align-center justify-space-between">
              <div>
                <p class="text-caption text-grey">Your Role</p>
                <h2 class="text-h4 font-weight-bold text-capitalize">
                  {{ authStore.user?.roles[0]?.name }}
                </h2>
              </div>
              <v-avatar color="success" size="60">
                <v-icon size="30">mdi-shield-account</v-icon>
              </v-avatar>
            </div>
          </v-card-text>
        </v-card>
      </v-col>

      <v-col cols="12" md="4">
        <v-card class="rounded-lg" elevation="3">
          <v-card-text>
            <div class="d-flex align-center justify-space-between">
              <div>
                <p class="text-caption text-grey">Status</p>
                <h2 class="text-h4 font-weight-bold text-success">Active</h2>
              </div>
              <v-avatar color="info" size="60">
                <v-icon size="30">mdi-check-circle</v-icon>
              </v-avatar>
            </div>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>

    <v-row class="mt-6">
      <v-col cols="12">
        <v-card class="rounded-lg" elevation="3">
          <v-card-title class="text-h5 font-weight-bold">
            Your Permissions
          </v-card-title>
          <v-divider />
          <v-card-text>
            <v-chip-group column>
              <v-chip
                v-for="permission in authStore.user?.permissions"
                :key="permission.id"
                color="primary"
                variant="outlined"
                class="mr-2 mb-2"
              >
                <v-icon start>mdi-key</v-icon>
                {{ permission.name }}
              </v-chip>
            </v-chip-group>

            <div v-if="!authStore.user?.permissions?.length" class="text-center text-grey py-6">
              <v-icon size="48" class="mb-2">mdi-shield-lock</v-icon>
              <p>No direct permissions assigned</p>
            </div>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>

    <v-row class="mt-6">
      <v-col cols="12">
        <v-card class="rounded-lg" elevation="3">
          <v-card-title class="text-h5 font-weight-bold">
            Quick Actions
          </v-card-title>
          <v-divider />
          <v-card-text>
            <v-row>
              <v-col cols="12" md="4" v-if="authStore.hasPermission('users.view')">
                <v-btn
                  to="/users"
                  color="primary"
                  size="large"
                  block
                  prepend-icon="mdi-account-multiple"
                  class="text-none"
                >
                  Manage Users
                </v-btn>
              </v-col>
              <v-col cols="12" md="4" v-if="authStore.hasPermission('roles.view')">
                <v-btn
                  to="/roles"
                  color="success"
                  size="large"
                  block
                  prepend-icon="mdi-shield-account"
                  class="text-none"
                >
                  Manage Roles
                </v-btn>
              </v-col>
              <v-col cols="12" md="4">
                <v-btn
                  to="/profile"
                  color="info"
                  size="large"
                  block
                  prepend-icon="mdi-account-edit"
                  class="text-none"
                >
                  Edit Profile
                </v-btn>
              </v-col>
            </v-row>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>
  </div>
</template>

<script setup>
import { useAuthStore } from '@/stores/auth'

const authStore = useAuthStore()
</script>
