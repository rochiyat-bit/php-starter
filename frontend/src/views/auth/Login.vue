<template>
  <v-container fluid class="fill-height bg-gradient-to-br from-blue-500 to-purple-600">
    <v-row align="center" justify="center">
      <v-col cols="12" sm="8" md="5" lg="4">
        <v-card class="rounded-lg shadow-2xl" elevation="12">
          <v-card-title class="text-h4 font-bold text-center py-6 bg-primary text-white">
            Login
          </v-card-title>

          <v-card-text class="pa-8">
            <v-form @submit.prevent="handleLogin" ref="form">
              <v-text-field
                v-model="credentials.email"
                label="Email"
                type="email"
                prepend-inner-icon="mdi-email"
                variant="outlined"
                :rules="[v => !!v || 'Email is required', v => /.+@.+\..+/.test(v) || 'Email must be valid']"
                required
                class="mb-4"
              />

              <v-text-field
                v-model="credentials.password"
                label="Password"
                :type="showPassword ? 'text' : 'password'"
                prepend-inner-icon="mdi-lock"
                :append-inner-icon="showPassword ? 'mdi-eye' : 'mdi-eye-off'"
                @click:append-inner="showPassword = !showPassword"
                variant="outlined"
                :rules="[v => !!v || 'Password is required']"
                required
                class="mb-2"
              />

              <v-alert
                v-if="error"
                type="error"
                variant="tonal"
                class="mb-4"
                closable
                @click:close="error = null"
              >
                {{ error }}
              </v-alert>

              <v-btn
                type="submit"
                color="primary"
                size="large"
                block
                :loading="loading"
                class="mb-4 text-none font-weight-bold"
              >
                Login
              </v-btn>

              <div class="text-center">
                <router-link to="/register" class="text-primary text-decoration-none">
                  Don't have an account? Register
                </router-link>
              </div>
            </v-form>
          </v-card-text>
        </v-card>

        <div class="text-center mt-6 text-white">
          <p class="text-caption">Demo Credentials:</p>
          <p class="text-body-2">Admin: admin@example.com / password</p>
          <p class="text-body-2">Manager: manager@example.com / password</p>
          <p class="text-body-2">User: user@example.com / password</p>
        </div>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const router = useRouter()
const authStore = useAuthStore()

const credentials = ref({
  email: '',
  password: ''
})

const showPassword = ref(false)
const loading = ref(false)
const error = ref(null)
const form = ref(null)

const handleLogin = async () => {
  const { valid } = await form.value.validate()
  if (!valid) return

  try {
    loading.value = true
    error.value = null
    await authStore.login(credentials.value)
    router.push('/')
  } catch (err) {
    error.value = err.response?.data?.message || 'Login failed. Please try again.'
  } finally {
    loading.value = false
  }
}
</script>
