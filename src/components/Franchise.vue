<template>
  <!-- FRANCHISE: Bold full-bleed with massive background numbers -->
  <section id="franchise" class="relative bg-offwhite overflow-hidden py-24">

    <!-- Watermark BIG number background -->
    <div class="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden">
      <span class="font-display font-black text-ink-100/60 leading-none" style="font-size: 40vw;">04</span>
    </div>

    <div class="relative max-w-screen-xl mx-auto px-6 md:px-10">
      <!-- Header -->
      <div class="mb-14">
        <span class="text-ink-300 font-body text-xs tracking-[0.25em] uppercase block mb-3">04 — Kemitraan</span>
        <h2 class="font-display font-black text-ink-900 leading-none" style="font-size: clamp(2.5rem, 5vw, 4.5rem);">
          Pilih Jalur<br/>
          <span class="text-gold-500">Bisnis Anda</span>
        </h2>
      </div>

      <!-- Tab switcher — pill style -->
      <div class="flex gap-2 mb-12">
        <button
          v-for="tab in tabs" :key="tab.key"
          @click="active = tab.key"
          :class="[
            'px-6 py-3 rounded-full font-body font-semibold text-sm transition-all',
            active === tab.key
              ? 'bg-ink-950 text-gold-400 shadow-lg'
              : 'bg-ink-100 text-ink-500 hover:bg-ink-200'
          ]"
        >{{ tab.label }}</button>
      </div>

      <!-- Franchise packages: horizontal scroll on mobile, 3-col on desktop -->
      <div v-if="active === 'franchise'" class="grid md:grid-cols-3 gap-5">
        <div
          v-for="(pkg, i) in franchisePackages"
          :key="pkg.name"
          :class="[
            'relative rounded-3xl p-8 transition-all hover:-translate-y-1 duration-300',
            pkg.featured
              ? 'bg-ink-950 text-white ring-2 ring-gold-400 shadow-2xl shadow-ink-900/40'
              : 'bg-white border border-ink-100 hover:border-ink-200 hover:shadow-xl'
          ]"
        >
          <!-- Featured label -->
          <div v-if="pkg.featured" class="absolute -top-3 left-8">
            <span class="bg-gold-400 text-ink-950 text-xs font-bold px-4 py-1.5 rounded-full">★ Paling Populer</span>
          </div>

          <!-- Package name & tier indicator -->
          <div class="flex items-center justify-between mb-6">
            <div>
              <p :class="['text-xs font-body tracking-widest uppercase mb-1', pkg.featured ? 'text-gold-400/60' : 'text-ink-300']">{{ pkg.tier }}</p>
              <h3 :class="['font-display font-bold text-2xl', pkg.featured ? 'text-white' : 'text-ink-900']">{{ pkg.name }}</h3>
            </div>
            <div :class="['w-12 h-12 rounded-2xl flex items-center justify-center text-2xl', pkg.featured ? 'bg-gold-400/10' : 'bg-ink-50']">
              {{ pkg.icon }}
            </div>
          </div>

          <!-- Price -->
          <div class="mb-8">
            <p :class="['text-xs font-body mb-1', pkg.featured ? 'text-white/40' : 'text-ink-400']">Investasi awal mulai</p>
            <p :class="['font-display font-black text-3xl', pkg.featured ? 'text-gold-400' : 'text-ink-900']">{{ pkg.price }}</p>
          </div>

          <!-- Features -->
          <ul class="space-y-3 mb-8">
            <li v-for="item in pkg.features" :key="item" class="flex items-start gap-3">
              <svg :class="['w-4 h-4 flex-shrink-0 mt-0.5', pkg.featured ? 'text-gold-400' : 'text-ink-400']" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/>
              </svg>
              <span :class="['text-sm font-body leading-snug', pkg.featured ? 'text-white/70' : 'text-ink-600']">{{ item }}</span>
            </li>
          </ul>

          <a href="#daftar" :class="[
            'block text-center py-3.5 rounded-2xl font-body font-semibold text-sm transition-all',
            pkg.featured
              ? 'bg-gold-400 text-ink-950 hover:bg-gold-300 hover:scale-105'
              : 'border-2 border-ink-900 text-ink-900 hover:bg-ink-950 hover:text-gold-400'
          ]">
            Pilih Paket Ini
          </a>
        </div>
      </div>

      <!-- Distributor view -->
      <div v-else class="grid md:grid-cols-2 gap-6 max-w-3xl">
        <div v-for="pkg in distributorPackages" :key="pkg.name"
          class="bg-white border border-ink-100 rounded-3xl p-8 hover:border-ink-200 hover:shadow-xl hover:-translate-y-1 transition-all">
          <div class="text-4xl mb-5">{{ pkg.icon }}</div>
          <h3 class="font-display font-bold text-ink-900 text-2xl mb-1">{{ pkg.name }}</h3>
          <p class="text-gold-600 font-body text-sm mb-4">{{ pkg.subtitle }}</p>
          <p class="text-ink-500 font-body text-sm leading-relaxed mb-6">{{ pkg.desc }}</p>
          <ul class="space-y-2 mb-8">
            <li v-for="item in pkg.features" :key="item" class="flex items-center gap-3 text-sm text-ink-600 font-body">
              <span class="w-1.5 h-1.5 rounded-full bg-gold-400 flex-shrink-0"/>
              {{ item }}
            </li>
          </ul>
          <a href="#daftar" class="block text-center border-2 border-ink-900 text-ink-900 hover:bg-ink-950 hover:text-gold-400 py-3 rounded-2xl font-body font-semibold text-sm transition-all">
            Daftar Distributor
          </a>
        </div>
      </div>

      <!-- Bottom note -->
      <p class="text-ink-300 font-body text-xs mt-10">* Harga sewaktu-waktu dapat berubah. Hubungi tim kami untuk penawaran terkini.</p>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'
