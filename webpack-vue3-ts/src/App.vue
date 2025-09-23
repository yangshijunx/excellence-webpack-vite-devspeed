<template>
  <div>hello world</div>
</template>

<script setup lang="ts">
import { onMounted } from "vue";
import { showName } from "@/utils";

onMounted(() => {
  console.log("App mounted");
  showName();
});
</script>

<style scoped></style>
