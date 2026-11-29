<script setup lang="ts">
import { useWindowSize } from "@vueuse/core";

useSeoMeta({ twitterCard: "summary_large_image" });

const pageSize = usePageSize();
const { width } = useWindowSize();

// 响应式断点：监听窗口宽度，写入全局 pageSize。
// 取值与触发条件见 app/composables/use-page-size.ts（PageSize 常量注释）。
// 该值会作为 CSS 类名被各组件直接引用，因此字符串不可更改。
onMounted(() => {
  watch(
    width,
    (w) => {
      if (w >= 1024) pageSize.value = PageSize.normal;
      else if (w >= 768) pageSize.value = PageSize.middle;
      else pageSize.value = PageSize.mini;
    },
    { immediate: true }
  );
});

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
