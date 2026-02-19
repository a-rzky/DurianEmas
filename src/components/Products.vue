<template>
  <!-- PRODUCTS: Bento grid — mixed sizes, not a boring uniform grid -->
  <section id="produk" class="bg-offwhite py-24 overflow-hidden">
    <div class="max-w-screen-xl mx-auto px-6 md:px-10">

      <!-- Header: left-aligned, large, with number -->
      <div class="flex flex-col md:flex-row md:items-end md:justify-between mb-14 gap-6">
        <div>
          <span class="text-ink-300 font-body text-xs tracking-[0.25em] uppercase mb-3 block">02 — Produk</span>
          <h2 class="font-display font-black text-ink-900 leading-none" style="font-size: clamp(2.5rem, 5vw, 4.5rem);">
            Lineup<br/><span class="text-gold-500">Produk</span> Kami
          </h2>
        </div>
        <p class="text-ink-400 font-body text-sm max-w-xs leading-relaxed md:text-right">
          Semua dibuat dari durian montong pilihan. Halal, higienis, tanpa pengawet buatan.
        </p>
      </div>

      <!-- Bento grid — asymmetric layout -->
      <div class="grid grid-cols-2 lg:grid-cols-4 grid-rows-auto gap-3 md:gap-4">

        <!-- Card 1: WIDE (spans 2 cols), tall -->
        <div class="col-span-2 row-span-1 group relative bg-ink-900 rounded-2xl md:rounded-3xl overflow-hidden" style="min-height: 280px;">
          <!-- Image placeholder full bg -->
          <div class="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-gold-900/40 to-ink-950">
            <div class="opacity-30 text-center">
              <div class="w-24 h-24 border border-dashed border-gold-400/50 rounded-2xl mx-auto mb-2 flex items-center justify-center">
                <svg class="w-8 h-8 text-gold-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="2" stroke-width="1.5"/><circle cx="8.5" cy="8.5" r="1.5" stroke-width="1.5"/><path d="M21 15l-5-5L5 21" stroke-width="1.5"/></svg>
              </div>
              <p class="text-gold-400/60 text-xs font-mono">PANCAKE_HERO.jpg · 800×400</p>
            </div>
          </div>
          <!-- Content overlay -->
          <div class="absolute inset-0 p-6 flex flex-col justify-between bg-gradient-to-t from-ink-950/90 via-transparent to-transparent">
            <div class="flex justify-between">
              <span class="bg-gold-400 text-ink-950 text-xs font-bold px-3 py-1 rounded-full">Best Seller</span>
              <span class="bg-white/10 backdrop-blur text-white/70 text-xs px-3 py-1 rounded-full font-body">Halal · Frozen</span>
            </div>
            <div>
              <h3 class="font-display font-bold text-white text-xl md:text-2xl mb-1">Pancake Durian Emas</h3>
              <p class="text-white/50 text-sm font-body">Crepe lembut isi durian montong, tanpa pengawet</p>
            </div>
          </div>
        </div>

        <!-- Card 2: Tall right column -->
        <div class="col-span-1 row-span-2 group relative bg-ink-800 rounded-2xl md:rounded-3xl overflow-hidden" style="min-height: 360px;">
          <div class="absolute inset-0 flex items-center justify-center bg-gradient-to-b from-ink-800 to-ink-950">
            <div class="opacity-25 text-center">
              <div class="w-16 h-16 border border-dashed border-gold-400/50 rounded-xl mx-auto mb-2 flex items-center justify-center">
                <svg class="w-6 h-6 text-gold-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="2" stroke-width="1.5"/><circle cx="8.5" cy="8.5" r="1.5" stroke-width="1.5"/><path d="M21 15l-5-5L5 21" stroke-width="1.5"/></svg>
              </div>
              <p class="text-gold-400/50 text-xs font-mono leading-tight">ES_KRIM.jpg<br/>400×600</p>
            </div>
          </div>
          <div class="absolute inset-0 p-5 flex flex-col justify-between bg-gradient-to-t from-ink-950/95 via-transparent to-transparent">
            <span class="bg-white/10 backdrop-blur text-white/70 text-xs px-3 py-1 rounded-full font-body w-fit">Terlaris</span>
            <div>
              <h3 class="font-display font-bold text-white text-lg mb-1">Es Krim Durian</h3>
              <p class="text-white/40 text-xs font-body">Creamy, murni buah, no coloring</p>
            </div>
          </div>
        </div>

        <!-- Card 3: Small square -->
        <div class="col-span-1 group relative bg-gold-400 rounded-2xl md:rounded-3xl overflow-hidden" style="min-height: 170px;">
          <div class="absolute inset-0 flex items-center justify-center opacity-20">
            <div class="text-center">
              <div class="w-14 h-14 border border-dashed border-ink-900/50 rounded-xl mx-auto mb-1 flex items-center justify-center">
                <svg class="w-5 h-5 text-ink-900" fill="none" stroke="currentColor" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="2" stroke-width="1.5"/><circle cx="8.5" cy="8.5" r="1.5" stroke-width="1.5"/><path d="M21 15l-5-5L5 21" stroke-width="1.5"/></svg>
              </div>
            </div>
          </div>
          <div class="absolute inset-0 p-5 flex flex-col justify-end">
            <h3 class="font-display font-bold text-ink-950 text-base mb-0.5">Bolu Durian</h3>
            <p class="text-ink-800/60 text-xs font-body">Ready to eat</p>
          </div>
        </div>

        <!-- Card 4: Small square dark -->
        <div class="col-span-1 group relative bg-ink-900 rounded-2xl md:rounded-3xl overflow-hidden" style="min-height: 170px;">
          <div class="absolute inset-0 flex items-center justify-center opacity-20">
            <svg class="w-5 h-5 text-gold-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="2" stroke-width="1.5"/><circle cx="8.5" cy="8.5" r="1.5" stroke-width="1.5"/><path d="M21 15l-5-5L5 21" stroke-width="1.5"/></svg>
          </div>
          <div class="absolute inset-0 p-5 flex flex-col justify-end">
            <h3 class="font-display font-bold text-white text-base mb-0.5">Dodol Durian</h3>
            <p class="text-white/40 text-xs font-body">Oleh-oleh premium</p>
          </div>
        </div>

        <!-- Card 5: Wide bottom, spans 2 -->
        <div class="col-span-2 lg:col-span-2 group relative rounded-2xl md:rounded-3xl overflow-hidden border border-ink-100" style="min-height: 160px; background: #fdf6e3;">
          <div class="absolute inset-0 p-6 flex items-center justify-between">
            <div>
              <span class="text-ink-300 text-xs font-body block mb-1">+ 3 varian lainnya</span>
              <h3 class="font-display font-bold text-ink-900 text-xl">Lempok · Sirup · &amp; more</h3>
              <p class="text-ink-400 text-sm font-body mt-1">Semua tersedia untuk mitra kami</p>
            </div>
            <a href="#daftar" class="flex-shrink-0 bg-ink-950 text-gold-400 text-sm font-body font-semibold px-5 py-3 rounded-xl hover:bg-ink-800 transition-all">
              Lihat Semua →
            </a>
          </div>
        </div>

      </div>
    </div>
  </section>
</template>

<script setup>
</script>
