<template>
  <div>
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
      <div>
        <h1 class="text-3xl font-bold text-primary mb-1">แผงกรรมการ</h1>
        <p class="text-sm text-gray-500">ตรวจสอบและให้คะแนนผู้รับการประเมิน</p>
      </div>
    </div>

    <!-- Ratee Selection Grid -->
    <v-card v-if="!selectedRatee" class="pa-6 rounded-xl" elevation="2">
      <v-card-title class="text-lg font-semibold px-0 pt-0 flex items-center gap-2 text-primary">
        <v-icon color="primary">mdi-account-multiple</v-icon>
        รายชื่อผู้รับการประเมินที่มอบหมาย
      </v-card-title>
      <v-row class="mt-4">
        <v-col v-for="ratee in assignedRatees" :key="ratee.rateeId" cols="12" sm="6" lg="4">
          <v-card variant="outlined" class="hover:shadow-lg transition-all cursor-pointer rounded-lg border-2" :class="getRateeBorderClass(ratee)" @click="selectRatee(ratee)">
            <v-card-item>
              <template #prepend>
                <v-avatar color="primary" size="48">
                  <span class="text-white font-bold">{{ getInitials(ratee.rateeName) }}</span>
                </v-avatar>
              </template>
              <v-card-title class="text-base">{{ ratee.rateeName }}</v-card-title>
              <v-card-subtitle>
                <v-chip size="small" :color="getRateeStatusColor(ratee)" variant="tonal" class="rounded-md">
                  {{ getRateeStatusText(ratee) }}
                </v-chip>
              </v-card-subtitle>
            </v-card-item>
            <v-card-text>
              <div class="text-sm text-gray-500">
                คณะกรรมการ: {{ ratee.committee.map(c => c.name).join(', ') }}
              </div>
            </v-card-text>
            <v-card-actions>
              <v-btn variant="text" color="primary" prepend-icon="mdi-arrow-right" class="text-primary">
                เริ่มประเมิน
              </v-btn>
            </v-card-actions>
          </v-card>
        </v-col>
      </v-row>
      <v-alert v-if="assignedRatees.length === 0" type="info" variant="tonal" class="mt-4 rounded-lg">
        ไม่มีผู้รับการประเมินที่มอบหมายให้คุณในขณะนี้
      </v-alert>
    </v-card>

    <!-- Assessment Workbench -->
    <div v-else>
      <div class="flex items-center gap-2 mb-4">
        <v-btn variant="text" prepend-icon="mdi-arrow-left" class="text-primary" @click="selectedRatee = null">
          กลับไปรายการ
        </v-btn>
        <span class="text-lg font-semibold text-primary">กำลังประเมิน: {{ selectedRatee.rateeName }}</span>
      </div>

      <v-row>
        <!-- Left: Ratee Evidence & Self Scores -->
        <v-col cols="12" lg="5">
          <v-card class="pa-4 mb-4 rounded-xl" elevation="2">
            <v-card-title class="text-base font-semibold px-0 pt-0 text-primary">การประเมินตนเองของผู้รับการประเมิน</v-card-title>
            <div v-if="rateeSelfAssessment" class="mt-3 space-y-4">
              <div v-for="ind in indicators" :key="ind.id" class="p-3 bg-blue-50 rounded-lg border border-blue-100">
                <div class="text-sm font-medium text-primary">{{ ind.name }}</div>
                <div class="flex items-center gap-2 mt-1">
                  <v-chip size="small" color="primary" variant="tonal" class="rounded-md">
                    ประเมินตนเอง: {{ rateeSelfAssessment.scores?.[ind.id] ?? '-' }}
                  </v-chip>
                </div>
                <div v-if="rateeSelfAssessment.comments?.[ind.id]" class="text-xs text-gray-500 mt-2">
                  "{{ rateeSelfAssessment.comments[ind.id] }}"
                </div>
                <div v-if="rateeSelfAssessment.evidence?.[ind.id]?.url" class="mt-2">
                  <a :href="rateeSelfAssessment.evidence[ind.id].url" target="_blank" class="text-xs text-primary hover:underline flex items-center gap-1">
                    <v-icon size="14">mdi-link-variant</v-icon>
                    ดูหลักฐาน
                  </a>
                </div>
                <div v-if="rateeSelfAssessment.evidence?.[ind.id]?.fileName" class="mt-2 text-xs text-gray-500 flex items-center gap-1">
                  <v-icon size="14">mdi-paperclip</v-icon>
                  {{ rateeSelfAssessment.evidence[ind.id].fileName }}
                </div>
              </div>
            </div>
            <v-alert v-else type="warning" variant="tonal" class="mt-3 rounded-lg">
              ผู้รับการประเมินยังไม่ได้ส่งการประเมินตนเอง
            </v-alert>
          </v-card>
        </v-col>

        <!-- Right: Grading Form -->
        <v-col cols="12" lg="7">
          <v-card class="pa-4 rounded-xl" elevation="2">
            <v-card-title class="text-base font-semibold px-0 pt-0 flex items-center gap-2 text-primary">
              <v-icon color="primary">mdi-gavel</v-icon>
              การให้คะแนนจากคณะกรรมการ
            </v-card-title>

            <v-form ref="gradeFormRef" v-model="gradeValid" class="mt-4">
              <div v-for="ind in indicators" :key="ind.id" class="mb-6 pb-6 border-b border-gray-100 last:border-0">
                <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                  <div class="text-sm font-semibold text-primary">{{ ind.name }}</div>
                  <v-chip size="small" color="secondary" variant="tonal" class="rounded-md">น้ำหนัก: {{ ind.weight }}%</v-chip>
                </div>
                <div class="text-xs text-gray-500 mb-3">{{ ind.description }}</div>

                <!-- Scale -->
                <div v-if="ind.scoringType === 'scale'">
                  <div class="text-xs font-medium text-gray-600 mb-2">คะแนนคณะกรรมการ</div>
                  <v-btn-toggle v-model="gradeForm.scores[ind.id]" color="primary" variant="outlined" divided class="flex-wrap">
                    <v-btn :value="1" class="flex-col items-start px-3 py-2 h-auto">
                      <div class="text-base font-bold">1</div>
                      <div class="text-xs text-left normal-case whitespace-normal max-w-[100px]">ต่ำมาก</div>
                    </v-btn>
                    <v-btn :value="2" class="flex-col items-start px-3 py-2 h-auto">
                      <div class="text-base font-bold">2</div>
                      <div class="text-xs text-left normal-case whitespace-normal max-w-[100px]">ต่ำ</div>
                    </v-btn>
                    <v-btn :value="3" class="flex-col items-start px-3 py-2 h-auto">
                      <div class="text-base font-bold">3</div>
                      <div class="text-xs text-left normal-case whitespace-normal max-w-[100px]">ตรงตาม</div>
                    </v-btn>
                    <v-btn :value="4" class="flex-col items-start px-3 py-2 h-auto">
                      <div class="text-base font-bold">4</div>
                      <div class="text-xs text-left normal-case whitespace-normal max-w-[100px]">เกินกว่า</div>
                    </v-btn>
                  </v-btn-toggle>
                </div>

                <!-- Binary -->
                <div v-else>
                  <div class="text-xs font-medium text-gray-600 mb-2">คะแนนคณะกรรมการ</div>
                  <v-btn-toggle v-model="gradeForm.scores[ind.id]" color="primary" variant="outlined" divided>
                    <v-btn :value="true">ใช่</v-btn>
                    <v-btn :value="false">ไม่ใช่</v-btn>
                  </v-btn-toggle>
                </div>

                <v-textarea
                  v-model="gradeForm.comments[ind.id]"
                  label="ความคิดเห็น (ไม่บังคับ)"
                  rows="2"
                  density="compact"
                  class="mt-3"
                  :rules="[rules.maxLength(500)]"
                />
              </div>

              <v-divider class="my-4" />

              <v-textarea
                v-model="gradeForm.overallComment"
                label="ความคิดเห็นโดยรวม"
                rows="4"
                :rules="[rules.required, rules.maxLength(2000)]"
                placeholder="ให้การประเมินโดยรวมและข้อเสนอแนะ..."
              />

              <div class="mt-4">
                <div class="text-sm font-medium text-gray-700 mb-2">ลายเซ็นดิจิทัล</div>
                <SignaturePad ref="signatureRef" v-model="gradeForm.signature" />
              </div>

              <div class="flex gap-3 mt-6">
                <v-btn color="primary" prepend-icon="mdi-content-save" variant="outlined" class="rounded-lg" @click="saveDraft">
                  บันทึกร่าง
                </v-btn>
                <v-btn color="success" prepend-icon="mdi-check-circle" class="rounded-lg" @click="openConfirmModal">
                  ส่งประเมิน
                </v-btn>
              </div>
            </v-form>
          </v-card>
        </v-col>
      </v-row>
    </div>

    <!-- Confirmation Modal -->
    <v-dialog v-model="confirmModal" max-width="500" persistent>
      <v-card class="pa-6 rounded-xl">
        <v-card-title class="text-lg font-semibold flex items-center gap-2 text-warning">
          <v-icon color="warning">mdi-alert-circle</v-icon>
          ยืนยันการส่ง
        </v-card-title>
        <v-card-text>
          <p class="text-sm text-gray-600 mb-4">
            คุณกำลังจะส่งการประเมินสำหรับ <strong>{{ selectedRatee?.rateeName }}</strong>
            เมื่อส่งแล้ว การประเมินนี้จะถูกล็อคและไม่สามารถแก้ไขได้
          </p>
          <v-list density="compact" class="bg-blue-50 rounded-lg mb-4 border border-blue-100">
            <v-list-item
              v-for="ind in indicators"
              :key="ind.id"
              :title="ind.name"
              :subtitle="`คะแนนของคุณ: ${gradeForm.scores[ind.id] ?? 'ยังไม่ให้คะแนน'}`"
            />
          </v-list>
          <v-alert v-if="!gradeForm.signature" type="error" variant="tonal" density="compact" class="rounded-lg">
            กรุณาลงลายเซ็นดิจิทัลก่อนส่ง
          </v-alert>
        </v-card-text>
        <v-card-actions class="justify-end">
          <v-btn variant="text" @click="confirmModal = false">ยกเลิก</v-btn>
          <v-btn
            color="success"
            prepend-icon="mdi-check"
            :disabled="!gradeForm.signature || !gradeValid"
            class="rounded-lg"
            @click="submitEvaluation"
          >
            ยืนยันและส่ง
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </div>
</template>

