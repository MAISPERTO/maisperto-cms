import type { CollectionConfig } from 'payload'

export const Categories: CollectionConfig = {
  slug: 'categories',
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'slug', 'scope'],
  },
  access: { read: () => true },
  fields: [
    {
      name: 'name',
      type: 'text',
      required: true,
      label: 'Nome da Categoria / Nicho',
    },
    {
      name: 'slug',
      type: 'text',
      required: true,
      unique: true,
      label: 'Slug',
    },
    {
      name: 'scope',
      type: 'select',
      defaultValue: 'both',
      label: 'Onde aparece',
      options: [
        { label: 'Ambos (Guias e Posts Locais)', value: 'both' },
        { label: 'Subcategoria de /guias/ (13 Nichos)', value: 'guides_niche' },
        { label: 'Editoria de Bairro/Cidade', value: 'local_editorial' },
      ],
    },
    {
      name: 'description',
      type: 'textarea',
      label: 'Descrição SEO da Categoria',
    },
  ],
}
