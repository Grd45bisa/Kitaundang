# Kitaundang

Kitaundang adalah platform undangan digital universal untuk berbagai jenis acara seperti pernikahan, aqiqah, khitan, ulang tahun, wisuda, syukuran, gathering, seminar, dan acara spesial lainnya.

Project ini akan dibangun ulang dari `Toko_FIX.html` menjadi aplikasi `Next.js` agar lebih kuat untuk SEO, lebih siap untuk scale, dan lebih mudah dikembangkan ke sistem admin, dashboard, katalog template, dan pengelolaan pesanan.

Domain utama yang dituju:

- `https://kitaundang.my.id`

## Visi

Membangun website undangan digital universal yang:

- cepat diakses
- mudah ditemukan di Google
- lebih siap tampil di AI search / generative results
- mudah dikelola oleh admin
- mudah dipakai untuk menampilkan template
- mudah dipakai untuk mengelola pesanan undangan dari customer

## Tujuan Utama

- Mengubah landing page statis `Toko_FIX.html` menjadi website `Next.js`
- Menjadikan brand tidak hanya fokus ke undangan pernikahan, tapi juga berbagai kategori undangan
- Menyediakan halaman admin login khusus internal
- Menyediakan dashboard admin untuk:
- mengelola template undangan
- menyimpan kode HTML template
- menampilkan template ke section katalog publik
- mengelola data pesanan customer
- mengelola data undangan customer yang sudah aktif

## Kenapa Next.js

Next.js dipilih karena cocok untuk kebutuhan berikut:

- `SEO-friendly` dengan server rendering, metadata, sitemap, structured data, dan routing yang bersih
- performa lebih baik dibanding file HTML statis manual untuk project yang akan terus berkembang
- mudah dipisah antara halaman publik dan halaman admin
- mudah terhubung ke database, auth, storage, dan CMS internal
- siap untuk scale ke multi-page dan dynamic route

## Fokus SEO dan GEO

### SEO

Website harus dioptimalkan untuk:

- keyword utama seperti `undangan digital`, `undangan digital pernikahan`, `undangan digital aqiqah`, `undangan digital ulang tahun`, `jasa bikin undangan digital`, dan variasi lokal lain
- metadata yang rapi per halaman
- heading structure yang benar
- internal linking yang jelas
- performa Core Web Vitals yang baik
- sitemap dan robots yang benar
- halaman kategori yang bisa diindeks

### GEO

GEO di sini diarahkan ke `Generative Engine Optimization`, yaitu supaya brand dan halaman Kitaundang lebih mudah dipahami serta dirujuk oleh mesin AI, search generatif, dan answer engine.

Pendekatan yang akan dipakai:

- copy yang jelas, spesifik, dan tidak ambigu
- struktur informasi yang rapi per kategori undangan
- FAQ yang kuat dan relevan
- schema markup / structured data
- halaman layanan yang menjelaskan apa yang dikerjakan Kitaundang
- halaman template dan kategori yang mudah dirangkum AI
- brand entity yang konsisten: `Kitaundang`, domain `kitaundang.my.id`, layanan, lokasi, kontak

## Scope Website

Project dibagi menjadi 2 area besar:

- area publik
- area admin

## Area Publik

Area publik adalah bagian yang bisa diakses semua pengunjung.

### Fitur awal

- landing page utama
- section template undangan
- section kategori undangan
- section keunggulan
- section cara pesan
- section testimoni
- section FAQ
- CTA ke WhatsApp

### Fitur lanjutan

- halaman kategori undangan
- halaman detail template
- halaman demo template
- halaman blog / artikel SEO
- halaman pricing
- halaman kontak

## Area Admin

Area admin hanya untuk internal Kitaundang.

### Fitur awal admin

- login admin
- dashboard ringkasan
- CRUD template
- input kategori template
- input preview template
- input thumbnail template
- input HTML template
- data pesanan customer
- status pengerjaan undangan

### Fungsi dashboard admin

Dashboard ini nantinya dipakai untuk:

