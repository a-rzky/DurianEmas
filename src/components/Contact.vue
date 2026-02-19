<template>
  <!-- CONTACT: Two-tone split screen — left dark, right light -->
  <section id="daftar" class="min-h-screen flex flex-col lg:flex-row overflow-hidden">

    <!-- LEFT PANEL: Dark, info + social proof -->
    <div class="relative lg:w-[42%] bg-ink-950 px-8 md:px-14 py-20 flex flex-col justify-center overflow-hidden">
      <!-- Background decoration -->
      <div class="absolute top-0 left-0 w-80 h-80 rounded-full pointer-events-none" style="background: radial-gradient(circle, rgba(245,158,11,0.07) 0%, transparent 70%);"/>
      <div class="absolute bottom-0 right-0 w-60 h-60 rounded-full pointer-events-none" style="background: radial-gradient(circle, rgba(245,158,11,0.05) 0%, transparent 70%);"/>

      <div class="relative z-10">
        <span class="text-white/20 font-body text-xs tracking-[0.25em] uppercase block mb-6">07 — Daftar Mitra</span>

        <h2 class="font-display font-black text-white leading-none mb-8" style="font-size: clamp(2.5rem, 4vw, 4rem);">
          Mulai<br/>
          Perjalanan<br/>
          Bisnis<br/>
          <span class="text-gold-400">Anda.</span>
        </h2>

        <p class="text-white/40 font-body text-sm leading-relaxed mb-12 max-w-xs">
          Tim Durian Emas siap membantu Anda memilih paket terbaik. Konsultasi pertama 100% gratis, tanpa komitmen.
        </p>

        <!-- Contact cards -->
        <div class="space-y-3 mb-12">
          <a v-for="c in contacts" :key="c.label" :href="c.href" target="_blank"
            class="flex items-center gap-4 p-4 rounded-2xl border border-white/5 hover:border-gold-400/30 hover:bg-white/[0.03] transition-all group">
            <div class="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-xl flex-shrink-0 group-hover:bg-gold-400/10 transition-colors">{{ c.icon }}</div>
            <div>
              <p class="text-white/30 text-xs font-body mb-0.5">{{ c.label }}</p>
              <p class="text-white/80 font-body text-sm group-hover:text-white transition-colors">{{ c.value }}</p>
            </div>
          </a>
        </div>

        <!-- Jam operasional -->
        <div class="bg-white/[0.03] border border-white/5 rounded-2xl p-5">
          <p class="text-gold-400/60 font-body text-xs uppercase tracking-widest mb-2">Jam Tim Kami</p>
          <p class="text-white font-body font-medium text-sm">Senin – Sabtu: 08.00 – 17.00 WIB</p>
          <p class="text-white/30 font-body text-xs mt-1">Balas WhatsApp dalam &lt; 1 jam</p>
        </div>
      </div>
    </div>

    <!-- RIGHT PANEL: Light, form -->
    <div class="lg:w-[58%] bg-offwhite px-8 md:px-14 py-20 flex items-center">
      <div class="w-full max-w-lg">
        <h3 class="font-display font-black text-ink-900 text-3xl mb-2">Formulir Pendaftaran</h3>
        <p class="text-ink-400 font-body text-sm mb-10">Isi form di bawah — tim kami akan menghubungi Anda dalam 1×24 jam.</p>

        <form @submit.prevent="handleSubmit" class="space-y-5">
          <!-- Name + Phone row -->
          <div class="grid sm:grid-cols-2 gap-4">
            <div>
              <label class="block text-ink-500 font-body text-xs uppercase tracking-widest mb-2">Nama Lengkap *</label>
              <input v-model="form.name" type="text" required placeholder="Nama Anda"
                class="w-full bg-white border border-ink-200 focus:border-ink-900 rounded-xl px-4 py-3 text-ink-900 font-body text-sm placeholder:text-ink-300 outline-none transition-colors shadow-sm"/>
            </div>
            <div>
              <label class="block text-ink-500 font-body text-xs uppercase tracking-widest mb-2">WhatsApp *</label>
              <input v-model="form.phone" type="tel" required placeholder="08xxxxxxxxxx"
                class="w-full bg-white border border-ink-200 focus:border-ink-900 rounded-xl px-4 py-3 text-ink-900 font-body text-sm placeholder:text-ink-300 outline-none transition-colors shadow-sm"/>
            </div>
          </div>

          <div>
            <label class="block text-ink-500 font-body text-xs uppercase tracking-widest mb-2">Email</label>
            <input v-model="form.email" type="email" placeholder="email@contoh.com"
              class="w-full bg-white border border-ink-200 focus:border-ink-900 rounded-xl px-4 py-3 text-ink-900 font-body text-sm placeholder:text-ink-300 outline-none transition-colors shadow-sm"/>
          </div>

          <div>
            <label class="block text-ink-500 font-body text-xs uppercase tracking-widest mb-2">Kota / Kabupaten *</label>
            <input v-model="form.city" type="text" required placeholder="Contoh: Kota Surabaya"
              class="w-full bg-white border border-ink-200 focus:border-ink-900 rounded-xl px-4 py-3 text-ink-900 font-body text-sm placeholder:text-ink-300 outline-none transition-colors shadow-sm"/>
          </div>

          <!-- Package selector — custom styled buttons -->
          <div>
            <label class="block text-ink-500 font-body text-xs uppercase tracking-widest mb-3">Paket Diminati *</label>
            <div class="grid grid-cols-2 md:grid-cols-3 gap-2">
              <button
                v-for="pkg in packages" :key="pkg" type="button"
                @click="form.package = pkg"
                :class="[
                  'px-3 py-2.5 rounded-xl border font-body text-xs font-medium transition-all text-left',
                  form.package === pkg
                    ? 'bg-ink-950 border-ink-950 text-gold-400'
                    : 'bg-white border-ink-200 text-ink-600 hover:border-ink-400'
                ]"
              >{{ pkg }}</button>
            </div>
          </div>

          <div>
            <label class="block text-ink-500 font-body text-xs uppercase tracking-widest mb-2">Pesan</label>
            <textarea v-model="form.message" rows="3" placeholder="Tulis pertanyaan atau ceritakan motivasi Anda..."
              class="w-full bg-white border border-ink-200 focus:border-ink-900 rounded-xl px-4 py-3 text-ink-900 font-body text-sm placeholder:text-ink-300 outline-none transition-colors shadow-sm resize-none"/>
          </div>

          <button type="submit"
            :class="['w-full py-4 rounded-2xl font-body font-bold text-base transition-all', submitted ? 'bg-green-500 text-white' : 'bg-ink-950 text-gold-400 hover:bg-ink-800 hover:scale-[1.02] hover:shadow-xl hover:shadow-ink-900/20']">
            {{ submitted ? '✓ Terkirim! Kami akan segera menghubungi Anda' : 'Kirim & Konsultasi Gratis →' }}
          </button>
          <p class="text-ink-300 font-body text-xs text-center">Data Anda aman. Tidak dibagikan ke pihak ketiga.</p>
        </form>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, reactive } from 'vue'
const submitted = ref(false)
const form = reactive({ name: '', phone: '', email: '', city: '', package: '', message: '' })
const packages = ['Franchise Starter','Franchise Business','Franchise Premium','Distributor Area','Reseller','Konsultasi Dulu']
const contacts = [
  { icon: '📱', label: 'WhatsApp', value: '+62 xxx-xxxx-xxxx', href: 'https://wa.me/62xxxxxxxxxx' },
  { icon: '📸', label: 'Instagram', value: '@durianemas.id', href: 'https://www.instagram.com/durianemas.id/' },
  { icon: '✉️', label: 'Email', value: 'info@durianemas.id', href: 'mailto:info@durianemas.id' },
]
const handleSubmit = () => {
  submitted.value = true
  const msg = encodeURIComponent(`Halo Durian Emas, saya ${form.name} dari ${form.city} tertarik dengan paket ${form.package}.`)
  setTimeout(() => window.open(`https://wa.me/62xxxxxxxxxx?text=${msg}`, '_blank'), 800)
}
</script>
