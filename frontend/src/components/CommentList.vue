<script setup>
const props = defineProps(['ratings'])
</script>
<template>
  <div class="comments-header">
    <h2>Commentaires ({{ ratings.length }})</h2>
    <span>★★★★★ 4.5 / 5</span>
  </div>
  <article class="comment-item" v-for="rating in ratings" :key="rating.id">
    <div class="comment-top">
      <div class="avatar">{{ rating.user?.fullName || '' }}</div>
      <strong>{{ rating.user?.fullName }}</strong
      ><span class="date">{{ rating.createdAt }}</span>
    </div>
    <p>{{ rating.comment }}</p>
  </article>
</template>
<style scoped>
.comments-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-bottom: 1px solid var(--color-border);
}
.comments-header h2 {
  font-family: var(--font-display);
  font-weight: 400;
}
.comment-item {
  padding: 1.25rem 0;
  border-bottom: 1px solid var(--color-border);
}
.comment-top {
  display: flex;
  align-items: center;
  gap: 0.6rem;
}
.avatar {
  width: 2rem;
  height: 2rem;
  border-radius: 50%;
  display: grid;
  place-items: center;
  background: var(--color-wash);
}
.date {
  color: var(--color-dust);
  font-size: 0.8125rem;
}
.comment-item p {
  color: var(--color-ink-light);
  line-height: 1.6;
}
</style>
