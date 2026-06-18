<template>
  <div>
    <!-- Header -->
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
      <div>
        <h1 class="text-3xl font-bold text-primary mb-1">แดชบอร์ด</h1>
        <p class="text-sm text-gray-500">ภาพรวมการประเมินผลงานพนักงาน</p>
      </div>
      <v-btn color="primary" prepend-icon="mdi-refresh" variant="tonal" @click="refresh" class="rounded-lg">
        รีเฟรช
      </v-btn>
    </div>

    <!-- Stats Cards -->
    <v-row class="mb-6">
      <v-col cols="12" sm="6" lg="3">
        <v-card class="pa-4 rounded-xl border-l-4 border-primary" elevation="2">
          <div class="flex items-start justify-between">
            <div>
              <div class="text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">พนักงานทั้งหมด</div>
              <div class="text-3xl font-bold text-primary">{{ stats.totalRatees + 200 }}</div>
              <div class="flex items-center gap-1 mt-2 text-green-600 text-xs">
                <v-icon size="14" color="success">mdi-arrow-up</v-icon>
                <span>+12% จากเดือนที่แล้ว</span>
              </div>
            </div>
            <v-avatar color="primary" variant="tonal" size="48" class="bg-blue-50">
              <v-icon size="24" color="primary">mdi-account-group</v-icon>
            </v-avatar>
          </div>
        </v-card>
      </v-col>
      <v-col cols="12" sm="6" lg="3">
        <v-card class="pa-4 rounded-xl border-l-4 border-secondary" elevation="2">
          <div class="flex items-start justify-between">
            <div>
              <div class="text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">ประเมินแล้ว</div>
              <div class="text-3xl font-bold text-secondary">{{ Math.floor(stats.totalRatees * 0.75) }}</div>
              <div class="flex items-center gap-1 mt-2 text-green-600 text-xs">
                <v-icon size="14" color="success">mdi-arrow-up</v-icon>
                <span>+8% จากเดือนที่แล้ว</span>
              </div>
            </div>
            <v-avatar color="secondary" variant="tonal" size="48" class="bg-teal-50">
              <v-icon size="24" color="secondary">mdi-clipboard-check</v-icon>
            </v-avatar>
          </div>
        </v-card>
      </v-col>
      <v-col cols="12" sm="6" lg="3">
        <v-card class="pa-4 rounded-xl border-l-4 border-accent" elevation="2">
          <div class="flex items-start justify-between">
            <div>
              <div class="text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">รอประเมิน</div>
              <div class="text-3xl font-bold text-accent">{{ Math.ceil(stats.totalRatees * 0.25) }}</div>
              <div class="flex items-center gap-1 mt-2 text-green-600 text-xs">
                <v-icon size="14" color="success">mdi-arrow-down</v-icon>
                <span>-5% จากเดือนที่แล้ว</span>
              </div>
            </div>
            <v-avatar color="accent" variant="tonal" size="48" class="bg-orange-50">
              <v-icon size="24" color="accent">mdi-clock-outline</v-icon>
            </v-avatar>
          </div>
        </v-card>
      </v-col>
      <v-col cols="12" sm="6" lg="3">
        <v-card class="pa-4 rounded-xl border-l-4 border-primary" elevation="2">
          <div class="flex items-start justify-between">
            <div>
              <div class="text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">คะแนนเฉลี่ย</div>
              <div class="text-3xl font-bold text-primary">{{ (stats.selfCompletionRate / 20).toFixed(1) }}</div>
              <div class="flex items-center gap-1 mt-2 text-green-600 text-xs">
                <v-icon size="14" color="success">mdi-arrow-up</v-icon>
                <span>+0.3 จากรอบที่แล้ว</span>
              </div>
            </div>
            <v-avatar color="primary" variant="tonal" size="48" class="bg-blue-50">
              <v-icon size="24" color="primary">mdi-trophy</v-icon>
            </v-avatar>
          </div>
        </v-card>
      </v-col>
    </v-row>

    <!-- Active Topic & Progress -->
    <v-row class="mb-6">
      <v-col cols="12" lg="8">
        <v-card class="pa-6 rounded-xl" elevation="2">
          <v-card-title class="text-lg font-semibold px-0 pt-0 text-primary">หัวข้อการประเมินปัจจุบัน</v-card-title>
          <div v-if="activeTopic" class="mt-4">
            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
              <div>
                <div class="text-lg font-semibold text-primary">{{ activeTopic.title }}</div>
                <div class="text-sm text-gray-500 flex items-center gap-1 mt-1">
                  <v-icon size="16" color="primary">mdi-calendar-range</v-icon>
                  {{ formatDate(activeTopic.startDate) }} — {{ formatDate(activeTopic.endDate) }}
                </div>
              </div>
              <v-chip :color="statusColor(activeTopic.status)" variant="tonal" size="small" class="w-fit rounded-lg">
                {{ statusText(activeTopic.status) }}
              </v-chip>
            </div>
            <v-divider class="mb-4" />
            <div class="space-y-3">
              <div v-for="ind in topicIndicators" :key="ind.id">
                <div class="flex items-center justify-between mb-1">
                  <span class="text-sm font-medium text-gray-700">{{ ind.name }}</span>
                  <span class="text-xs text-gray-500">น้ำหนัก: {{ ind.weight }}%</span>
                </div>
                <v-progress-linear :model-value="ind.weight * 3" color="primary" height="8" rounded />
              </div>
            </div>
          </div>
          <v-skeleton-loader v-else type="article, list-item-two-line" />
        </v-card>
      </v-col>

      <v-col cols="12" lg="4">
        <v-card class="pa-6 h-full rounded-xl" elevation="2">
          <v-card-title class="text-lg font-semibold px-0 pt-0 text-primary mb-4">ทำงานด่วน</v-card-title>
          <div class="space-y-3">
            <v-btn block color="primary" prepend-icon="mdi-clipboard-text" to="/ratee" variant="elevated" class="rounded-lg py-6" size="large">
              ประเมินตนเอง
            </v-btn>
            <v-btn v-if="['EVALUATOR','HR','ADMIN'].includes(role)" block color="secondary" prepend-icon="mdi-gavel" to="/evaluator" variant="elevated" class="rounded-lg py-5 text-white" size="large">
              ประเมินผู้รับการประเมิน
            </v-btn>
            <v-btn v-if="['HR','ADMIN'].includes(role)" block color="accent" prepend-icon="mdi-cog" to="/hr-admin" variant="elevated" class="rounded-lg py-5 text-white" size="large">
              จัดการการตั้งค่า
            </v-btn>
          </div>
        </v-card>
      </v-col>
    </v-row>

    <!-- Assignments Table -->
    <v-card class="pa-6 rounded-xl" elevation="2">
      <v-card-title class="text-lg font-semibold px-0 pt-0 flex items-center gap-2 text-primary mb-4">
        <v-icon color="primary">mdi-account-supervisor</v-icon>
        รายการมอบหมายการประเมิน
      </v-card-title>
      <v-data-table
        :headers="headers"
        :items="evaluationStore.assignments"
        density="comfortable"
        hover
        class="rounded-lg overflow-hidden"
      >
        <template #item.committee="{ item }">
          <div class="flex flex-wrap gap-1">
            <v-chip
              v-for="member in item.committee"
              :key="member.id"
              size="small"
              :color="member.role === 'Chairman' ? 'primary' : 'secondary'"
              variant="tonal"
              class="rounded-md"
            >
              {{ member.name }} ({{ roleLabel(member.role) }})
            </v-chip>
          </div>
        </template>
        <template #item.status="{ item }">
          <v-chip size="small" :color="getStatusColor(item)" variant="tonal" class="rounded-md">
            {{ getStatusText(item) }}
          </v-chip>
        </template>
      </v-data-table>
    </v-card>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useAuthStore } from '@/stores/auth'
