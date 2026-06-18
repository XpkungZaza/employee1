<template>
  <v-card class="pa-6 pa-md-8 rounded-xl border-2 border-primary" elevation="4">
    <div class="text-center mb-6">
      <div class="flex justify-center mb-4">
        <v-avatar color="primary" size="72" class="border-4 border-accent">
          <v-icon size="40" color="white">mdi-clipboard-check-outline</v-icon>
        </v-avatar>
      </div>
      <h1 class="text-3xl font-bold text-primary mb-2">ยินดีต้อนรับ</h1>
      <p class="text-sm text-gray-500">เข้าสู่ระบบประเมินบุคลากร</p>
    </div>

    <v-form ref="formRef" v-model="isValid" @submit.prevent="handleLogin">
      <v-text-field
        v-model="form.username"
        label="ชื่อผู้ใช้"
        prepend-inner-icon="mdi-account-outline"
        :rules="[rules.required, rules.minLength(3)]"
        autocomplete="username"
        class="mb-2"
        variant="outlined"
        color="primary"
      />

      <v-text-field
        v-model="form.password"
        label="รหัสผ่าน"
        prepend-inner-icon="mdi-lock-outline"
        :type="showPassword ? 'text' : 'password'"
        :append-inner-icon="showPassword ? 'mdi-eye-off' : 'mdi-eye'"
        :rules="[rules.required, rules.minLength(6)]"
        autocomplete="current-password"
        class="mb-4"
        @click:append-inner="showPassword = !showPassword"
        variant="outlined"
        color="primary"
      />

      <div class="flex items-center justify-between mb-6">
        <v-checkbox v-model="form.remember" label="จดจำฉันไว้" density="compact" hide-details color="primary" />
        <a href="#" class="text-xs text-primary hover:underline">ลืมรหัสผ่าน?</a>
      </div>

      <v-btn
        type="submit"
        color="primary"
        size="large"
        block
        :loading="authStore.loading"
        :disabled="!isValid"
        class="rounded-lg py-6"
        prepend-icon="mdi-login"
      >
        เข้าสู่ระบบ
      </v-btn>

      <v-alert
        v-if="authStore.error"
        type="error"
        variant="tonal"
        density="compact"
        class="mt-4 rounded-lg"
      >
        {{ authStore.error }}
      </v-alert>
    </v-form>

    <v-divider class="my-6" />

    <div class="text-center text-xs text-gray-500">
      <p class="mb-3 font-medium">ข้อมูลสำหรับทดลอง:</p>
      <div class="flex flex-wrap justify-center gap-2">
        <v-chip size="small" variant="outlined" color="primary" class="rounded-md">admin / admin</v-chip>
        <v-chip size="small" variant="outlined" color="primary" class="rounded-md">hr / hr</v-chip>
        <v-chip size="small" variant="outlined" color="primary" class="rounded-md">eval / eval</v-chip>
        <v-chip size="small" variant="outlined" color="primary" class="rounded-md">user / user</v-chip>
      </div>
    </div>

    <!-- Theme Indicator -->
    <div class="mt-6 pt-4 border-t border-gray-200">
      <div class="flex justify-center items-center gap-2 text-xs text-gray-400">
        <span class="w-3 h-3 rounded-full bg-primary"></span>
        <span>Modern Blue</span>
        <span class="w-3 h-3 rounded-full bg-secondary"></span>
        <span>Teal</span>
        <span class="w-3 h-3 rounded-full bg-accent"></span>
        <span>Coral</span>
      </div>
    </div>
  </v-card>
</template>

<script setup>
import { reactive, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { rules } from '@/utils/validation'

const route = useRoute()
const router = useRouter()
const authStore = useAuthStore()

const formRef = ref(null)
const isValid = ref(false)
const showPassword = ref(false)

const form = reactive({
  username: '',
  password: '',
  remember: false
})

async function handleLogin() {
  const { valid } = await formRef.value.validate()
  if (!valid) return

  const result = await authStore.login({
    username: form.username,
    password: form.password
  })

  if (result.success) {
    const redirect = route.query.redirect || '/'
    router.push(redirect)
  }
}
</script>

<style scoped>
.text-primary {
  color: #3B82F6;
}
.bg-primary {
  background-color: #3B82F6;
}
.bg-secondary {
  background-color: #14B8A1;
}
.bg-accent {
  color: #F97316;
}
.border-primary {
  border-color: #3B82F6;
}
.border-accent {
  border-color: #F97316;
}
.border-gray-200 {
  border-color: #e5e7eb;
}
.text-gray-400 {
  color: #9ca3af;
}
.text-gray-500 {
  color: #6b7280;
}
.rounded-xl {
  border-radius: 12px;
}
.rounded-lg {
  border-radius: 8px;
}
.rounded-md {
  border-radius: 6px;
}
.rounded-full {
  border-radius: 9999px;
}
.border-2 {
  border-width: 2px;
  border-style: solid;
}
.border-4 {
  border-width: 4px;
  border-style: solid;
}
.border-t {
  border-top-width: 1px;
  border-top-style: solid;
}
</style>
