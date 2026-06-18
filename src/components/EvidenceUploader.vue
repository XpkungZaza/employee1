<template>
  <div class="space-y-3">
    <v-tabs v-model="tab" density="compact" color="primary">
      <v-tab value="file" prepend-icon="mdi-paperclip">File Upload</v-tab>
      <v-tab value="url" prepend-icon="mdi-link">URL</v-tab>
    </v-tabs>

    <v-window v-model="tab">
      <v-window-item value="file">
        <v-file-input
          v-model="fileModel"
          label="Select file (PDF, Image)"
          accept=".pdf,image/*"
          prepend-icon=""
          prepend-inner-icon="mdi-upload"
          variant="outlined"
          density="comfortable"
          show-size
          chips
          :rules="[fileRule]"
          @update:model-value="onFileChange"
        />
        <div v-if="props.modelValue?.fileName" class="flex items-center gap-2 mt-2 p-2 bg-corporate-50 rounded">
          <v-icon color="primary">mdi-file-document</v-icon>
          <span class="text-sm text-corporate-700">{{ props.modelValue.fileName }}</span>
          <v-spacer />
          <v-btn size="small" variant="text" color="error" icon @click="clearFile">
            <v-icon size="18">mdi-close</v-icon>
          </v-btn>
        </div>
      </v-window-item>

      <v-window-item value="url">
        <v-text-field
          v-model="urlModel"
          label="Enter URL link"
          prepend-inner-icon="mdi-link-variant"
          :rules="[urlRule]"
          @update:model-value="onUrlChange"
        />
        <div v-if="props.modelValue?.url" class="flex items-center gap-2 mt-2 p-2 bg-corporate-50 rounded">
          <v-icon color="info">mdi-link-variant</v-icon>
          <a :href="props.modelValue.url" target="_blank" class="text-sm text-primary hover:underline truncate">{{ props.modelValue.url }}</a>
          <v-spacer />
          <v-btn size="small" variant="text" color="error" icon @click="clearUrl">
            <v-icon size="18">mdi-close</v-icon>
          </v-btn>
        </div>
      </v-window-item>
    </v-window>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue'

const props = defineProps({
  modelValue: { type: Object, default: () => ({}) },
  allowedTypes: { type: String, default: 'both' } // 'file', 'url', 'both'
})

const emit = defineEmits(['update:modelValue'])

const tab = ref('file')
const fileModel = ref(null)
const urlModel = ref('')

const fileRule = (v) => {
  if (props.allowedTypes === 'url') return true
  if (!v && !props.modelValue?.fileName) return true
  return true
}

const urlRule = (v) => {
  if (props.allowedTypes === 'file') return true
  if (!v && !props.modelValue?.url) return true
  if (v && !/^https?:\/\/.+/.test(v)) return 'Must be a valid URL starting with http:// or https://'
  return true
}

function onFileChange(files) {
  if (files && files.length > 0) {
    const file = files[0]
    emit('update:modelValue', {
      ...props.modelValue,
      fileName: file.name,
      fileSize: file.size,
      fileType: file.type,
      url: undefined
    })
  }
}

function onUrlChange(val) {
  if (val) {
    emit('update:modelValue', {
      ...props.modelValue,
      url: val,
      fileName: undefined,
      fileSize: undefined,
      fileType: undefined
    })
  }
}

function clearFile() {
  fileModel.value = null
  emit('update:modelValue', { ...props.modelValue, fileName: undefined, fileSize: undefined, fileType: undefined })
}

function clearUrl() {
  urlModel.value = ''
  emit('update:modelValue', { ...props.modelValue, url: undefined })
}

watch(() => props.modelValue, (val) => {
  if (val?.url) {
    urlModel.value = val.url
    tab.value = 'url'
  }
  if (val?.fileName) {
    tab.value = 'file'
  }
}, { immediate: true })
</script>
