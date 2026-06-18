<template>
  <div>
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
      <div>
        <h1 class="text-3xl font-bold text-primary mb-1">รายงานผล</h1>
        <p class="text-sm text-gray-500">สรุปรายงานการประเมินผลงาน</p>
      </div>
      <div class="flex gap-2">
        <v-btn color="secondary" prepend-icon="mdi-file-excel" variant="elevated" class="rounded-lg text-white">
          Export Excel
        </v-btn>
        <v-btn color="accent" prepend-icon="mdi-file-pdf" variant="elevated" class="rounded-lg text-white">
          Export PDF
        </v-btn>
      </div>
    </div>

    <!-- Reports Summary -->
    <div class="reports-summary mb-6">
      <v-card class="pa-6 rounded-xl" elevation="2">
        <div class="flex items-center justify-between mb-4">
          <h3 class="text-lg font-semibold text-primary">ภาพรวมการประเมิน</h3>
          <v-chip color="primary" variant="tonal" class="rounded-md">ไตรมาส 1 2026</v-chip>
        </div>
        <div class="grid grid-cols-3 gap-4">
          <div class="text-center p-4 bg-blue-50 rounded-lg border border-blue-100">
            <div class="text-2xl font-bold text-primary">186 / 248</div>
            <div class="text-xs text-gray-500 mt-1">ประเมินแล้ว</div>
          </div>
          <div class="text-center p-4 bg-teal-50 rounded-lg border border-teal-100">
            <div class="text-2xl font-bold text-secondary">75%</div>
            <div class="text-xs text-gray-500 mt-1">อัตราเสร็จสิ้น</div>
          </div>
          <div class="text-center p-4 bg-blue-50 rounded-lg border border-blue-100">
            <div class="text-2xl font-bold text-primary">4.2 / 5.0</div>
            <div class="text-xs text-gray-500 mt-1">คะแนนเฉลี่ย</div>
          </div>
        </div>
      </v-card>
    </div>

    <!-- Reports Grid -->
    <v-row class="mb-6">
      <v-col cols="12" lg="6">
        <v-card class="pa-6 rounded-xl h-full" elevation="2">
          <h3 class="text-lg font-semibold text-primary mb-4">การกระจายคะแนน</h3>
          <div class="space-y-3">
            <div class="flex items-center gap-3">
              <div class="w-24 text-sm text-gray-600">ดีเยี่ยม (4.5-5.0)</div>
              <div class="flex-1 bg-gray-200 rounded-full h-6">
                <div class="bg-primary h-6 rounded-full flex items-center justify-center" style="width: 35%">
                  <span class="text-xs text-white font-medium">35%</span>
                </div>
              </div>
            </div>
            <div class="flex items-center gap-3">
              <div class="w-24 text-sm text-gray-600">ดีมาก (4.0-4.4)</div>
              <div class="flex-1 bg-gray-200 rounded-full h-6">
                <div class="bg-secondary h-6 rounded-full flex items-center justify-center" style="width: 40%">
                  <span class="text-xs text-white font-medium">40%</span>
                </div>
              </div>
            </div>
            <div class="flex items-center gap-3">
              <div class="w-24 text-sm text-gray-600">ดี (3.5-3.9)</div>
              <div class="flex-1 bg-gray-200 rounded-full h-6">
                <div class="bg-accent h-6 rounded-full flex items-center justify-center" style="width: 20%">
                  <span class="text-xs text-white font-medium">20%</span>
                </div>
              </div>
            </div>
            <div class="flex items-center gap-3">
              <div class="w-24 text-sm text-gray-600">ปรับปรุง (<3.5)</div>
              <div class="flex-1 bg-gray-200 rounded-full h-6">
                <div class="bg-gray-400 h-6 rounded-full flex items-center justify-center" style="width: 5%">
                  <span class="text-xs text-white font-medium">5%</span>
                </div>
              </div>
            </div>
          </div>
        </v-card>
      </v-col>

      <v-col cols="12" lg="6">
        <v-card class="pa-6 rounded-xl h-full" elevation="2">
          <h3 class="text-lg font-semibold text-primary mb-4">Top Performers</h3>
          <div class="space-y-3">
            <div class="flex items-center gap-3 p-3 bg-gradient-to-r from-yellow-50 to-white rounded-lg border border-yellow-200">
              <div class="w-10 h-10 rounded-full bg-gradient-to-br from-yellow-400 to-orange-400 flex items-center justify-center">
                <span class="text-white font-bold">1</span>
              </div>
              <v-avatar color="secondary" size="40">
                <span class="text-white font-bold">ม</span>
              </v-avatar>
              <div class="flex-1">
                <div class="font-semibold text-gray-800">มานี มีตา</div>
                <div class="text-xs text-gray-500">Finance</div>
              </div>
              <div class="text-xl font-bold text-secondary">4.9</div>
            </div>
            <div class="flex items-center gap-3 p-3 bg-gradient-to-r from-gray-100 to-white rounded-lg">
              <div class="w-10 h-10 rounded-full bg-gradient-to-br from-gray-400 to-gray-500 flex items-center justify-center">
                <span class="text-white font-bold">2</span>
              </div>
              <v-avatar color="primary" size="40">
                <span class="text-white font-bold">ส</span>
              </v-avatar>
              <div class="flex-1">
                <div class="font-semibold text-gray-800">สมชาย ใจดี</div>
                <div class="text-xs text-gray-500">IT</div>
              </div>
              <div class="text-xl font-bold text-primary">4.8</div>
            </div>
            <div class="flex items-center gap-3 p-3 bg-gradient-to-r from-orange-50 to-white rounded-lg border border-orange-200">
              <div class="w-10 h-10 rounded-full bg-gradient-to-br from-orange-400 to-red-400 flex items-center justify-center">
                <span class="text-white font-bold">3</span>
              </div>
              <v-avatar color="accent" size="40">
                <span class="text-white font-bold">ว</span>
              </v-avatar>
              <div class="flex-1">
                <div class="font-semibold text-gray-800">วิภา สุขสันต์</div>
                <div class="text-xs text-gray-500">HR</div>
              </div>
              <div class="text-xl font-bold text-accent">4.5</div>
            </div>
          </div>
        </v-card>
      </v-col>
    </v-row>

    <!-- Department Stats -->
    <v-card class="pa-6 rounded-xl" elevation="2">
      <h3 class="text-lg font-semibold text-primary mb-4">สถิติตามแผนก</h3>
      <v-row>
        <v-col cols="12" sm="6" md="3">
          <div class="mb-4">
            <div class="flex items-center justify-between mb-2">
              <span class="text-sm font-medium text-gray-700">IT</span>
              <span class="text-sm font-bold text-primary">4.3</span>
            </div>
            <v-progress-linear :model-value="86" color="primary" height="8" rounded />
          </div>
          <div class="mb-4">
            <div class="flex items-center justify-between mb-2">
              <span class="text-sm font-medium text-gray-700">HR</span>
              <span class="text-sm font-bold text-secondary">4.5</span>
            </div>
            <v-progress-linear :model-value="90" color="secondary" height="8" rounded />
          </div>
        </v-col>
        <v-col cols="12" sm="6" md="3">
          <div class="mb-4">
            <div class="flex items-center justify-between mb-2">
              <span class="text-sm font-medium text-gray-700">Marketing</span>
              <span class="text-sm font-bold text-accent">4.1</span>
            </div>
            <v-progress-linear :model-value="82" color="accent" height="8" rounded />
          </div>
          <div class="mb-4">
            <div class="flex items-center justify-between mb-2">
              <span class="text-sm font-medium text-gray-700">Finance</span>
              <span class="text-sm font-bold text-primary">4.7</span>
            </div>
            <v-progress-linear :model-value="94" color="primary" height="8" rounded />
          </div>
        </v-col>
        <v-col cols="12" sm="6" md="3">
          <div class="mb-4">
            <div class="flex items-center justify-between mb-2">
              <span class="text-sm font-medium text-gray-700">Sales</span>
              <span class="text-sm font-bold text-secondary">4.0</span>
            </div>
            <v-progress-linear :model-value="80" color="secondary" height="8" rounded />
          </div>
          <div class="mb-4">
            <div class="flex items-center justify-between mb-2">
              <span class="text-sm font-medium text-gray-700">Operations</span>
              <span class="text-sm font-bold text-primary">4.2</span>
            </div>
            <v-progress-linear :model-value="84" color="primary" height="8" rounded />
          </div>
        </v-col>
        <v-col cols="12" sm="6" md="3">
          <div class="mb-4">
            <div class="flex items-center justify-between mb-2">
              <span class="text-sm font-medium text-gray-700">Customer Service</span>
              <span class="text-sm font-bold text-accent">4.3</span>
            </div>
            <v-progress-linear :model-value="86" color="accent" height="8" rounded />
          </div>
        </v-col>
      </v-row>
    </v-card>
  </div>