<script setup>
import { reactive, ref, computed } from 'vue'
import { useAuthStore } from '@/stores/auth'
import { useEvaluationStore } from '@/stores/evaluation'
import { rules } from '@/utils/validation'
import SignaturePad from '@/components/SignaturePad.vue'

const authStore = useAuthStore()
const evaluationStore = useEvaluationStore()

const selectedRatee = ref(null)
const gradeFormRef = ref(null)
const signatureRef = ref(null)
const gradeValid = ref(false)
const confirmModal = ref(false)

const gradeForm = reactive({
  scores: {},
  comments: {},
  overallComment: '',
  signature: ''
})

const indicators = computed(() => evaluationStore.topicIndicators(evaluationStore.activeTopic?.id))

const assignedRatees = computed(() => {
  const evaluatorId = authStore.user?.sub
  if (!evaluatorId) return []
  return evaluationStore.assignments.filter(a => a.evaluatorIds.includes(evaluatorId))
})

const rateeSelfAssessment = computed(() => {
  if (!selectedRatee.value) return null
  return evaluationStore.selfAssessments.find(
    a => a.rateeId === selectedRatee.value.rateeId && a.topicId === evaluationStore.activeTopic?.id
  )
})

function selectRatee(ratee) {
  selectedRatee.value = ratee
  const existing = evaluationStore.evaluatorScores.find(
    s => s.rateeId === ratee.rateeId && s.evaluatorId === authStore.user?.sub
  )
  if (existing) {
    gradeForm.scores = { ...existing.scores }
    gradeForm.comments = { ...existing.comments }
    gradeForm.overallComment = existing.overallComment || ''
    gradeForm.signature = existing.signature || ''
  } else {
    gradeForm.scores = {}
    gradeForm.comments = {}
    gradeForm.overallComment = ''
    gradeForm.signature = ''
  }
}

