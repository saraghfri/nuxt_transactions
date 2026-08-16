<template>
  <main
      dir="rtl"
      class="flex min-h-screen items-center justify-center bg-gray-50 px-4 text-gray-900"
  >
    <div class="text-center">
      <h1 class="text-3xl font-bold">
        مدیریت مالی شخصی
      </h1>

      <p className="mt-4 text-base leading-8 text-gray-500">
        یک ابزار ساده برای مشاهده و مدیریت تراکنش‌های مالی
      </p>

      <NuxtLink
          to="/transactions"
          class="mt-6 inline-block rounded-lg bg-gray-900 px-5 py-3 text-sm font-medium
           text-white transition hover:bg-gray-800"
      >
        مشاهده تراکنش‌ها
      </NuxtLink>
    </div>
  </main>
</template>

<script setup lang="ts">
useSeoMeta({
  title: 'مدیریت مالی شخصی',
  description: 'مدیریت ساده درآمدها و هزینه‌های شخصی',
})
</script>
