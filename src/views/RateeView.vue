<template>
  <div>
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
      <div>
        <h1 class="text-3xl font-bold text-primary mb-1">การประเมินของฉัน</h1>
        <p class="text-sm text-gray-500">ประเมินตนเองและจัดการข้อมูลส่วนตัว</p>
      </div>
      <div class="flex gap-2">
        <v-btn color="primary" prepend-icon="mdi-file-export" variant="outlined" class="rounded-lg" @click="exportPdf">
          Export PDF
        </v-btn>
      </div>
    </div>

    <!-- Profile Card -->
    <v-card class="pa-6 mb-6 rounded-xl" elevation="2">
      <v-card-title class="text-lg font-semibold px-0 pt-0 flex items-center gap-2 text-primary">
        <v-icon color="primary">mdi-account-circle</v-icon>
        ข้อมูลส่วนตัว
      </v-card-title>
      <v-form ref="profileFormRef" v-model="profileValid" class="mt-4">
        <v-row>
          <v-col cols="12" sm="6">
            <v-text-field v-model="profile.firstName" label="ชื่อจริง" :rules="[rules.required]" />
          </v-col>
          <v-col cols="12" sm="6">
            <v-text-field v-model="profile.lastName" label="นามสกุล" :rules="[rules.required]" />
          </v-col>
          <v-col cols="12" sm="6">
            <v-text-field v-model="profile.email" label="อีเมล" :rules="[rules.required, rules.email]" />
          </v-col>
          <v-col cols="12" sm="6">
            <v-text-field v-model="profile.department" label="แผนก/หน่วยงาน" :rules="[rules.required]" />
          </v-col>
          <v-col cols="12" sm="6">
            <v-text-field v-model="profile.position" label="ตำแหน่ง" :rules="[rules.required]" />
          </v-col>
          <v-col cols="12" sm="6">
            <v-text-field v-model="profile.employeeId" label="รหัสพนักงาน" :rules="[rules.required]" />
          </v-col>
        </v-row>
        <v-btn color="primary" class="mt-2 rounded-lg" prepend-icon="mdi-content-save" @click="saveProfile">
          บันทึกข้อมูล
        </v-btn>
      </v-form>
    </v-card>

    <!-- Self-Assessment Stepper -->
    <v-card class="pa-6 mb-6 rounded-xl" elevation="2">
      <v-card-title class="text-lg font-semibold px-0 pt-0 flex items-center gap-2 text-primary">
        <v-icon color="primary">mdi-clipboard-text</v-icon>
        แบบประเมินตนเอง
      </v-card-title>

      <div class="mt-4 mb-4">
        <div class="flex items-center justify-between mb-2">
          <span class="text-sm font-medium text-gray-700">ความคืบหน้า</span>
          <span class="text-sm font-bold text-primary">{{ completionPercent }}%</span>
        </div>
        <v-progress-linear :model-value="completionPercent" color="primary" height="12" rounded />
      </div>

      <v-stepper v-model="step" alt-labels class="elevation-0 bg-transparent">
        <v-stepper-header class="elevation-0">
          <v-stepper-item
            v-for="(ind, idx) in indicators"
            :key="ind.id"
            :value="idx + 1"
            :title="`ตัวชี้วัด ${idx + 1}`"
            :complete="isStepComplete(idx + 1)"
            color="primary"
          />
        </v-stepper-header>

        <v-stepper-window>
          <v-stepper-window-item
            v-for="(ind, idx) in indicators"
            :key="ind.id"
            :value="idx + 1"
          >
            <div class="py-4">
              <div class="mb-4">
                <div class="text-base font-semibold text-primary">{{ ind.name }}</div>
                <div class="text-sm text-gray-500 mt-1">{{ ind.description }}</div>
                <div class="flex gap-2 mt-2">
                  <v-chip size="small" color="primary" variant="tonal" class="rounded-md">น้ำหนัก: {{ ind.weight }}%</v-chip>
                  <v-chip size="small" color="secondary" variant="tonal" class="rounded-md">
                    {{ ind.scoringType === 'scale' ? 'มาตราส่วน 1-4' : 'ใช่/ไม่ใช่' }}
                  </v-chip>
                </div>
              </div>

              <!-- Scale Scoring -->
              <div v-if="ind.scoringType === 'scale'" class="mb-4">
                <div class="text-sm font-medium text-gray-700 mb-2">คะแนนประเมินตนเอง</div>
                <v-btn-toggle v-model="assessmentForm.scores[ind.id]" color="primary" variant="outlined" divided class="flex-wrap">
                  <v-btn :value="1" class="flex-col items-start px-4 py-2 h-auto">
                    <div class="text-lg font-bold">1</div>
                    <div class="text-xs text-left normal-case whitespace-normal max-w-[120px]">ต่ำกว่าที่คาดหวังมาก</div>
                  </v-btn>
                  <v-btn :value="2" class="flex-col items-start px-4 py-2 h-auto">
                    <div class="text-lg font-bold">2</div>
                    <div class="text-xs text-left normal-case whitespace-normal max-w-[120px]">ต่ำกว่าที่คาดหวัง</div>
                  </v-btn>
                  <v-btn :value="3" class="flex-col items-start px-4 py-2 h-auto">
                    <div class="text-lg font-bold">3</div>
                    <div class="text-xs text-left normal-case whitespace-normal max-w-[120px]">ตรงตามที่คาดหวัง</div>
                  </v-btn>
                  <v-btn :value="4" class="flex-col items-start px-4 py-2 h-auto">
                    <div class="text-lg font-bold">4</div>
                    <div class="text-xs text-left normal-case whitespace-normal max-w-[120px]">เกินกว่าที่คาดหวัง</div>
                  </v-btn>
                </v-btn-toggle>
              </div>

              <!-- Binary Scoring -->
              <div v-else class="mb-4">
                <div class="text-sm font-medium text-gray-700 mb-2">คะแนนประเมินตนเอง</div>
                <v-btn-toggle v-model="assessmentForm.scores[ind.id]" color="primary" variant="outlined" divided>
                  <v-btn :value="true">ใช่</v-btn>
                  <v-btn :value="false">ไม่ใช่</v-btn>
                </v-btn-toggle>
              </div>

              <v-textarea
                v-model="assessmentForm.comments[ind.id]"
                label="ความคิดเห็นเพิ่มเติม"
                rows="3"
                :rules="[rules.maxLength(1000)]"
                placeholder="อธิบายถึงประสิทธิภาพในการทำงานของคุณ..."
              />

              <!-- Evidence Uploader -->
              <div class="mt-4">
                <div class="text-sm font-medium text-gray-700 mb-2">หลักฐานประกอบ</div>
                <EvidenceUploader
                  v-model="assessmentForm.evidence[ind.id]"
                  :allowed-types="ind.evidenceType"
                />
              </div>
            </div>
          </v-stepper-window-item>
        </v-stepper-window>

        <v-stepper-actions
          :disabled="false"
          @click:prev="step--"
          @click:next="step++"
        >
          <template #prev>
            <v-btn variant="text" :disabled="step === 1" @click="step--">ก่อนหน้า</v-btn>
          </template>
          <template #next>
            <v-btn v-if="step < indicators.length" color="primary" @click="step++">ถัดไป</v-btn>
            <v-btn v-else color="success" prepend-icon="mdi-check" @click="submitAssessment">ส่งประเมิน</v-btn>
          </template>
        </v-stepper-actions>
      </v-stepper>
    </v-card>

    <!-- Committee Feedback -->
    <v-card class="pa-6 rounded-xl" elevation="2">
      <v-card-title class="text-lg font-semibold px-0 pt-0 flex items-center gap-2 text-primary">
        <v-icon color="primary">mdi-message-text</v-icon>
        ผลประเมินจากคณะกรรมการ
      </v-card-title>
      <div v-if="committeeFeedback" class="mt-4">
        <v-alert type="info" variant="tonal" class="mb-4 rounded-lg">
          <div class="font-semibold mb-1">ความคิดเห็นโดยรวม</div>
          <div class="text-sm">{{ committeeFeedback.comment }}</div>
        </v-alert>
        <div class="grid grid-cols-2 md:grid-cols-4 gap-3">
          <div v-for="score in committeeFeedback.scores" :key="score.indicatorId" class="bg-blue-50 rounded-lg p-3 text-center border border-blue-100">
            <div class="text-xs text-gray-500">{{ score.name }}</div>
            <div class="text-xl font-bold text-primary">{{ score.value }}</div>
          </div>
        </div>
      </div>
      <v-alert v-else type="warning" variant="tonal" class="mt-4 rounded-lg">
        ยังไม่มีผลประเมิน คณะกรรมการยังไม่ได้ดำเนินการประเมิน
      </v-alert>
    </v-card>

    <!-- Export / Print Area (hidden) -->
    <div id="print-area" class="d-none">
      <h2 class="text-xl font-bold mb-4">รายงานการประเมินตนเอง</h2>
      <div class="mb-4">
        <strong>ชื่อ:</strong> {{ profile.firstName }} {{ profile.lastName }}<br>
        <strong>แผนก:</strong> {{ profile.department }}<br>
        <strong>ตำแหน่ง:</strong> {{ profile.position }}
      </div>
      <table class="w-full border-collapse border border-gray-300">
        <thead>
          <tr class="bg-gray-100">
            <th class="border p-2 text-left">ตัวชี้วัด</th>
            <th class="border p-2 text-left">คะแนน</th>
            <th class="border p-2 text-left">ความคิดเห็น</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="ind in indicators" :key="ind.id">
            <td class="border p-2">{{ ind.name }}</td>
            <td class="border p-2">{{ assessmentForm.scores[ind.id] ?? '-' }}</td>
            <td class="border p-2">{{ assessmentForm.comments[ind.id] || '-' }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup>
import { reactive, ref, computed } from 'vue'
import { useAuthStore } from '@/stores/auth'
import { useEvaluationStore } from '@/stores/evaluation'
import { rules } from '@/utils/validation'
import EvidenceUploader from '@/components/EvidenceUploader.vue'

const authStore = useAuthStore()
const evaluationStore = useEvaluationStore()

const profileFormRef = ref(null)
const profileValid = ref(false)
const step = ref(1)

const profile = reactive({
  firstName: 'สมชาย',
  lastName: 'ใจดี',
  email: 'somchai.jaidee@company.com',
  department: 'IT',
  position: 'Senior Developer',
  employeeId: 'EMP-001'
})

const assessmentForm = reactive({
  scores: {},
  comments: {},
  evidence: {}
})

const indicators = computed(() => evaluationStore.topicIndicators(evaluationStore.activeTopic?.id))

const completionPercent = computed(() => {
  if (!indicators.value.length) return 0
  const answered = indicators.value.filter(ind => assessmentForm.scores[ind.id] !== undefined).length
  return Math.round((answered / indicators.value.length) * 100)
})

const committeeFeedback = computed(() => {
  const feedback = evaluationStore.evaluatorScores.find(
    s => s.rateeId === authStore.user?.sub && s.topicId === evaluationStore.activeTopic?.id
  )
  if (!feedback) return null
  return {
    comment: feedback.overallComment || 'ประสิทธิภาพดีเยี่ยยในทุกตัวชี้วัด ขอแสดงความยินดี!',
    scores: Object.entries(feedback.scores || {}).map(([id, val]) => ({
      indicatorId: id,
      name: indicators.value.find(i => String(i.id) === id)?.name || id,
      value: val
    }))
  }
})

function isStepComplete(stepNum) {
  const ind = indicators.value[stepNum - 1]
  if (!ind) return false
  return assessmentForm.scores[ind.id] !== undefined
}

async function saveProfile() {
  const { valid } = await profileFormRef.value.validate()
  if (!valid) return
  alert('บันทึกข้อมูลเรียบร้อยแล้ว!')
}

function submitAssessment() {
  const payload = {
    rateeId: authStore.user?.sub,
    topicId: evaluationStore.activeTopic?.id,
    scores: assessmentForm.scores,
    comments: assessmentForm.comments,
    evidence: assessmentForm.evidence,
    submittedAt: new Date().toISOString()
  }
  evaluationStore.saveSelfAssessment(payload)
  alert('ส่งการประเมินตนเองเรียบร้อยแล้ว!')
}

function exportPdf() {
  window.print()
}
</script>

<style scoped>
.text-primary {
  color: #3B82F6;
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
.border-blue-100 {
  border-color: #dbeafe;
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