const active = ref('franchise')
const tabs = [
  { key: 'franchise', label: '🏪 Franchise' },
  { key: 'distributor', label: '🚚 Distributor' },
]
const franchisePackages = [
  {
    name: 'Starter', tier: 'Paket 01', icon: '🌱', featured: false, price: 'Hubungi Kami',
    features: ['Booth portable 1 unit','Starter kit Rp 5jt','Training 2 hari','Desain branding lengkap','Support marketing','Hak wilayah kelurahan'],
  },
  {
    name: 'Business', tier: 'Paket 02', icon: '⭐', featured: true, price: 'Hubungi Kami',
    features: ['Gerai semi-permanen','Starter kit Rp 15jt','Training + pendampingan 1 bulan','Full branding & signage','Marketing digital intensif','Hak eksklusif kecamatan','Target BEP 6–10 bulan'],
  },
  {
    name: 'Premium', tier: 'Paket 03', icon: '👑', featured: false, price: 'Hubungi Kami',
    features: ['Gerai permanen premium','Starter kit Rp 30jt','Training tim lengkap','Full branding premium','Dedicated account manager','Hak eksklusif kabupaten/kota'],
  },
]
const distributorPackages = [
  {
    icon: '🏠', name: 'Reseller', subtitle: 'Mulai dari rumah, modal ringan',
    desc: 'Jual produk Durian Emas dari rumah atau online. Cocok untuk pemula yang ingin coba dulu.',
    features: ['Harga beli lebih murah dari retail','Minimum order terjangkau','Bebas jual di platform manapun','Materi promosi siap pakai'],
  },
  {
    icon: '🚚', name: 'Distributor Area', subtitle: 'Suplai ke banyak reseller di wilayah Anda',
    desc: 'Jadilah pusat distribusi di kota Anda. Kelola jaringan reseller dan raih margin lebih besar.',
    features: ['Harga distributor terbaik','Hak area eksklusif','Stok terjamin dari pusat','Laporan penjualan digital real-time'],
  },
]
</script>