- menambahkan template baru
- menyimpan kode HTML untuk template undangan
- mengatur template mana yang tampil di section template publik
- menyimpan daftar order customer
- menyimpan data undangan customer yang sedang dikerjakan atau sudah aktif
- memisahkan template katalog dengan undangan customer

## Konsep Data yang Dibutuhkan

Minimal akan ada beberapa entitas utama:

### 1. Admin

- id
- name
- email
- password hash
- role
- createdAt

### 2. Template

- id
- slug
- title
- category
- shortDescription
- thumbnail
- previewImages
- htmlContent
- cssContent
- jsContent
- isFeatured
- isPublished
- seoTitle
- seoDescription
- createdAt
- updatedAt

### 3. Invitation Order

- id
- orderCode
- customerName
- customerPhone
- customerEmail
- eventType
- templateId
- eventTitle
- eventDate
- status
- notes
- createdAt
- updatedAt

### 4. Customer Invitation

- id
- orderId
- slug
- customData
- renderedHtml
- isPublished
- publishedUrl
- createdAt
- updatedAt

### 5. Category

- id
- name
- slug
- description
- isActive

## Kategori Undangan yang Ditargetkan

Kategori utama yang akan didukung:

- Pernikahan
- Aqiqah
- Khitan
- Ulang Tahun
- Wisuda
- Syukuran
- Seminar
- Gathering
- Event Lainnya

## Arsitektur Halaman yang Disarankan

### Public routes

- `/`
- `/templates`
- `/templates/[slug]`
- `/kategori/[slug]`
- `/blog`
- `/blog/[slug]`
- `/tentang`
- `/kontak`

### Admin routes

- `/admin/login`
- `/admin`
- `/admin/templates`
- `/admin/templates/new`
- `/admin/templates/[id]`
- `/admin/orders`
- `/admin/orders/[id]`
- `/admin/invitations`
- `/admin/categories`

## Struktur Project yang Disarankan

```txt
Kitaundang/
  app/
    (public)/
      page.tsx
      templates/
        page.tsx
        [slug]/
          page.tsx
      kategori/
        [slug]/
          page.tsx
      blog/
        page.tsx
        [slug]/
          page.tsx
      tentang/
        page.tsx
      kontak/
        page.tsx
    admin/
      login/
        page.tsx
      page.tsx
      templates/
        page.tsx
        new/
          page.tsx
        [id]/
          page.tsx
      orders/
        page.tsx
        [id]/
          page.tsx
      invitations/
        page.tsx
      categories/
        page.tsx
    api/
    layout.tsx
    sitemap.ts
    robots.ts
  components/
    layout/
    sections/
    templates/
    admin/
    ui/
  lib/
    seo/
    auth/
    db/
    validations/
  public/
    images/
    logos/
  prisma/
    schema.prisma
  styles/
  middleware.ts
  README.md
```

## Teknologi yang Disarankan

Stack awal yang disarankan:

- `Next.js` App Router
- `TypeScript`
- `Tailwind CSS` atau `CSS Modules`
- `Prisma`
- `PostgreSQL`
- `NextAuth` atau auth custom berbasis session/JWT
- `Zod` untuk validasi
- `React Hook Form` untuk form admin
- `Cloudinary` atau storage lain untuk gambar template

## Migrasi dari Toko_FIX.html

`Toko_FIX.html` akan dijadikan referensi UI awal untuk landing page publik.

### Bagian yang bisa dipertahankan

- visual direction
- struktur hero
- section template
- section keunggulan
- section FAQ
- CTA utama

### Bagian yang harus diubah

- copy harus jadi universal, bukan wedding-only
- template card harus mendukung banyak kategori undangan
- tab kategori harus berbasis jenis acara
- metadata harus dipindahkan ke sistem metadata Next.js
- script interaktif harus dipisah menjadi komponen React

## Strategi Konten

Supaya kuat di SEO dan GEO, konten harus dibangun dengan struktur berikut:

