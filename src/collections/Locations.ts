import type { CollectionConfig } from 'payload'

export const Locations: CollectionConfig = {
  slug: 'locations',
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'type', 'state', 'slug'],
  },
  access: { read: () => true },
  fields: [
    {
      name: 'name',
      type: 'text',
      required: true,
      label: 'Nome (ex: Florianópolis, Guia Floripa, Jurerê)',
    },
    {
      name: 'slug',
      type: 'text',
      required: true,
      label: 'Slug da URL (ex: florianopolis, guia-floripa, jurere)',
    },
    {
      name: 'type',
      type: 'select',
      required: true,
      defaultValue: 'city',
      label: 'Nível Geográfico',
      options: [
        { label: 'Cidade (ex: /florianopolis/)', value: 'city' },
        { label: 'Hub de Guias da Cidade (ex: /florianopolis/guia-floripa/)', value: 'city_guide_hub' },
        { label: 'Bairro (ex: /florianopolis/jurere/)', value: 'neighborhood' },
      ],
    },
    {
      name: 'state',
      type: 'relationship',
      relationTo: 'states',
      required: true,
      label: 'Estado',
    },
    {
      name: 'parentCity',
      type: 'relationship',
      relationTo: 'locations',
      label: 'Cidade Pai (Obrigatório se for Bairro ou Hub de Guias da Cidade)',
      filterOptions: {
        type: { equals: 'city' },
      },
    },
    {
      name: 'socialChannelUrl',
      type: 'text',
      label: 'Link do Canal Local (maisperto.com.br)',
    },
  ],
}
