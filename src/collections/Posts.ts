import type { CollectionConfig } from 'payload'

export const Posts: CollectionConfig = {
  slug: 'posts',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'authorName', 'level', 'state', 'location', 'category', '_status'],
  },
  versions: {
    drafts: true,
  },
  access: { read: () => true },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
      label: 'Título do Post / Guia',
    },
    {
      name: 'slug',
      type: 'text',
      required: true,
      label: 'Slug da URL',
    },
    {
      type: 'row',
      fields: [
        {
          name: 'authorName',
          type: 'text',
          required: true,
          label: 'Assinatura / Autor (ex: Canal Floripa, Guia SC, Guia SP)',
        },
        {
          name: 'authorProfileUrl',
          type: 'text',
          label: 'Link do Perfil no BuddyBoss (opcional por enquanto)',
          admin: {
            description: 'Se ainda não criou o usuário/perfil estadual no BuddyBoss, pode deixar em branco e preencher depois.',
          },
        },
      ],
    },
    {
      name: 'level',
      type: 'select',
      required: true,
      defaultValue: 'local',
      label: 'Nível de Publicação',
      options: [
        { label: 'Nível Estado -> Pasta /guias/[slug]', value: 'state_guide' },
        { label: 'Nível Cidade/Bairro -> /[cidade]/[hub-ou-bairro]/[slug]', value: 'local' },
      ],
    },
    {
      name: 'state',
      type: 'relationship',
      relationTo: 'states',
      required: true,
      label: 'Estado (Subdomínio)',
    },
    {
      name: 'location',
      type: 'relationship',
      relationTo: 'locations',
      label: 'Cidade, Hub (/guia-floripa) ou Bairro',
      admin: {
        condition: (data) => data?.level === 'local',
      },
    },
    {
      name: 'category',
      type: 'relationship',
      relationTo: 'categories',
      required: true,
      label: 'Categoria / Nicho (ex: Governamentais, Serviços Técnicos...)',
    },
    {
      name: 'featuredImage',
      type: 'upload',
      relationTo: 'media',
      label: 'Imagem de Capa',
    },
    {
      name: 'excerpt',
      type: 'textarea',
      label: 'Resumo / Meta Description SEO',
    },
    {
      name: 'content',
      type: 'richText',
      required: true,
      label: 'Conteúdo Completo',
    },
  ],
}
