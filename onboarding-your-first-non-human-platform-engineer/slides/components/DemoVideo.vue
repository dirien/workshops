<script setup>
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'

// A full-slide demo video. `global-top.vue` shows it on the last click of every
// slide that sets `video: <name>` (and `clicks: <n>`) in its frontmatter.
// The files are in ../recordings, which Git ignores. Without them, nothing shows.
const props = defineProps({ name: String, active: Boolean })
const files = import.meta.glob('../../recordings/*.mp4', { eager: true, query: '?url', import: 'default' })
const src = files[`../../recordings/${props.name}.mp4`]
const el = ref(null)

// Space (or a click on the video) pauses. The presenter window and the slide
// window both play the video, so they tell each other.
const channel = new BroadcastChannel('demo-video')
function apply(paused, time) {
  if (!el.value) return
  el.value.currentTime = time
  paused ? el.value.pause() : el.value.play().catch(() => {})
}
function toggle() {
  if (!el.value) return
  const paused = !el.value.paused
  apply(paused, el.value.ended ? 0 : el.value.currentTime)
  channel.postMessage({ name: props.name, paused, time: el.value.currentTime })
}
channel.onmessage = ({ data }) => { if (props.active && data.name === props.name) apply(data.paused, data.time) }

function onKey(e) {
  if (!src || !props.active || e.code !== 'Space' || e.target.closest?.('input, textarea, [contenteditable]')) return
  // Slidev would go to the next slide.
  e.preventDefault()
  e.stopImmediatePropagation()
  if (e.type === 'keydown' && !e.repeat) toggle()
}

const sync = () => apply(!props.active, 0)
watch(() => props.active, sync, { flush: 'post' })
onMounted(() => {
  sync()
  for (const t of ['keydown', 'keyup']) window.addEventListener(t, onKey, true)
})
onBeforeUnmount(() => {
  for (const t of ['keydown', 'keyup']) window.removeEventListener(t, onKey, true)
  channel.close()
})
</script>

<template>
  <video v-if="src" v-show="active" ref="el" class="demo-video" :src="src" muted playsinline preload="auto" @click.stop="toggle" />
</template>

<style scoped>
.demo-video { position: absolute; inset: 0; z-index: 30; width: 100%; height: 100%; object-fit: contain; background: #1a1230; pointer-events: auto; }
</style>
