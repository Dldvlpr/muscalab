<template>
  <div data-progress class="progress" aria-hidden="true" />
</template>

<style scoped>
.progress {
  position: fixed;
  top: 0; left: 0;
  height: 2px;
  width: 0%;
  background: var(--accent);
  z-index: 102;
}
</style>
