<template>
  <v-layout>
    <v-navigation-drawer v-model="drawer" app class="bg-grey-lighten-5">
      <v-list density="compact" nav>
        <v-list-item
          prepend-icon="mdi-account-circle"
          :title="authStore.user?.name"
          :subtitle="authStore.user?.email"
          class="mb-2"
        />

        <v-divider class="mb-2" />

        <v-list-item
          to="/"
          prepend-icon="mdi-view-dashboard"
          title="Dashboard"
          value="dashboard"
        />

        <v-list-item
          v-if="authStore.hasPermission('users.view')"
          to="/users"
          prepend-icon="mdi-account-multiple"
          title="Users"
          value="users"
        />

        <v-list-item
          v-if="authStore.hasPermission('roles.view')"
          to="/roles"
          prepend-icon="mdi-shield-account"
          title="Roles"
          value="roles"
        />

        <v-list-item
          to="/profile"
          prepend-icon="mdi-account"
          title="Profile"
          value="profile"
        />

        <v-divider class="my-2" />

        <v-list-item
          @click="handleLogout"
          prepend-icon="mdi-logout"
          title="Logout"
          value="logout"
          class="text-red"
        />
      </v-list>
    </v-navigation-drawer>

    <v-app-bar app color="primary" dark>
      <v-app-bar-nav-icon @click="drawer = !drawer" />
      <v-toolbar-title class="font-weight-bold">
        PHP Starter - Fullstack Boilerplate
      </v-toolbar-title>
      <v-spacer />
      <v-chip class="mr-2" color="white" text-color="primary">
        <v-icon start>mdi-shield-account</v-icon>
        {{ authStore.user?.roles[0]?.name || 'User' }}
      </v-chip>
    </v-app-bar>

    <v-main class="bg-grey-lighten-4">
      <v-container fluid class="pa-6">
        <router-view />
      </v-container>
    </v-main>
  </v-layout>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const router = useRouter()
const authStore = useAuthStore()
const drawer = ref(true)

const handleLogout = async () => {
  await authStore.logout()
  router.push('/login')
}
</script>
