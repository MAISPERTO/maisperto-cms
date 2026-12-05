import type { CollectionConfig } from 'payload'

export const States: CollectionConfig = {
  slug: 'states',
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['uf', 'name', 'active'],
  },
  access: { read: () => true },
  fields: [
    {
      name: 'uf',
      type: 'text',
      required: true,
      unique: true,
      label: 'Sigla / Subdomínio (ex: sc, sp, rs, pr, df, ce)',
      admin: { description: 'Sempre em letras minúsculas. Corresponde ao subdomínio (ex: sc.maisperto.com.br)' },
    },
    {
      name: 'name',
      type: 'text',
      required: true,
      label: 'Nome do Estado (ex: Santa Catarina)',
    },
    {
      name: 'guidesTitle',
      type: 'text',
      label: 'Título da Pasta /guias/ (ex: Guias de SC)',
    },
    {
      name: 'primaryColor',
      type: 'text',
      defaultValue: '#7A4A1D',
      label: 'Cor Principal (Hex)',
    },
    {
      name: 'socialStationUrl',
      type: 'text',
      label: 'Link da Estação Social (maisperto.com.br)',
    },
    {
      name: 'active',
      type: 'checkbox',
      defaultValue: true,
      label: 'Estado Ativo',
    },
  ],
}
