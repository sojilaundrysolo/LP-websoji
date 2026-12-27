import { config, fields, collection } from '@keystatic/core';

export default config({
  // Mode lokal untuk development (menyimpan file .md langsung ke src/content/blog/).
  // Untuk produksi, ganti ke salah satu konfigurasi berikut:
  //
  // 1) GitHub Mode:
  // storage: {
  //   kind: 'github',
  //   repo: {
  //     owner: 'sojilaundrysolo',
  //     name: 'LP-websoji',
  //   },
  // },
  //
  // 2) Keystatic Cloud Mode:
  // storage: {
  //   kind: 'cloud',
  // },
  // cloud: {
  //   project: 'sojilaundrysolo/lp-websoji',
  // },
  storage: {
    kind: 'local',
  },
  ui: {
    brand: {
      name: 'Soji Laundry Blog',
    },
  },
  collections: {
    blog: collection({
      label: 'Blog',
      slugField: 'title',
      path: 'src/content/blog/*',
      format: { contentField: 'content' },
      schema: {
        title: fields.slug({
          name: {
            label: 'Judul Artikel',
            validation: { isRequired: true },
          },
        }),
        description: fields.text({
          label: 'Deskripsi SEO',
          description: 'Ringkasan singkat (140–160 karakter) untuk meta description & kartu artikel.',
          multiline: true,
          validation: { isRequired: true },
        }),
        pubDate: fields.date({
          label: 'Tanggal Publikasi',
          defaultValue: { kind: 'today' },
          validation: { isRequired: true },
        }),
        heroImage: fields.image({
          label: 'Gambar Utama (Hero Image)',
          description: 'Opsional. Disarankan rasio 16:9 atau 4:3 (format WebP/JPG/PNG).',
          directory: 'public/images/blog',
          publicPath: '/images/blog/',
        }),
        tags: fields.array(fields.text({ label: 'Tag' }), {
          label: 'Tags',
          itemLabel: (props) => props.value || 'Tag baru',
        }),
        content: fields.markdoc({
          label: 'Isi Artikel',
          extension: 'md',
        }),
      },
    }),
  },
});
