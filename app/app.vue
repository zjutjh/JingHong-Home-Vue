<script setup lang="ts">
import { useWindowSize } from "@vueuse/core";

const pageStore = usePageStore();
const { width } = useWindowSize();

// 响应式断点：监听窗口宽度，写入全局 pageStore.pageSize。
// 取值与触发条件见 app/composables/pages.ts（PageSize 常量注释）。
// 该值会作为 CSS 类名被各组件直接引用，因此字符串不可更改。
watch(
  width,
  (w) => {
    if (w >= 1024) pageStore.value.pageSize = PageSize.normal;
    else if (w >= 768) pageStore.value.pageSize = PageSize.middle;
    else pageStore.value.pageSize = PageSize.mini;
  },
  { immediate: true }
);

onErrorCaptured((error) => {
  console.error("[App] Captured component error:", error);
});
</script>

<template>
  <NuxtRouteAnnouncer />
  <NuxtLoadingIndicator color="linear-gradient(to right, #ffb6c1 0%, #ffffff 50%, #ffb6c1 100%)" />
  <NavBar />
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>
