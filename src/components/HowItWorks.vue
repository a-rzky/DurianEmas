<template>
  <!-- HOW IT WORKS: Horizontal timeline with connecting line -->
  <section class="bg-ink-950 py-24 overflow-hidden">
    <div class="max-w-screen-xl mx-auto px-6 md:px-10">

      <div class="flex flex-col md:flex-row md:items-end md:justify-between mb-16 gap-4">
        <div>
          <span class="text-white/20 font-body text-xs tracking-[0.25em] uppercase block mb-3">05 — Cara Bergabung</span>
          <h2 class="font-display font-black text-white leading-none" style="font-size: clamp(2rem, 4vw, 3.5rem);">
            4 Langkah Jadi<br/><span class="text-gold-400">Mitra Kami</span>
          </h2>
        </div>
        <a href="#daftar" class="inline-flex items-center gap-2 bg-gold-400 text-ink-950 font-body font-bold text-sm px-6 py-3 rounded-full hover:bg-gold-300 transition-all self-start md:self-auto">
          Mulai Sekarang →
        </a>
      </div>

      <!-- Steps: horizontal on desktop, vertical on mobile -->
      <div class="relative">
        <!-- Connecting line desktop -->
        <div class="hidden md:block absolute top-[2.25rem] left-[calc(12.5%-1px)] right-[calc(12.5%-1px)] h-px bg-gradient-to-r from-white/5 via-gold-400/30 to-white/5 z-0"/>

        <div class="grid md:grid-cols-4 gap-8 relative z-10">
          <div v-for="(step, i) in steps" :key="step.title" class="group flex flex-col">
            <!-- Number circle -->
            <div class="flex items-center gap-4 md:flex-col md:items-start mb-4">
              <div class="relative w-[4.5rem] h-[4.5rem] flex-shrink-0">
                <div class="w-full h-full rounded-full border border-white/10 group-hover:border-gold-400/40 bg-ink-900 group-hover:bg-ink-800 flex items-center justify-center transition-all">
                  <span class="text-2xl">{{ step.icon }}</span>
                </div>
                <!-- Step number chip -->
                <div class="absolute -top-1 -right-1 w-5 h-5 bg-gold-400 rounded-full flex items-center justify-center">
                  <span class="text-ink-950 text-xs font-bold">{{ i+1 }}</span>
                </div>
              </div>
            </div>
            <h3 class="font-display font-bold text-white text-lg mb-2 group-hover:text-gold-300 transition-colors">{{ step.title }}</h3>
            <p class="text-white/30 font-body text-sm leading-relaxed">{{ step.desc }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
const steps = [
  { icon: '📋', title: 'Isi Formulir Online', desc: 'Isi data diri dan pilih paket yang sesuai. Proses cepat, tidak perlu datang langsung.' },
  { icon: '💬', title: 'Konsultasi Gratis', desc: 'Tim kami menghubungi Anda dalam 1x24 jam untuk sesi konsultasi dan presentasi bisnis.' },
  { icon: '✍️', title: 'Tanda Tangan MoU', desc: 'Finalisasi kesepakatan dengan penandatanganan perjanjian kemitraan resmi kami.' },
  { icon: '🚀', title: 'Grand Opening!', desc: 'Gerai Anda resmi buka. Tim kami mendampingi seluruh proses setup dan hari pertama operasional.' },
]
</script>
