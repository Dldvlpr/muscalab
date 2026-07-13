<script setup>
const year = new Date().getFullYear()
</script>

<template>
  <footer class="footer">
    <div class="footer__inner shell">
      <span class="mono">© {{ year }} Musca Lab</span>
      <span class="mono">muscalab.com</span>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  padding: 36px clamp(24px, 5vw, 80px);
  border-top: 1px solid var(--line);
}
.footer__inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.footer__inner span {
  font-size: 11px;
  color: var(--muted-8);
}
</style>
