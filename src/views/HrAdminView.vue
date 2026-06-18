<template>
  <div>
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
      <div>
        <h1 class="text-3xl font-bold text-primary mb-1">ฝ่ายบุคคล / ผู้ดูแลระบบ</h1>
        <p class="text-sm text-gray-500">กำหนดค่าการประเมิน ตัวชี้วัด และคณะกรรมการ</p>
      </div>
    </div>

    <v-row class="mb-6">
      <!-- Evaluation Topic Creator -->
      <v-col cols="12" lg="6">
        <v-card class="pa-6 rounded-xl" elevation="2">
          <v-card-title class="text-lg font-semibold px-0 pt-0 flex items-center gap-2 text-primary">
            <v-icon color="primary">mdi-playlist-plus</v-icon>
            หัวข้อการประเมิน
          </v-card-title>
          <v-form ref="topicFormRef" v-model="topicValid" class="mt-4">
            <v-text-field
              v-model="topicForm.title"
              label="ชื่อการประเมิน"
              :rules="[rules.required, rules.maxLength(120)]"
              class="mb-2"
            />
            <v-row>
              <v-col cols="12" sm="6">
                <v-text-field
                  v-model="topicForm.startDate"
                  label="วันที่เริ่ม"
                  type="date"
                  :rules="[rules.required]"
                />
              </v-col>
              <v-col cols="12" sm="6">
                <v-text-field
                  v-model="topicForm.endDate"
                  label="วันที่สิ้นสุด"
                  type="date"
                  :rules="[rules.required, () => rules.dateRange(topicForm.startDate, topicForm.endDate)]"
                />
              </v-col>
            </v-row>
            <v-btn color="primary" class="mt-2 rounded-lg" prepend-icon="mdi-content-save" @click="saveTopic">
              บันทึกหัวข้อ
            </v-btn>
          </v-form>

          <v-divider class="my-4" />

          <div class="text-sm font-medium text-gray-600 mb-2">หัวข้อที่มีอยู่</div>
          <v-list density="compact" class="bg-transparent">
            <v-list-item
              v-for="topic in evaluationStore.topics"
              :key="topic.id"
              :title="topic.title"
              :subtitle="`${formatDate(topic.startDate)} - ${formatDate(topic.endDate)}`"
            >
              <template #append>
                <v-chip size="small" :color="statusColor(topic.status)" variant="tonal" class="rounded-md">{{ statusText(topic.status) }}</v-chip>
              </template>
            </v-list-item>
          </v-list>
        </v-card>
      </v-col>

      <!-- Indicator Setup -->
      <v-col cols="12" lg="6">
        <v-card class="pa-6 rounded-xl" elevation="2">
          <v-card-title class="text-lg font-semibold px-0 pt-0 flex items-center gap-2 text-primary">
            <v-icon color="primary">mdi-format-list-checks</v-icon>
            ตั้งค่าตัวชี้วัด
          </v-card-title>
          <v-form ref="indicatorFormRef" v-model="indicatorValid" class="mt-4">
            <v-select
              v-model="indicatorForm.topicId"
              :items="evaluationStore.topics"
              item-title="title"
              item-value="id"
              label="หัวข้อการประเมิน"
              :rules="[rules.required]"
              class="mb-2"
            />
            <v-text-field
              v-model="indicatorForm.name"
              label="ชื่อตัวชี้วัด"
              :rules="[rules.required, rules.maxLength(100)]"
              class="mb-2"
            />
            <v-textarea
              v-model="indicatorForm.description"
              label="คำอธิบาย"
              rows="2"
              :rules="[rules.required, rules.maxLength(500)]"
              class="mb-2"
            />
            <v-slider
              v-model="indicatorForm.weight"
              label="น้ำหนักคะแนน (%)"
              min="1"
              max="100"
              step="1"
              thumb-label
              thumb-size="24"
              color="primary"
              track-color="primary"
              class="mb-2"
            />
            <v-select
              v-model="indicatorForm.evidenceType"
              :items="evidenceTypes"
              item-title="label"
              item-value="value"
              label="ประเภทหลักฐานที่ต้องการ"
              :rules="[rules.required]"
              class="mb-2"
            />
            <div class="mb-4">
              <div class="text-sm font-medium text-gray-700 mb-2">ประเภทการให้คะแนน</div>
              <v-btn-toggle v-model="indicatorForm.scoringType" color="primary" variant="outlined" divided rounded="lg">
                <v-btn value="scale">มาตราส่วน 1-4</v-btn>
                <v-btn value="binary">ใช่ / ไม่ใช่</v-btn>
              </v-btn-toggle>
            </div>
            <v-btn color="primary" prepend-icon="mdi-plus" class="rounded-lg" @click="saveIndicator">
              เพิ่มตัวชี้วัด
            </v-btn>
          </v-form>
        </v-card>
      </v-col>
    </v-row>

    <!-- Indicators List -->
    <v-card class="pa-6 mb-6 rounded-xl" elevation="2">
      <v-card-title class="text-lg font-semibold px-0 pt-0 flex items-center gap-2 text-primary">
        <v-icon color="primary">mdi-view-list</v-icon>
        ตัวชี้วัดที่กำหนดไว้
      </v-card-title>
      <v-data-table
        :headers="indicatorHeaders"
        :items="evaluationStore.indicators"
        density="comfortable"
        hover
        class="mt-4 rounded-lg overflow-hidden"
      >
        <template #item.weight="{ item }">
          <v-progress-linear :model-value="item.weight" color="primary" height="16" rounded class="max-w-[120px]">
            <template #default>
              <span class="text-xs text-white font-medium">{{ item.weight }}%</span>
            </template>
          </v-progress-linear>
        </template>
        <template #item.scoringType="{ item }">
          <v-chip size="small" :color="item.scoringType === 'scale' ? 'info' : 'secondary'" variant="tonal" class="rounded-md">
            {{ item.scoringType === 'scale' ? 'มาตราส่วน 1-4' : 'ใช่/ไม่ใช่' }}
          </v-chip>
        </template>
        <template #item.evidenceType="{ item }">
          <v-chip size="small" color="accent" variant="tonal" class="rounded-md">
            {{ evidenceLabel(item.evidenceType) }}
          </v-chip>
        </template>
        <template #item.actions="{ item }">
          <div class="flex gap-1">
            <v-btn icon size="small" variant="text" color="primary" @click="editIndicator(item)">
              <v-icon size="18">mdi-pencil</v-icon>
            </v-btn>
            <v-btn icon size="small" variant="text" color="error" @click="deleteIndicator(item.id)">
              <v-icon size="18">mdi-delete</v-icon>
            </v-btn>
          </div>
        </template>
      </v-data-table>
    </v-card>

    <!-- Evaluator Assignment Board -->
    <v-card class="pa-6 mb-6 rounded-xl" elevation="2">
      <v-card-title class="text-lg font-semibold px-0 pt-0 flex items-center gap-2 text-primary">
        <v-icon color="primary">mdi-account-supervisor-circle</v-icon>
        การมอบหมายคณะกรรมการ
      </v-card-title>
      <v-data-table
        :headers="assignmentHeaders"
        :items="evaluationStore.assignments"
        density="comfortable"
        hover
        class="mt-4 rounded-lg overflow-hidden"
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
              closable
              @click:close="removeCommitteeMember(item, member)"
            >
              {{ member.name }} ({{ member.role === 'Chairman' ? 'ประธาน' : 'กรรมการร่วม' }})
            </v-chip>
            <v-btn size="small" variant="text" color="primary" icon @click="openAssignDialog(item)">
              <v-icon size="18">mdi-plus</v-icon>
            </v-btn>
          </div>
        </template>
      </v-data-table>
    </v-card>

    <!-- Live Tracking -->
    <v-row>
      <v-col cols="12" lg="6">
        <v-card class="pa-6 rounded-xl" elevation="2">
          <v-card-title class="text-lg font-semibold px-0 pt-0 flex items-center gap-2 text-primary">
            <v-icon color="primary">mdi-chart-bar</v-icon>
            ติดตามความคืบหน้า
          </v-card-title>
          <div class="mt-4 space-y-4">
            <div>
              <div class="flex items-center justify-between mb-1">
                <span class="text-sm font-medium text-gray-700">การประเมินตนเองเสร็จสิ้น</span>
                <span class="text-sm font-bold text-primary">{{ stats.selfCompletionRate }}%</span>
              </div>
              <v-progress-linear :model-value="stats.selfCompletionRate" color="primary" height="20" rounded>
                <template #default>
                  <span class="text-xs text-white font-medium">{{ stats.selfCompletionRate }}%</span>
                </template>
              </v-progress-linear>
            </div>
            <div>
              <div class="flex items-center justify-between mb-1">
                <span class="text-sm font-medium text-gray-700">การตรวจสอบคณะกรรมการเสร็จสิ้น</span>
                <span class="text-sm font-bold text-secondary">{{ stats.evalCompletionRate }}%</span>
              </div>
              <v-progress-linear :model-value="stats.evalCompletionRate" color="secondary" height="20" rounded>
                <template #default>
                  <span class="text-xs text-white font-medium">{{ stats.evalCompletionRate }}%</span>
                </template>
              </v-progress-linear>
            </div>
          </div>
        </v-card>
      </v-col>
      <v-col cols="12" lg="6">
        <v-card class="pa-6 rounded-xl" elevation="2">
          <v-card-title class="text-lg font-semibold px-0 pt-0 flex items-center gap-2 text-primary">
            <v-icon color="primary">mdi-chart-pie</v-icon>
            สถิติสรุป
          </v-card-title>
          <v-row class="mt-4">
            <v-col cols="6">
              <div class="text-center p-4 bg-blue-50 rounded-lg border border-blue-100">
                <div class="text-3xl font-bold text-primary">{{ stats.totalRatees }}</div>
                <div class="text-xs text-gray-500 mt-1">ผู้รับการประเมินทั้งหมด</div>
              </div>
            </v-col>
            <v-col cols="6">
              <div class="text-center p-4 bg-teal-50 rounded-lg border border-teal-100">
                <div class="text-3xl font-bold text-secondary">{{ stats.totalEvaluators }}</div>
                <div class="text-xs text-gray-500 mt-1">คณะกรรมการ</div>
              </div>
            </v-col>
            <v-col cols="6">
              <div class="text-center p-4 bg-blue-50 rounded-lg border border-blue-100">
                <div class="text-3xl font-bold text-primary">{{ evaluationStore.indicators.length }}</div>
                <div class="text-xs text-gray-500 mt-1">ตัวชี้วัด</div>
              </div>
            </v-col>
            <v-col cols="6">
              <div class="text-center p-4 bg-orange-50 rounded-lg border border-orange-100">
                <div class="text-3xl font-bold text-accent">{{ evaluationStore.topics.length }}</div>
                <div class="text-xs text-gray-500 mt-1">หัวข้อ</div>
              </div>
            </v-col>
          </v-row>
        </v-card>
      </v-col>
    </v-row>

    <!-- Assign Committee Dialog -->
    <v-dialog v-model="assignDialog" max-width="500">
      <v-card class="pa-6 rounded-xl">
        <v-card-title class="text-lg font-semibold">มอบหมายคณะกรรมการ</v-card-title>
        <v-card-text>
          <v-select
            v-model="assignForm.evaluatorId"
            :items="mockEvaluators"
            item-title="name"
            item-value="id"
            label="เลือกกรรมการ"
            :rules="[rules.required]"
            class="mb-2"
          />
          <v-select
            v-model="assignForm.role"
            :items="[{title: 'ประธาน', value: 'Chairman'}, {title: 'กรรมการร่วม', value: 'Joint Committee'}]"
            item-title="title"
            item-value="value"
            label="ตำแหน่ง"
            :rules="[rules.required]"
          />
        </v-card-text>
        <v-card-actions class="justify-end">
          <v-btn variant="text" @click="assignDialog = false">ยกเลิก</v-btn>
          <v-btn color="primary" class="rounded-lg" @click="confirmAssign">มอบหมาย</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </div>
