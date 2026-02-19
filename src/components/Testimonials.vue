<template>
  <!-- TESTIMONIALS: Staggered overlapping cards, not a boring grid -->
  <section id="testimoni" class="bg-offwhite py-24 overflow-hidden">
    <div class="max-w-screen-xl mx-auto px-6 md:px-10">

      <!-- Header split -->
      <div class="flex flex-col md:flex-row md:items-end md:justify-between mb-16 gap-6">
        <div>
          <span class="text-ink-300 font-body text-xs tracking-[0.25em] uppercase block mb-3">06 — Testimoni</span>
          <h2 class="font-display font-black text-ink-900 leading-none" style="font-size: clamp(2.5rem, 5vw, 4.5rem);">
            Kata Mereka<br/>
            <span class="text-gold-500">yang Sudah</span><br/>Bergabung
          </h2>
        </div>
        <div class="max-w-xs">
          <p class="text-ink-400 font-body text-sm leading-relaxed mb-4">500+ mitra aktif di seluruh Indonesia telah membuktikan. Ini cerita sebagian dari mereka.</p>
          <a href="https://www.instagram.com/durianemas.id/" target="_blank" class="inline-flex items-center gap-2 text-sm font-body font-medium text-ink-600 hover:text-ink-900 transition-colors">
            <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
            Lihat di @durianemas.id →
          </a>
        </div>
      </div>

      <!-- Staggered card layout -->
      <div class="grid md:grid-cols-3 gap-5 items-start">

        <!-- Card 1: Normal position -->
        <div class="bg-white rounded-3xl p-8 border border-ink-100 hover:border-ink-200 hover:shadow-xl transition-all">
          <div class="flex gap-1 mb-5">
            <svg v-for="s in 5" :key="s" class="w-4 h-4 text-gold-400" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
            </svg>
          </div>
          <p class="text-ink-600 font-body text-sm leading-relaxed mb-6">"Paket Starter saya sudah BEP dalam 8 bulan. Produknya laku keras di area saya, dan tim pusat sangat responsif."</p>
          <div class="flex items-center gap-3 pt-5 border-t border-ink-50">
            <div class="w-10 h-10 rounded-full bg-gold-400 flex items-center justify-center font-display font-bold text-ink-950">R</div>
            <div>
              <p class="font-display font-semibold text-ink-900 text-sm">Rina Wulandari</p>
              <p class="text-ink-400 text-xs font-body">Franchise Starter · Medan</p>
            </div>
          </div>
        </div>

        <!-- Card 2: Pushed DOWN (stagger effect) -->
        <div class="bg-ink-950 rounded-3xl p-8 ring-1 ring-gold-400/30 hover:ring-gold-400/60 hover:shadow-2xl hover:shadow-ink-900/30 transition-all md:mt-10">
          <div class="flex gap-1 mb-5">
            <svg v-for="s in 5" :key="s" class="w-4 h-4 text-gold-400" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
            </svg>
          </div>
          <p class="text-white/70 font-body text-sm leading-relaxed mb-6">"Sekarang saya punya 12 reseller di bawah saya. Margin yang ditawarkan kompetitif dan produknya selalu habis setiap pengiriman."</p>
          <div class="flex items-center gap-3 pt-5 border-t border-white/5">
            <div class="w-10 h-10 rounded-full bg-gold-400 flex items-center justify-center font-display font-bold text-ink-950">B</div>
            <div>
              <p class="font-display font-semibold text-white text-sm">Budi Santoso</p>
              <p class="text-white/30 text-xs font-body">Distributor Area · Surabaya</p>
            </div>
          </div>
        </div>

        <!-- Card 3: Pushed UP slightly -->
        <div class="bg-white rounded-3xl p-8 border border-ink-100 hover:border-ink-200 hover:shadow-xl transition-all md:-mt-5">
          <div class="flex gap-1 mb-5">
            <svg v-for="s in 5" :key="s" class="w-4 h-4 text-gold-400" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
            </svg>
          </div>
          <p class="text-ink-600 font-body text-sm leading-relaxed mb-6">"Tidak menyesal bergabung. Sistem bisnisnya jelas, produk berkualitas, dan ada yang selalu mendampingi ketika kesulitan."</p>
          <div class="flex items-center gap-3 pt-5 border-t border-ink-50">
            <div class="w-10 h-10 rounded-full bg-gold-400 flex items-center justify-center font-display font-bold text-ink-950">D</div>
            <div>
              <p class="font-display font-semibold text-ink-900 text-sm">Dewi Rahayu</p>
              <p class="text-ink-400 text-xs font-body">Franchise Business · Bandung</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
