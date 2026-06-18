<template>
  <v-app-bar color="primary" density="comfortable" elevation="2" class="px-2">
    <v-app-bar-nav-icon color="white" @click="drawer = !drawer" class="d-lg-none" />
    <v-toolbar-title class="text-white font-semibold flex items-center gap-2">
      <v-icon size="28" class="mr-2 text-accent">mdi-clipboard-check-outline</v-icon>
      ระบบประเมินบุคลากร
    </v-toolbar-title>
    <v-spacer />
    <v-btn icon color="white" variant="text" class="mr-2">
      <v-icon>mdi-bell-outline</v-icon>
      <v-badge color="accent" content="3" offset-x="12" offset-y="12" />
    </v-btn>
    <v-menu location="bottom end">
      <template #activator="{ props }">
        <v-btn v-bind="props" variant="text" color="white" class="text-none">
          <v-avatar size="32" class="mr-2" color="accent">
            <span class="text-white font-bold text-sm">{{ initials }}</span>
          </v-avatar>
          <span class="hidden sm:inline">{{ userName }}</span>
          <v-icon end>mdi-chevron-down</v-icon>
        </v-btn>
      </template>
      <v-list density="compact" min-width="180" rounded="lg">
        <v-list-item prepend-icon="mdi-account-outline" title="โปรไฟล์ของฉัน" to="/ratee" />
        <v-list-item prepend-icon="mdi-cog-outline" title="ตั้งค่า" to="/settings" />
        <v-divider />
        <v-list-item prepend-icon="mdi-logout" title="ออกจากระบบ" @click="handleLogout" />
      </v-list>
    </v-menu>
  </v-app-bar>

  <v-navigation-drawer v-model="drawer" color="surface" border="0" class="shadow-xl">
    <div class="p-4">
      <div class="flex items-center gap-3 mb-6 px-2">
        <v-avatar color="primary" size="40">
          <v-icon color="white">mdi-shield-account</v-icon>
        </v-avatar>
        <div>
          <div class="font-semibold text-surface-800 text-sm">{{ userName }}</div>
          <div class="text-xs text-surface-400 uppercase tracking-wide">{{ userRoleLabel }}</div>
        </div>
      </div>

      <v-list density="compact" nav rounded="lg" class="bg-gray-50">
        <v-list-item
          v-for="item in navItems"
          :key="item.to"
          :to="item.to"
          :prepend-icon="item.icon"
          :title="item.title"
          color="primary"
          class="mb-1"
          :class="{ 'v-list-item--active': $route.path === item.to }"
        />
      </v-list>
    </div>

    <template #append>
      <div class="p-4 text-xs text-surface-400 text-center border-t">
        <div class="flex items-center justify-center gap-2 mb-2">
          <span class="w-2 h-2 rounded-full bg-primary"></span>
          <span class="w-2 h-2 rounded-full bg-secondary"></span>
          <span class="w-2 h-2 rounded-full bg-accent"></span>
        </div>
        v1.0.0 &copy; {{ new Date().getFullYear() + 543 }}
      </div>
    </template>
  </v-navigation-drawer>

  <v-main class="bg-gray-50 min-h-screen">
    <div class="p-4 md:p-6 lg:p-8 max-w-7xl mx-auto">
      <slot />
    </div>
  </v-main>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const route = useRoute()
const router = useRouter()
const authStore = useAuthStore()

const drawer = ref(true)

const userName = computed(() => authStore.user?.name || 'ผู้ใช้')
const userRole = computed(() => authStore.user?.role || 'RATEE')
const initials = computed(() => {
  const name = userName.value || 'U'
  return name.slice(0, 2).toUpperCase()
})

const userRoleLabel = computed(() => {
  const map = { ADMIN: 'ผู้ดูแลระบบ', HR: 'ฝ่ายบุคคล', EVALUATOR: 'กรรมการ', RATEE: 'ผู้รับการประเมิน' }
  return map[userRole.value] || userRole.value
})

const navItems = computed(() => {
  const role = userRole.value
  const items = [
    { title: 'แดชบอร์ด', icon: 'mdi-view-dashboard-outline', to: '/' }
  ]

  if (['HR', 'ADMIN'].includes(role)) {
    items.push({ title: 'ฝ่ายบุคคล / ผู้ดูแล', icon: 'mdi-account-cog-outline', to: '/hr-admin' })
  }

  if (['RATEE', 'HR', 'ADMIN'].includes(role)) {
    items.push({ title: 'การประเมินของฉัน', icon: 'mdi-clipboard-text-outline', to: '/ratee' })
  }

  if (['EVALUATOR', 'HR', 'ADMIN'].includes(role)) {
    items.push({ title: 'แผงกรรมการ', icon: 'mdi-gavel', to: '/evaluator' })
  }

  if (['HR', 'ADMIN'].includes(role)) {
    items.push({ title: 'รายงานผล', icon: 'mdi-file-chart-outline', to: '/reports' })
    items.push({ title: 'ตั้งค่าระบบ', icon: 'mdi-cog-outline', to: '/settings' })
  }

  return items
})

function handleLogout() {
  authStore.logout()
  router.push({ name: 'Login' })
}
</script>

<style scoped>
.border-t {
  border-top-width: 1px;
  border-top-style: solid;
}
.bg-primary {
  background-color: #3B82F6;
}
.bg-secondary {
  background-color: #14B8A1;
}
.bg-accent {
  background-color: #F97316;
}
.text-gray-50 {
  background-color: #f9fafb;
}
.text-surface-400 {
  color: #9ca3af;
}
.text-surface-800 {
  color: #1e293b;
}
</style>