import { useEvaluationStore } from '@/stores/evaluation'

const authStore = useAuthStore()
const evaluationStore = useEvaluationStore()

const role = computed(() => authStore.user?.role || 'RATEE')
const stats = computed(() => evaluationStore.progressStats)
const activeTopic = computed(() => evaluationStore.activeTopic)
const topicIndicators = computed(() => evaluationStore.topicIndicators(activeTopic.value?.id))

const headers = [
  { title: 'ผู้รับการประเมิน', key: 'rateeName', sortable: true },
  { title: 'คณะกรรมการ', key: 'committee', sortable: false },
  { title: 'สถานะ', key: 'status', sortable: false, align: 'center' }
]

function formatDate(dateStr) {
  if (!dateStr) return '-'
  return new Date(dateStr).toLocaleDateString('th-TH', { year: 'numeric', month: 'short', day: 'numeric' })
}

function statusColor(status) {
  const map = { active: 'success', upcoming: 'info', closed: 'error' }
  return map[status] || 'grey'
}

function statusText(status) {
  const map = { active: 'กำลังดำเนินการ', upcoming: 'เร็วๆ นี้', closed: 'ปิดแล้ว' }
  return map[status] || status
}

function roleLabel(role) {
  return role === 'Chairman' ? 'ประธาน' : 'กรรมการร่วม'
}

function getStatusColor(item) {
  const hasSelf = evaluationStore.selfAssessments.some(a => a.rateeId === item.rateeId)
  const hasEval = evaluationStore.evaluatorScores.some(s => s.rateeId === item.rateeId)
  if (hasEval) return 'success'
  if (hasSelf) return 'info'
  return 'warning'
}

function getStatusText(item) {
  const hasSelf = evaluationStore.selfAssessments.some(a => a.rateeId === item.rateeId)
  const hasEval = evaluationStore.evaluatorScores.some(s => s.rateeId === item.rateeId)
  if (hasEval) return 'เสร็จสิ้น'
  if (hasSelf) return 'ประเมินตนเองแล้ว'
  return 'รอดำเนินการ'
}

function refresh() {
  window.location.reload()
}
</script>

<style scoped>
.text-primary {
  color: #3B82F6;
}
.text-secondary {
  color: #14B8A1;
}
.text-accent {
  color: #F97316;
}
.border-primary {
  border-left-color: #3B82F6;
}
.border-secondary {
  border-left-color: #14B8A1;
}
.border-accent {
  border-left-color: #F97316;
}
.border-l-4 {
  border-left-width: 4px;
  border-left-style: solid;
}
.text-gray-500 {
  color: #6b7280;
}
.text-gray-700 {
  color: #374151;
}
.bg-blue-50 {
  background-color: #eff6ff;
}
.bg-teal-50 {
  background-color: #f0fdfa;
}
.bg-orange-50 {
  background-color: #fff7ed;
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
</style>
