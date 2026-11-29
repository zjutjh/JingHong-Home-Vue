<script lang="ts" setup>
const pageStore = usePageStore();
const img = useImage();
const coverStyle = computed(() => ({
  "--cover-image": `url(${img(
    {
      normal: "groupPhoto/2025.webp",
      middle: "common/startPc.webp",
      mini: "common/startMobile.webp"
    }[pageStore.value.pageSize]
  )})`
}));
</script>

<template>
  <div class="start" :class="pageStore.pageSize" :style="coverStyle">
    <div class="title" :class="pageStore.pageSize">精弘网络，取精用弘</div>
    <NuxtImg class="downArrow" src="ui/downArrow.svg" alt="" />
  </div>
</template>

<style lang="scss" scoped>
.start {
  display: flex;
  justify-content: center;
  align-items: center;
  max-width: 100%;
  height: 100vh;
  max-height: 100%;

  &.normal,
  &.middle,
  &.mini {
    background:
      linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)),
      var(--cover-image) no-repeat center;
    background-size: cover;
  }

  .title {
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
