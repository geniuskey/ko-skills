---
name: Vue 3 모범 사례
description: "Vue 3 Composition API, script setup 매크로, 반응성 시스템 및 내장 컴포넌트. Vue SFC 작성 시 사용."
tags:
  - Vue
  - Frontend
  - Composition API
---

# Vue 3 모범 사례

> Vue 3.5 기반. 항상 `<script setup lang="ts">`와 함께 Composition API를 사용하세요.

## 권장 사항

- JavaScript보다 TypeScript 선호
- `<script>`보다 `<script setup lang="ts">` 선호
- 깊은 반응성이 필요 없다면 성능을 위해 `ref`보다 `shallowRef` 선호
- Options API보다 항상 Composition API 사용

## 빠른 참조

### 컴포넌트 템플릿

```vue
<script setup lang="ts">
import { ref, computed, watch, onMounted } from 'vue'

const props = defineProps<{
  title: string
  count?: number
}>()

const emit = defineEmits<{
  update: [value: string]
}>()

const model = defineModel<string>()

const doubled = computed(() => (props.count ?? 0) * 2)

watch(() => props.title, (newVal) => {
  console.log('Title changed:', newVal)
})

onMounted(() => {
  console.log('Component mounted')
})
</script>

<template>
  <div>{{ title }} - {{ doubled }}</div>
</template>
```

### 주요 Import

```ts
// 반응성
import { ref, shallowRef, computed, reactive, readonly, toRef, toRefs, toValue } from 'vue'

// 감시자
import { watch, watchEffect, watchPostEffect, onWatcherCleanup } from 'vue'

// 생명주기
import { onMounted, onUpdated, onUnmounted, onBeforeMount, onBeforeUpdate, onBeforeUnmount } from 'vue'

// 유틸리티
import { nextTick, defineComponent, defineAsyncComponent } from 'vue'
```

## 핵심 주제

- **Script Setup & 매크로**: `<script setup>`, defineProps, defineEmits, defineModel, defineExpose, defineOptions, defineSlots
- **반응성 & 생명주기**: ref, shallowRef, computed, watch, watchEffect, effectScope, 생명주기 훅
- **내장 컴포넌트**: Transition, Teleport, Suspense, KeepAlive, v-memo
