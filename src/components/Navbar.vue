<template>
  <nav :class="[
    'fixed top-0 inset-x-0 z-50 transition-all duration-500',
    scrolled ? 'bg-ink-950/95 backdrop-blur-xl border-b border-white/5' : 'bg-transparent'
  ]">
    <div class="max-w-screen-xl mx-auto px-6 md:px-10 h-16 flex items-center justify-between">

      <!-- Logo -->
      <a href="#" class="flex items-center gap-2.5 group">
        <div class="w-8 h-8 bg-gold-400 rounded-lg flex items-center justify-center rotate-12 group-hover:rotate-0 transition-transform duration-300">
          <span class="text-ink-950 font-display font-black text-sm -rotate-12 group-hover:rotate-0 transition-transform duration-300">D</span>
        </div>
        <span class="font-display font-bold text-white text-lg tracking-tight">Durian<span class="text-gold-400">Emas</span></span>
      </a>

      <!-- Center nav — desktop -->
      <div class="hidden md:flex items-center gap-1 bg-white/5 border border-white/10 rounded-full px-2 py-1.5">
        <a v-for="link in navLinks" :key="link.href" :href="link.href"
          class="px-4 py-1.5 rounded-full text-sm text-white/60 hover:text-white hover:bg-white/10 transition-all font-body">
          {{ link.label }}
        </a>
      </div>

      <!-- CTA -->
      <div class="flex items-center gap-3">
        <a href="#daftar" class="hidden md:inline-flex items-center gap-2 bg-gold-400 hover:bg-gold-300 text-ink-950 font-body font-semibold text-sm px-5 py-2 rounded-full transition-all hover:shadow-lg hover:shadow-gold-400/30 hover:scale-105">
          Daftar Mitra
        </a>
        <button @click="mobileOpen = !mobileOpen" class="md:hidden w-9 h-9 flex flex-col items-center justify-center gap-1.5">
          <span :class="['block h-px bg-white transition-all', mobileOpen ? 'w-5 rotate-45 translate-y-1' : 'w-5']"/>
          <span :class="['block h-px bg-white transition-all', mobileOpen ? 'w-0 opacity-0' : 'w-3.5']"/>
          <span :class="['block h-px bg-white transition-all', mobileOpen ? 'w-5 -rotate-45 -translate-y-1' : 'w-5']"/>
        </button>
      </div>
    </div>

    <!-- Mobile dropdown -->
    <Transition name="drop">
      <div v-if="mobileOpen" class="md:hidden bg-ink-950 border-t border-white/5 px-6 pt-4 pb-6 space-y-1">
        <a v-for="link in navLinks" :key="link.href" :href="link.href" @click="mobileOpen=false"
          class="flex items-center gap-3 px-4 py-3 rounded-xl text-white/70 hover:text-white hover:bg-white/5 font-body text-sm transition-all">
          {{ link.label }}
        </a>
        <a href="#daftar" @click="mobileOpen=false"
          class="mt-3 flex justify-center bg-gold-400 text-ink-950 py-3 rounded-xl font-body font-semibold text-sm">
          Daftar Mitra Sekarang
        </a>
      </div>
    </Transition>
  </nav>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
const scrolled = ref(false)
const mobileOpen = ref(false)
const navLinks = [
  { href: '#produk', label: 'Produk' },
  { href: '#keunggulan', label: 'Keunggulan' },
  { href: '#franchise', label: 'Franchise' },
  { href: '#testimoni', label: 'Testimoni' },
]
const onScroll = () => { scrolled.value = window.scrollY > 20 }
onMounted(() => window.addEventListener('scroll', onScroll))
onUnmounted(() => window.removeEventListener('scroll', onScroll))
</script>

<style scoped>
.drop-enter-active, .drop-leave-active { transition: all .25s ease; }
.drop-enter-from, .drop-leave-to { opacity: 0; transform: translateY(-6px); }
</style>