- halaman utama untuk menjelaskan brand dan value utama
- halaman kategori untuk setiap jenis undangan
- halaman template untuk menangkap pencarian berbasis desain
- blog untuk keyword informasional
- FAQ untuk menangkap pertanyaan long-tail

Contoh halaman kategori:

- `/kategori/pernikahan`
- `/kategori/aqiqah`
- `/kategori/khitan`
- `/kategori/ulang-tahun`
- `/kategori/wisuda`

## Auth dan Keamanan

Karena admin bersifat internal, kebutuhan dasarnya:

- halaman login admin khusus
- route admin diproteksi middleware
- session aman
- password di-hash
- role minimal `admin`
- audit dasar untuk perubahan penting jika nanti dibutuhkan

### Mode sementara untuk development

Untuk tahap sekarang, auth admin dibuat sementara dalam mode dummy:

- route login ada di `/admin/login`
- tidak ada form email dan password
- cukup satu tombol login
- saat tombol ditekan, user langsung masuk ke `/admin`
- belum ada validasi database, session production, atau proteksi login sungguhan

Tujuan mode ini adalah mempercepat pengerjaan UI admin dan dashboard terlebih dahulu sebelum backend auth dibangun.

## Dashboard Admin dan HTML Template

Admin dashboard akan punya fitur untuk menyimpan template berbasis HTML.

### Isi dashboard yang disarankan untuk tahap awal

Dashboard awal sebaiknya berisi:

- summary card untuk template aktif
- summary card untuk kategori acara
- summary card untuk order yang masuk
- summary card untuk undangan yang sudah publish
- quick actions admin
- pipeline status order
- recent orders
- kesehatan katalog template per kategori
- aktivitas terbaru tim admin

Kemungkinan ada 2 pendekatan:

### Pendekatan A

Template disimpan sebagai data terstruktur:

- judul
- thumbnail
- kategori
- field konten
- komponen render React

Kelebihan:

- lebih aman
- lebih maintainable
- lebih mudah dioptimasi SEO

### Pendekatan B

Template disimpan sebagai HTML/CSS/JS mentah di dashboard admin.

Kelebihan:

- fleksibel
- cepat untuk input template custom

Risiko:

- lebih sulit diamankan
- lebih sulit dirawat
- lebih rawan error rendering

Untuk jangka panjang, pendekatan yang lebih sehat adalah:

- katalog template publik pakai data terstruktur + komponen React
- template customer custom bisa punya area penyimpanan HTML terbatas jika memang diperlukan

## MVP yang Disarankan

Tahap pertama sebaiknya fokus ke MVP berikut:

- landing page universal
- halaman daftar template
- halaman kategori undangan
- login admin
- dashboard admin sederhana
- CRUD template dasar
- CRUD kategori dasar
- daftar order customer

## Roadmap Bertahap

### Phase 1

- setup Next.js
- migrasi landing page dari `Toko_FIX.html`
- ubah copy jadi universal
- setup metadata dasar

### Phase 2

- buat halaman template dan kategori
- setup database
- buat schema awal
- CRUD admin dasar

### Phase 3

- auth admin
- proteksi route admin
- dashboard order
- status invitation

### Phase 4

- blog SEO
- schema markup lanjutan
- analytics
- optimasi performa

## Catatan Branding

Brand utama:

- `Kitaundang`

Domain utama:

- `kitaundang.my.id`

Pesan brand:

- elegant
- universal
- mudah dibagikan
- cepat diproses
- cocok untuk banyak acara

## Deliverable Awal yang Akan Dibuat

Saat project mulai dikerjakan, target awalnya:

- inisialisasi project Next.js di folder `Kitaundang`
- migrasi UI dari `Toko_FIX.html`
- ubah seluruh copy agar universal
- setup struktur route publik dan admin
- siapkan pondasi untuk SEO dan GEO

## Status Dokumen

Dokumen ini adalah blueprint awal project. Isinya akan terus diperbarui seiring arsitektur, kebutuhan admin, dan model data mulai difinalkan.
