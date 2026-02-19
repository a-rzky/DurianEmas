<template>
  <!-- HERO: Full-bleed dark with bold editorial split layout -->
  <section class="relative min-h-screen bg-ink-950 overflow-hidden flex flex-col">

    <!-- Subtle grid background -->
    <div class="absolute inset-0 opacity-[0.03]" style="background-image: linear-gradient(#f59e0b 1px, transparent 1px), linear-gradient(90deg, #f59e0b 1px, transparent 1px); background-size: 60px 60px;"/>

    <!-- Gold glow top-left -->
    <div class="absolute -top-32 -left-32 w-[500px] h-[500px] rounded-full pointer-events-none" style="background: radial-gradient(circle, rgba(245,158,11,0.12) 0%, transparent 70%);"/>
    <!-- Gold glow bottom-right -->
    <div class="absolute -bottom-20 right-0 w-[400px] h-[400px] rounded-full pointer-events-none" style="background: radial-gradient(circle, rgba(245,158,11,0.08) 0%, transparent 70%);"/>

    <!-- Main layout: asymmetric split -->
    <div class="flex-1 flex flex-col lg:flex-row">

      <!-- LEFT: Text block — takes ~55% -->
      <div class="relative z-10 flex flex-col justify-center px-8 md:px-16 lg:px-20 pt-28 pb-16 lg:py-45 lg:w-[55%]">

        <!-- Eyebrow label -->
        <div class="fade-up flex items-center gap-3 mb-8">
          <div class="h-px w-10 bg-gold-400"/>
          <span class="text-gold-400 font-body text-xs tracking-[0.2em] uppercase font-medium">Peluang Bisnis Premium</span>
        </div>

        <!-- Headline — super large, tight -->
        <h1 class="fade-up fade-up-delay-1 font-display font-black text-white leading-[0.92] mb-8 text-balance" style="font-size: clamp(3rem, 7vw, 6rem);">
          Bisnis<br/>
          <span class="text-gold-400">Durian</span><br/>
          <span class="text-white/30">yang</span> Untung<br/>
          <em class="not-italic text-white">Beneran.</em>
        </h1>

        <p class="fade-up fade-up-delay-2 text-white/50 font-body text-base md:text-lg leading-relaxed max-w-md mb-10">
          Franchise & distributor produk olahan durian premium. 
          Sistem bisnis terbukti, modal fleksibel, untung dari bulan pertama.
        </p>

        <!-- CTA row -->
        <div class="fade-up fade-up-delay-3 flex flex-wrap items-center gap-4 mb-16">
          <a href="#daftar" class="group inline-flex items-center gap-3 bg-gold-400 hover:bg-gold-300 text-ink-950 font-body font-bold text-base px-8 py-4 rounded-2xl transition-all hover:scale-105 hover:shadow-2xl hover:shadow-gold-400/30">
            Mulai Sekarang
            <svg class="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M17 8l4 4m0 0l-4 4m4-4H3"/>
            </svg>
          </a>
          <a href="#produk" class="text-white/40 hover:text-white font-body text-sm flex items-center gap-2 transition-colors group">
            <span class="w-8 h-8 rounded-full border border-white/20 group-hover:border-white/40 flex items-center justify-center transition-colors">
              <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/>
              </svg>
            </span>
            Lihat produk
          </a>
        </div>

        <!-- Stats row — inline, no box -->
        <!-- <div class="fade-up fade-up-delay-4 grid grid-cols-4 gap-0 border-t border-white/10 pt-8 max-w-md">
          <div v-for="(s, i) in stats" :key="s.label" :class="['', i > 0 ? 'pl-5 border-l border-white/10' : '']">
            <div class="font-display font-black text-gold-400 text-2xl leading-none">{{ s.value }}</div>
            <div class="text-white/30 text-xs font-body mt-1 leading-tight">{{ s.label }}</div>
          </div>
        </div> -->
      </div>

      <!-- RIGHT: Stacked image panels — takes ~45% -->
      <div class="relative lg:w-[45%] h-64 lg:h-auto overflow-hidden">
        <!-- Three stacked image slots with offset -->
        <div class="absolute inset-0 flex flex-col gap-2 p-4 lg:p-6 pt-20 lg:pt-24">

          <!-- Top image — wider -->
          <div class="relative flex-[1.2] rounded-2xl overflow-hidden bg-ink-800 border border-white/5">
            <div class="absolute inset-0 bg-gradient-to-br from-gold-900/30 to-ink-900 flex items-center justify-center">
              <div class="text-center opacity-40">
                <div class="w-20 h-20 border border-dashed border-gold-400/40 rounded-xl mx-auto mb-2 flex items-center justify-center">
                  <svg class="w-7 h-7 text-gold-400/60" fill="none" stroke="currentColor" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="2" stroke-width="1.5"/><circle cx="8.5" cy="8.5" r="1.5" stroke-width="1.5"/><path d="M21 15l-5-5L5 21" stroke-width="1.5"/></svg>
                </div>
                <p class="text-gold-400/50 text-xs font-mono">FOTO_PRODUK_1.jpg</p>
              </div>
            </div>
            <!-- Label overlay bottom -->
            <div class="absolute bottom-0 inset-x-0 p-4 bg-gradient-to-t from-ink-950">
              <span class="text-white/70 font-body text-xs">Pancake Durian Emas</span>
            </div>
            <!-- Badge -->
            <div class="absolute bottom-3 right-3 bg-gold-400 text-ink-950 text-xs font-bold px-2.5 py-1 rounded-full">Best Seller</div>
          </div>

          <!-- Bottom row: two smaller side by side -->
          <div class="flex gap-2 flex-1">
            <div class="flex-1 rounded-2xl overflow-hidden bg-ink-800 border border-white/5 relative">
              <div class="absolute inset-0 bg-gradient-to-br from-ink-800 to-ink-900 flex items-center justify-center">
                <div class="text-center opacity-40">
                  <div class="w-14 h-14 border border-dashed border-gold-400/40 rounded-lg mx-auto mb-1 flex items-center justify-center">
                    <svg class="w-5 h-5 text-gold-400/60" fill="none" stroke="currentColor" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="2" stroke-width="1.5"/><circle cx="8.5" cy="8.5" r="1.5" stroke-width="1.5"/><path d="M21 15l-5-5L5 21" stroke-width="1.5"/></svg>
                  </div>
                  <p class="text-gold-400/40 text-xs font-mono leading-tight">FOTO_2.jpg</p>
                </div>
              </div>
              <div class="absolute bottom-0 inset-x-0 p-3 bg-gradient-to-t from-ink-950">
                <span class="text-white/60 font-body text-xs">Es Krim Durian</span>
              </div>
            </div>
            <div class="flex-1 rounded-2xl overflow-hidden bg-ink-800 border border-white/5 relative">
              <div class="absolute inset-0 bg-gradient-to-br from-gold-950/20 to-ink-900 flex items-center justify-center">
                <div class="text-center opacity-40">
                  <div class="w-14 h-14 border border-dashed border-gold-400/40 rounded-lg mx-auto mb-1 flex items-center justify-center">
                    <svg class="w-5 h-5 text-gold-400/60" fill="none" stroke="currentColor" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="2" stroke-width="1.5"/><circle cx="8.5" cy="8.5" r="1.5" stroke-width="1.5"/><path d="M21 15l-5-5L5 21" stroke-width="1.5"/></svg>
                  </div>
                  <p class="text-gold-400/40 text-xs font-mono leading-tight">FOTO_3.jpg</p>
                </div>
              </div>
              <div class="absolute bottom-0 inset-x-0 p-3 bg-gradient-to-t from-ink-950">
                <span class="text-white/60 font-body text-xs">Dodol Durian</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Scrolling ticker at bottom -->
    <div class="relative z-10 border-t border-white/10 py-4 overflow-hidden">
      <div class="ticker-track flex gap-12 whitespace-nowrap" style="animation: ticker 20s linear infinite;">
        <span v-for="n in 8" :key="n" class="flex items-center gap-6 text-white/20 text-sm font-body">
          <span class="text-gold-400/60">✦</span> Halal MUI
          <span class="text-gold-400/60">✦</span> 500+ Mitra
          <span class="text-gold-400/60">✦</span> 34 Provinsi
          <span class="text-gold-400/60">✦</span> Non-Pengawet
          <span class="text-gold-400/60">✦</span> ROI &lt; 12 Bulan
        </span>
      </div>
    </div>
  </section>
</template>

<script setup>
const stats = [
  { value: '500+', label: 'Mitra' },
  { value: '34', label: 'Provinsi' },
  { value: '98%', label: 'Puas' },
  { value: '5yr', label: 'Pengalaman' },
]
</script>

<style scoped>
@keyframes ticker {
  0%   { transform: translateX(0); }
  100% { transform: translateX(-50%); }
}
.ticker-track { width: max-content; }
</style>
