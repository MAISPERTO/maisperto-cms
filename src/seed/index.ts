import type { Payload } from 'payload'

const BRAZIL_STATES = [
  { uf: 'ac', name: 'Acre' },
  { uf: 'al', name: 'Alagoas' },
  { uf: 'ap', name: 'Amapá' },
  { uf: 'am', name: 'Amazonas' },
  { uf: 'ba', name: 'Bahia' },
  { uf: 'ce', name: 'Ceará' },
  { uf: 'df', name: 'Distrito Federal' },
  { uf: 'es', name: 'Espírito Santo' },
  { uf: 'go', name: 'Goiás' },
  { uf: 'ma', name: 'Maranhão' },
  { uf: 'mt', name: 'Mato Grosso' },
  { uf: 'ms', name: 'Mato Grosso do Sul' },
  { uf: 'mg', name: 'Minas Gerais' },
  { uf: 'pa', name: 'Pará' },
  { uf: 'pb', name: 'Paraíba' },
  { uf: 'pr', name: 'Paraná' },
  { uf: 'pe', name: 'Pernambuco' },
  { uf: 'pi', name: 'Piauí' },
  { uf: 'rj', name: 'Rio de Janeiro' },
  { uf: 'rn', name: 'Rio Grande do Norte' },
  { uf: 'rs', name: 'Rio Grande do Sul' },
  { uf: 'ro', name: 'Rondônia' },
  { uf: 'rr', name: 'Roraima' },
  { uf: 'sc', name: 'Santa Catarina' },
  { uf: 'sp', name: 'São Paulo' },
  { uf: 'se', name: 'Sergipe' },
  { uf: 'to', name: 'Tocantins' },
]

const SERVICE_NICHES = [
  { name: 'Governamentais e Cidadania', slug: 'governamentais-e-cidadania' },
  { name: 'Serviços Profissionais', slug: 'servicos-profissionais' },
  { name: 'Serviços Técnicos', slug: 'servicos-tecnicos' },
  { name: 'Saúde e Bem-Estar', slug: 'saude-e-bem-estar' },
  { name: 'Educação e Cursos', slug: 'educacao-e-cursos' },
  { name: 'Construção e Reformas', slug: 'construcao-e-reformas' },
  { name: 'Automotivo e Transporte', slug: 'automotivo-e-transporte' },
  { name: 'Alimentação e Eventos', slug: 'alimentacao-e-eventos' },
  { name: 'Comércio e Varejo', slug: 'comercio-e-varejo' },
  { name: 'Jurídico e Contábil', slug: 'juridico-e-contabil' },
  { name: 'Finanças e Seguros', slug: 'financas-e-seguros' },
  { name: 'Imobiliário e Condomínios', slug: 'imobiliario-e-condominios' },
  { name: 'Tecnologia e Comunicação', slug: 'tecnologia-e-comunicacao' },
]

export async function runSeed(payload: Payload) {
  for (const st of BRAZIL_STATES) {
    const existing = await payload.find({
      collection: 'states',
      where: { uf: { equals: st.uf } },
      limit: 1,
    })
    if (existing.docs.length === 0) {
      await payload.create({
        collection: 'states',
        data: {
          uf: st.uf,
          name: st.name,
          guidesTitle: `Guias de ${st.uf.toUpperCase()}`,
          primaryColor: '#7A4A1D',
          active: true,
        },
      })
    }
  }

  for (const niche of SERVICE_NICHES) {
    const existing = await payload.find({
      collection: 'categories',
      where: { slug: { equals: niche.slug } },
      limit: 1,
    })
    if (existing.docs.length === 0) {
      await payload.create({
        collection: 'categories',
        data: {
          name: niche.name,
          slug: niche.slug,
          scope: 'both',
        },
      })
    }
  }
}
