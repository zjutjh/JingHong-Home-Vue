<script setup lang="ts">
import { introduceContent } from "~~/constants/index";

const pageSize = usePageSize();
</script>

<template>
  <div class="base" :class="pageSize">
    <NuxtImg v-if="pageSize !== PageSize.mini" src="jingxiaohong/xiaohongLeft.webp" alt="" />
    <div class="introduce">
      <div class="title">{{ introduceContent.title[pageSize] }}</div>
      <div class="content" :class="pageSize">
        <p v-for="(line, index) in introduceContent.description" :key="index">
          {{ line }}
        </p>
      </div>
    </div>
    <NuxtImg v-if="pageSize !== PageSize.mini" src="jingxiaohong/xiaohongRight.webp" alt="" />
  </div>
</template>

<style scoped lang="scss">
@use "style.scss";
</style>