</template>

<script setup>
// Reports view component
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
.text-gray-800 {
  color: #1f2937;
}
.bg-gray-100 {
  background-color: #f3f4f6;
}
.bg-gray-200 {
  background-color: #e5e7eb;
}
.bg-gray-400 {
  background-color: #9ca3af;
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
.border-yellow-200 {
  border-color: #fef9c3;
}
.from-yellow-50 {
  --tw-gradient-from: #fefce8;
}
.from-gray-100 {
  --tw-gradient-from: #f3f4f6;
}
.from-orange-50 {
  --tw-gradient-from: #fff7ed;
}
.to-white {
  --tw-gradient-to: #ffffff;
}
.bg-gradient-to-r {
  background-image: linear-gradient(to right, var(--tw-gradient-from), var(--tw-gradient-to));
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
.from-yellow-400 {
  --tw-gradient-from: #facc15;
}
.from-gray-400 {
  --tw-gradient-from: #9ca3af;
}
.from-orange-400 {
  --tw-gradient-from: #fb923c;
}
.to-orange-400 {
  --tw-gradient-to: #fb923c;
}
.to-gray-500 {
  --tw-gradient-to: #6b7280;
}
.to-red-400 {
  --tw-gradient-to: #f87171;
}
.from-yellow-400 {
  --tw-gradient-from: #facc15;
}
.to-orange-400 {
  --tw-gradient-to: #fb923c;
}
</style>
