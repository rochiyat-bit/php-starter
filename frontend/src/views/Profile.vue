<template>
  <div>
    <h1 class="text-h3 font-weight-bold mb-6">My Profile</h1>

    <v-row>
      <v-col cols="12" md="8">
        <v-card class="rounded-lg" elevation="3">
          <v-card-title class="text-h5 font-weight-bold">
            Profile Information
          </v-card-title>
          <v-divider />
          <v-card-text class="pa-6">
            <v-row>
              <v-col cols="12">
                <div class="text-caption text-grey">Name</div>
                <div class="text-h6">{{ authStore.user?.name }}</div>
              </v-col>
              <v-col cols="12">
                <div class="text-caption text-grey">Email</div>
                <div class="text-h6">{{ authStore.user?.email }}</div>
              </v-col>
              <v-col cols="12">
                <div class="text-caption text-grey">Role</div>
                <v-chip color="primary" class="text-capitalize">
                  {{ authStore.user?.roles[0]?.name }}
                </v-chip>
              </v-col>
              <v-col cols="12">
                <div class="text-caption text-grey">Status</div>
                <v-chip :color="authStore.user?.is_active ? 'success' : 'error'">
                  {{ authStore.user?.is_active ? 'Active' : 'Inactive' }}
                </v-chip>
              </v-col>
            </v-row>
          </v-card-text>
        </v-card>
      </v-col>

      <v-col cols="12" md="4">
        <v-card class="rounded-lg" elevation="3">
          <v-card-title class="text-h5 font-weight-bold">
            Account Stats
          </v-card-title>
          <v-divider />
          <v-card-text class="pa-6">
            <div class="text-center mb-4">
              <v-avatar color="primary" size="80">
                <v-icon size="40">mdi-account-circle</v-icon>
              </v-avatar>
            </div>
            <v-list density="compact">
              <v-list-item>
                <template #prepend>
                  <v-icon>mdi-shield-check</v-icon>
                </template>
                <v-list-item-title>Permissions</v-list-item-title>
                <template #append>
                  <v-chip size="small">{{ authStore.user?.permissions?.length || 0 }}</v-chip>
                </template>
              </v-list-item>
              <v-list-item>
                <template #prepend>
                  <v-icon>mdi-calendar</v-icon>
                </template>
                <v-list-item-title>Member Since</v-list-item-title>
                <template #append>
                  <span class="text-caption">
                    {{ new Date(authStore.user?.created_at).toLocaleDateString() }}
                  </span>
                </template>
              </v-list-item>
            </v-list>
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
