<script lang="ts" setup>
const pageSize = usePageSize();
const coverSrc = computed(
  () =>
    ({
      normal: "groupPhoto/2026.webp",
      middle: "common/startPc.webp",
      mini: "common/startMobile.webp"
    })[pageSize.value]
);
</script>

<template>
  <div class="start">
    <NuxtImg
      class="cover"
      :src="coverSrc"
      sizes="sm:100vw 2xl:100vw"
      preload
      fetchpriority="high"
      alt="精弘网络"
    />
    <div class="overlay" />
    <div class="title" :class="pageSize">精弘网络，取精用弘</div>
    <NuxtImg class="downArrow" src="ui/downArrow.svg" alt="" />
  </div>
</template>

<style lang="scss" scoped>
.start {
  display: flex;
  position: relative;
  justify-content: center;
  align-items: center;
  max-width: 100%;
  height: 100vh;
  max-height: 100%;
  overflow: hidden;

  .cover {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  .overlay {
    position: absolute;
    inset: 0;
    background: rgba(0, 0, 0, 0.5);
  }

  .title {
    position: relative;
    color: white;
    font-family: "ZLY-song";

    &.normal,
    &.middle {
      font-size: 6vw;
      letter-spacing: 1vw;
    }

    &.mini {
      font-size: x-large;
      letter-spacing: 10px;
    }
  }

  .downArrow {
    position: absolute;
    bottom: 50px;
    width: 50px;
    height: 50px;
  }
}
</style>
