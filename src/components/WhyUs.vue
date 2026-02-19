<template>
  <!-- KEUNGGULAN: Zigzag + full-bleed marquee ticker -->
  <section id="keunggulan" class="bg-ink-950 overflow-hidden">

    <!-- Marquee divider top -->
    <div class="border-y border-white/5 py-4 overflow-hidden bg-ink-900/40">
      <div class="marquee-wrap flex gap-8 whitespace-nowrap" style="animation: ticker 18s linear infinite;">
        <span v-for="n in 6" :key="n" class="flex items-center gap-8 font-display font-black text-2xl text-white/5 uppercase tracking-wider">
          Durian Emas
          <span class="text-gold-400/20">✦</span>
          Premium Quality
          <span class="text-gold-400/20">✦</span>
          Franchise Terpercaya
          <span class="text-gold-400/20">✦</span>
          Halal Certified
          <span class="text-gold-400/20">✦</span>
        </span>
      </div>
    </div>

    <div class="max-w-screen-xl mx-auto px-6 md:px-10 py-24">

      <!-- Section label + title -->
      <div class="mb-16">
        <span class="text-white/20 font-body text-xs tracking-[0.25em] uppercase block mb-3">03 — Keunggulan</span>
        <h2 class="font-display font-black text-white leading-none" style="font-size: clamp(2.5rem, 5vw, 4.5rem);">
          Kenapa Pilih<br/>
          <span class="text-gold-400">Durian Emas?</span>
        </h2>
      </div>

      <!-- Zigzag feature rows -->
      <div class="space-y-0 divide-y divide-white/5">
        <div
          v-for="(feat, i) in features"
          :key="feat.title"
          class="group grid md:grid-cols-12 gap-6 py-10 hover:bg-white/[0.02] -mx-4 px-4 rounded-2xl transition-colors"
        >
          <!-- Number -->
          <div class="md:col-span-1 flex items-start">
            <span class="font-display font-black text-white/10 group-hover:text-gold-400/30 transition-colors text-5xl leading-none">{{ String(i+1).padStart(2,'0') }}</span>
          </div>
          <!-- Title — shifts right on alternating rows -->
          <div :class="['md:col-span-4 flex items-center', i % 2 === 1 ? 'md:col-start-2' : '']">
            <h3 class="font-display font-bold text-white text-xl md:text-2xl group-hover:text-gold-300 transition-colors leading-tight">{{ feat.title }}</h3>
          </div>
          <!-- Icon badge -->
          <div class="md:col-span-1 flex items-center justify-center">
            <div class="w-12 h-12 rounded-2xl border border-white/10 group-hover:border-gold-400/30 flex items-center justify-center text-2xl transition-colors">
              {{ feat.icon }}
            </div>
          </div>
          <!-- Description -->
          <div class="md:col-span-5 flex items-center">
            <p class="text-white/40 font-body text-sm leading-relaxed">{{ feat.desc }}</p>
          </div>
        </div>
      </div>

      <!-- Bottom CTA row: two-column numbers -->
      <div class="mt-20 grid grid-cols-2 md:grid-cols-4 gap-4">
        <div v-for="stat in stats" :key="stat.label"
          class="bg-white/[0.03] border border-white/5 rounded-2xl p-6 hover:border-gold-400/20 transition-colors">
          <div class="font-display font-black text-gold-400 leading-none mb-2" style="font-size: 2.5rem;">{{ stat.value }}</div>
          <div class="text-white/30 text-xs font-body uppercase tracking-widest">{{ stat.label }}</div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
const features = [
  {
    icon: '🏅',
    title: 'Sertifikasi Halal MUI & BPOM',
    desc: 'Produk kami telah lolos uji resmi dari MUI dan BPOM. Konsumen Anda dapat membeli dengan aman dan penuh kepercayaan.',
  },
  {
    icon: '📦',
    title: 'Supply Chain Zero Drama',
    desc: 'Produk dikirim langsung dari fasilitas produksi terpusat. Cold chain terjaga. Stok selalu tersedia untuk mitra aktif.',
  },
  {
    icon: '📈',
    title: 'BEP 6–12 Bulan',
    desc: 'Berdasarkan data mitra aktif kami, mayoritas mencapai balik modal dalam rentang 6 hingga 12 bulan pertama operasional.',
  },
  {
    icon: '🔒',
    title: 'Eksklusivitas Wilayah',
    desc: 'Setiap mitra mendapatkan area eksklusif — tidak ada persaingan sesama mitra Durian Emas di wilayah yang sama.',
  },
  {
    icon: '🤝',
    title: 'Tim Support Dedicated',
    desc: 'Ada tim support yang selalu siap membantu — dari setup awal, pelatihan, hingga strategi pemasaran dan operasional harian.',
  },
]

const stats = [
  { value: '500+', label: 'Mitra Aktif' },
  { value: '34',   label: 'Provinsi' },
  { value: '10+',  label: 'Varian Produk' },
  { value: '<12M', label: 'Rata-rata BEP' },
]
</script>

<style scoped>
@keyframes ticker {
  0%   { transform: translateX(0); }
  100% { transform: translateX(-50%); }
}
.marquee-wrap { width: max-content; }
</style>
