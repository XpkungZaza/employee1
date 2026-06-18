<template>
  <div>
    <div class="relative">
      <canvas
        ref="canvasRef"
        class="signature-canvas w-full"
        :width="width"
        :height="height"
        @mousedown="startDrawing"
        @mousemove="draw"
        @mouseup="stopDrawing"
        @mouseleave="stopDrawing"
        @touchstart.prevent="startDrawingTouch"
        @touchmove.prevent="drawTouch"
        @touchend.prevent="stopDrawing"
      />
      <v-btn
        size="small"
        variant="text"
        color="error"
        class="absolute top-2 right-2 bg-white"
        prepend-icon="mdi-eraser"
        @click="clear"
      >
        Clear
      </v-btn>
    </div>
    <div class="flex items-center justify-between mt-2">
      <span class="text-xs text-corporate-400">Sign above using mouse or touch</span>
      <v-chip v-if="hasSignature" size="small" color="success" variant="tonal">Signed</v-chip>
      <v-chip v-else size="small" color="warning" variant="tonal">Not signed</v-chip>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'

const props = defineProps({
  width: { type: Number, default: 600 },
  height: { type: Number, default: 150 }
})

const emit = defineEmits(['update:modelValue'])

const canvasRef = ref(null)
const isDrawing = ref(false)
const hasSignature = ref(false)
let ctx = null
let lastX = 0
let lastY = 0

onMounted(() => {
  const canvas = canvasRef.value
  if (!canvas) return
  ctx = canvas.getContext('2d')
  ctx.lineJoin = 'round'
  ctx.lineCap = 'round'
  ctx.lineWidth = 2
  ctx.strokeStyle = '#102a43'
})

function getPos(e) {
  const canvas = canvasRef.value
  const rect = canvas.getBoundingClientRect()
  const scaleX = canvas.width / rect.width
  const scaleY = canvas.height / rect.height
  return {
    x: (e.clientX - rect.left) * scaleX,
    y: (e.clientY - rect.top) * scaleY
  }
}

function getTouchPos(e) {
  const canvas = canvasRef.value
  const rect = canvas.getBoundingClientRect()
  const touch = e.touches[0]
  const scaleX = canvas.width / rect.width
  const scaleY = canvas.height / rect.height
  return {
    x: (touch.clientX - rect.left) * scaleX,
    y: (touch.clientY - rect.top) * scaleY
  }
}

function startDrawing(e) {
  isDrawing.value = true
  const pos = getPos(e)
  lastX = pos.x
  lastY = pos.y
}

function startDrawingTouch(e) {
  isDrawing.value = true
  const pos = getTouchPos(e)
  lastX = pos.x
  lastY = pos.y
}

function draw(e) {
  if (!isDrawing.value || !ctx) return
  const pos = getPos(e)
  ctx.beginPath()
  ctx.moveTo(lastX, lastY)
  ctx.lineTo(pos.x, pos.y)
  ctx.stroke()
  lastX = pos.x
  lastY = pos.y
  hasSignature.value = true
  emitData()
}

function drawTouch(e) {
  if (!isDrawing.value || !ctx) return
  const pos = getTouchPos(e)
  ctx.beginPath()
  ctx.moveTo(lastX, lastY)
  ctx.lineTo(pos.x, pos.y)
  ctx.stroke()
  lastX = pos.x
  lastY = pos.y
  hasSignature.value = true
  emitData()
}

function stopDrawing() {
  isDrawing.value = false
}

function clear() {
  if (!ctx || !canvasRef.value) return
  ctx.clearRect(0, 0, canvasRef.value.width, canvasRef.value.height)
  hasSignature.value = false
  emit('update:modelValue', '')
}

function emitData() {
  if (!canvasRef.value) return
  const dataUrl = canvasRef.value.toDataURL('image/png')
  emit('update:modelValue', dataUrl)
}

function toDataURL() {
  if (!canvasRef.value) return ''
  return canvasRef.value.toDataURL('image/png')
}

defineExpose({ clear, toDataURL, hasSignature })
</script>
