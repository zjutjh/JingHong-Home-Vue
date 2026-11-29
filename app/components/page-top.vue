<template>
  <!-- 根据屏幕宽度调整顶部间距 -->
  <div v-if="$route.path !== '/'" class="top" :class="pageSize" />
</template>

<script setup lang="ts">
const pageSize = usePageSize();
</script>

<style scoped lang="scss">
.top {
  &.middle,
  &.normal {
    margin: 100px;
  }

  &.mini {
    margin: 60px;
  }
}
</style>
