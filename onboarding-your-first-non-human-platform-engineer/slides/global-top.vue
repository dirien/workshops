<script setup>
import { computed, unref } from 'vue'
import { useNav, useSlideContext } from '@slidev/client'

// Corner stage strip. Hidden on the slides that own the whole canvas: the cover,
// the end, and the slides that render the big strip themselves (the agenda slide,
// detected by its routeAlias, and the stage dividers, which set `divider: true`).
//
// In export (print mode) every slide renders at once and useNav() is stuck at 1.
// The context's own $nav is fixed to the slide being printed, so it comes first.
const nav = useNav()
let ctx = null
try { ctx = useSlideContext() } catch { ctx = null }

const page = computed(() => unref(unref(ctx?.$nav)?.currentSlideNo) || nav.currentSlideNo?.value || 1)
// Frontmatter by page number from the slide list; the slide context's own
// $frontmatter does not carry routeAlias.
const fm = computed(() => nav.slides?.value?.[page.value - 1]?.meta?.slide?.frontmatter ?? {})

const hidden = computed(() => {
  const f = fm.value
  return f.routeAlias === 'stage-map' || f.divider === true || ['cover', 'end'].includes(f.layout) || f.bleed === true
})
</script>

<template>
  <div v-if="!hidden" class="stage-corner">
    <StageMap size="sm" :page="page" />
  </div>
  <!-- The theme's own page number reads "1 / N" on every page of the PDF, so style.css hides it. -->
  <span class="page-no">{{ page }} / {{ nav.total.value }}</span>
</template>

<style scoped>
.stage-corner {
  position: absolute;
  top: 1.1rem;
  right: 1.6rem;
  z-index: 20;
  opacity: 0.75;
  transition: opacity .2s;
}
.page-no {
  position: absolute;
  right: 3.5rem;
  bottom: 1.6rem;
  z-index: 20;
  font-size: 0.8rem;
  color: var(--p-fg-muted);
  font-variant-numeric: tabular-nums;
}
.stage-corner:hover { opacity: 1; }
</style>
