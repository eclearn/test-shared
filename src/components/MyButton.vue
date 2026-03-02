<template>
  <button class="my-lib-btn">
    <slot />
  </button>
</template>

<script setup>
// 這裡可以寫你的邏輯
</script>

<style scoped>
.my-lib-btn {
  background-color: var(--my-lib-primary-color);
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 4px;
  cursor: pointer;
}
</style>