</template>

<script setup>
import { reactive, ref, computed } from 'vue'
import { useEvaluationStore } from '@/stores/evaluation'
import { rules } from '@/utils/validation'

const evaluationStore = useEvaluationStore()

const topicFormRef = ref(null)
const indicatorFormRef = ref(null)
const topicValid = ref(false)
const indicatorValid = ref(false)
const assignDialog = ref(false)
const selectedAssignment = ref(null)

const topicForm = reactive({
  title: '',
  startDate: '',
  endDate: ''
})

const indicatorForm = reactive({
  topicId: null,
  name: '',
  description: '',
  weight: 25,
  evidenceType: 'file',
  scoringType: 'scale'
})

const assignForm = reactive({
  evaluatorId: '',
  role: 'Joint Committee'
})

const evidenceTypes = [
  { label: 'อัปโหลดไฟล์ (PDF/รูปภาพ)', value: 'file' },
  { label: 'URL / ลิงก์', value: 'url' },
  { label: 'ไฟล์หรือ URL', value: 'both' }
]

const mockEvaluators = [
  { id: 'e1', name: 'สมศักดิ์ มั่งมี' },
  { id: 'e2', name: 'วิไลวรรณ สมบูรณ์' },
  { id: 'e3', name: 'ประเสริฐ รุ่งเรือง' },
  { id: 'e4', name: 'สุดา มณีรัตน์' }
]

