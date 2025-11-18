<template>
  <v-container fluid class="fill-height bg-gradient-to-br from-purple-500 to-pink-600">
    <v-row align="center" justify="center">
      <v-col cols="12" sm="8" md="6" lg="5">
        <v-card class="rounded-lg shadow-2xl" elevation="12">
          <v-card-title class="text-h4 font-bold text-center py-6 bg-primary text-white">
            Register
          </v-card-title>

          <v-card-text class="pa-8">
            <v-form @submit.prevent="handleRegister" ref="form">
              <v-text-field
                v-model="formData.name"
                label="Full Name"
                prepend-inner-icon="mdi-account"
                variant="outlined"
                :rules="[v => !!v || 'Name is required']"
                required
                class="mb-4"
              />

              <v-text-field
                v-model="formData.email"
                label="Email"
                type="email"
                prepend-inner-icon="mdi-email"
                variant="outlined"
                :rules="[
                  v => !!v || 'Email is required',
                  v => /.+@.+\..+/.test(v) || 'Email must be valid'
                ]"
                required
                class="mb-4"
              />

              <v-text-field
                v-model="formData.password"
                label="Password"
                :type="showPassword ? 'text' : 'password'"
                prepend-inner-icon="mdi-lock"
                :append-inner-icon="showPassword ? 'mdi-eye' : 'mdi-eye-off'"
                @click:append-inner="showPassword = !showPassword"
                variant="outlined"
                :rules="[
                  v => !!v || 'Password is required',
                  v => v.length >= 8 || 'Password must be at least 8 characters'
                ]"
                required
                class="mb-4"
              />

              <v-text-field
                v-model="formData.password_confirmation"
                label="Confirm Password"
                :type="showPasswordConfirm ? 'text' : 'password'"
                prepend-inner-icon="mdi-lock-check"
                :append-inner-icon="showPasswordConfirm ? 'mdi-eye' : 'mdi-eye-off'"
                @click:append-inner="showPasswordConfirm = !showPasswordConfirm"
                variant="outlined"
                :rules="[
                  v => !!v || 'Password confirmation is required',
                  v => v === formData.password || 'Passwords must match'
                ]"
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
                Register
              </v-btn>

              <div class="text-center">
                <router-link to="/login" class="text-primary text-decoration-none">
                  Already have an account? Login
                </router-link>
              </div>
            </v-form>
          </v-card-text>
        </v-card>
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

const formData = ref({
  name: '',
  email: '',
  password: '',
  password_confirmation: ''
})

const showPassword = ref(false)
const showPasswordConfirm = ref(false)
const loading = ref(false)
const error = ref(null)
const form = ref(null)

const handleRegister = async () => {
  const { valid } = await form.value.validate()
  if (!valid) return

  try {
    loading.value = true
    error.value = null
    await authStore.register(formData.value)
    router.push('/')
  } catch (err) {
    error.value = err.response?.data?.message || 'Registration failed. Please try again.'
  } finally {
    loading.value = false
  }
}
</script>