function getInitials(name) {
  return name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()
}

function getRateeBorderClass(ratee) {
  const hasEval = evaluationStore.evaluatorScores.some(
    s => s.rateeId === ratee.rateeId && s.evaluatorId === authStore.user?.sub
  )
  return hasEval ? 'border-success' : 'border-primary'
}

function getRateeStatusColor(ratee) {
  const hasEval = evaluationStore.evaluatorScores.some(
    s => s.rateeId === ratee.rateeId && s.evaluatorId === authStore.user?.sub
  )
  return hasEval ? 'success' : 'warning'
}

function getRateeStatusText(ratee) {
  const hasEval = evaluationStore.evaluatorScores.some(
    s => s.rateeId === ratee.rateeId && s.evaluatorId === authStore.user?.sub
  )
  return hasEval ? 'ประเมินแล้ว' : 'รอประเมิน'
}

function saveDraft() {
  const payload = {
    rateeId: selectedRatee.value.rateeId,
    evaluatorId: authStore.user?.sub,
    topicId: evaluationStore.activeTopic?.id,
    scores: gradeForm.scores,
    comments: gradeForm.comments,
    overallComment: gradeForm.overallComment,
    signature: gradeForm.signature,
    status: 'draft'
  }
  evaluationStore.saveEvaluatorScore(payload)
  alert('บันทึกร่างเรียบร้อยแล้ว!')
}

function openConfirmModal() {
  confirmModal.value = true
}

async function submitEvaluation() {
  const { valid } = await gradeFormRef.value.validate()
  if (!valid) {
    confirmModal.value = false
    return
  }
  if (!gradeForm.signature) {
    alert('กรุณาลงลายเซ็นดิจิทัล')
    return
  }

  const payload = {
    rateeId: selectedRatee.value.rateeId,
    evaluatorId: authStore.user?.sub,
    topicId: evaluationStore.activeTopic?.id,
    scores: gradeForm.scores,
    comments: gradeForm.comments,
    overallComment: gradeForm.overallComment,
    signature: gradeForm.signature,
    status: 'submitted',
    submittedAt: new Date().toISOString()
  }
  evaluationStore.saveEvaluatorScore(payload)
  confirmModal.value = false
  selectedRatee.value = null
  alert('ส่งการประเมินเรียบร้อยแล้ว!')
}
</script>

<style scoped>
.text-primary {
  color: #3B82F6;
}
.text-gray-500 {
  color: #6b7280;
}
.text-gray-600 {
  color: #4b5563;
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
.border-success {
  border-color: #10b981;
}
.border-primary {
  border-color: #3B82F6;
}
.border-2 {
  border-width: 2px;
}
</style>