const stats = computed(() => evaluationStore.progressStats)

const indicatorHeaders = [
  { title: 'ชื่อ', key: 'name', sortable: true },
  { title: 'น้ำหนัก', key: 'weight', sortable: true },
  { title: 'การให้คะแนน', key: 'scoringType', sortable: true },
  { title: 'หลักฐาน', key: 'evidenceType', sortable: true },
  { title: 'จัดการ', key: 'actions', sortable: false, align: 'center' }
]

const assignmentHeaders = [
  { title: 'ผู้รับการประเมิน', key: 'rateeName', sortable: true },
  { title: 'คณะกรรมการ', key: 'committee', sortable: false }
]

async function saveTopic() {
  const { valid } = await topicFormRef.value.validate()
  if (!valid) return
  evaluationStore.addTopic({ ...topicForm })
  topicForm.title = ''
  topicForm.startDate = ''
  topicForm.endDate = ''
  topicFormRef.value.resetValidation()
}

async function saveIndicator() {
  const { valid } = await indicatorFormRef.value.validate()
  if (!valid) return
  evaluationStore.addIndicator({ ...indicatorForm })
  indicatorForm.name = ''
  indicatorForm.description = ''
  indicatorForm.weight = 25
  indicatorFormRef.value.resetValidation()
}

function editIndicator(item) {
  indicatorForm.topicId = item.topicId
  indicatorForm.name = item.name
  indicatorForm.description = item.description
  indicatorForm.weight = item.weight
  indicatorForm.evidenceType = item.evidenceType
  indicatorForm.scoringType = item.scoringType
  evaluationStore.removeIndicator(item.id)
}

function deleteIndicator(id) {
  if (confirm('คุณต้องการลบตัวชี้วัดนี้?')) {
    evaluationStore.removeIndicator(id)
  }
}

function openAssignDialog(item) {
  selectedAssignment.value = item
  assignForm.evaluatorId = ''
  assignForm.role = 'Joint Committee'
  assignDialog.value = true
}

function confirmAssign() {
  if (!assignForm.evaluatorId || !selectedAssignment.value) return
  const evaluator = mockEvaluators.find(e => e.id === assignForm.evaluatorId)
  if (!evaluator) return
  const committee = [...selectedAssignment.value.committee]
  const existingIndex = committee.findIndex(m => m.id === evaluator.id)
  if (existingIndex >= 0) {
    committee[existingIndex].role = assignForm.role
  } else {
    committee.push({ id: evaluator.id, name: evaluator.name, role: assignForm.role })
  }
  evaluationStore.assignCommittee(selectedAssignment.value.rateeId, committee)
  assignDialog.value = false
}

function removeCommitteeMember(item, member) {
  const committee = item.committee.filter(m => m.id !== member.id)
  evaluationStore.assignCommittee(item.rateeId, committee)
}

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

function evidenceLabel(type) {
  const map = { file: 'ไฟล์', url: 'URL', both: 'ไฟล์หรือ URL' }
  return map[type] || type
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
.bg-teal-50 {
  background-color: #f0fdfa;
}
.bg-orange-50 {
  background-color: #fff7ed;
}
.border-blue-100 {
  border-color: #dbeafe;
}
.border-teal-100 {
  border-color: #ccfbf1;
}
.border-orange-100 {
  border-color: #fed7aa;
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
