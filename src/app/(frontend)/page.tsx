import { headers as getHeaders } from 'next/headers.js'
import { notFound } from 'next/navigation'
import { getPayload } from 'payload'
import React from 'react'

import config from '@/payload.config'
import './styles.css'

export const dynamic = 'force-dynamic'

function extractStateUf(hostHeader: string | null): string | null {
  if (!hostHeader) return null
  const hostname = hostHeader.split(',')[0].trim().split(':')[0].toLowerCase()
  const parts = hostname.split('.')

  // Ex: rs.maisperto.com.br -> parts[0] = 'rs'
  if (parts.length >= 4 && parts[0] !== 'www' && parts[0] !== 'cms') {
    return parts[0]
  }
  return null
}

export default async function HomePage() {
  const headers = await getHeaders()
  const payloadConfig = await config
  const payload = await getPayload({ config: payloadConfig })

  const rawHost = headers.get('x-forwarded-host') || headers.get('host')
  const uf = extractStateUf(rawHost)

  if (uf) {
    const result = await payload.find({
      collection: 'states',
      where: {
        and: [
          {
            or: [
              { uf: { equals: uf } },
              { uf: { equals: uf.toUpperCase() } },
            ],
          },
          { active: { equals: true } },
        ],
      },
      limit: 1,
    })

    const stateDoc = result.docs[0]
    if (!stateDoc) {
      notFound()
    }

    const postsResult = await payload.find({
      collection: 'posts',
      where: {
        state: { equals: stateDoc.id },
      },
      limit: 20,
      sort: '-createdAt',
    })

    return (
      <div
        className="state-portal"
        style={{
          borderTop: `6px solid ${stateDoc.primaryColor || '#7A4A1D'}`,
          padding: '2rem',
          maxWidth: '1024px',
          margin: '0 auto',
        }}
      >
        <header>
          <h1>{stateDoc.name} ({stateDoc.uf.toUpperCase()})</h1>
          {stateDoc.guidesTitle && <p>{stateDoc.guidesTitle}</p>}
        </header>

        <section>
          <h2>Publicações recentes</h2>
          {postsResult.docs.length === 0 ? (
            <p>Ainda não existem publicações cadastradas para este estado.</p>
          ) : (
            <ul>
              {postsResult.docs.map((post) => (
                <li key={post.id}>
                  <strong>{post.title}</strong>
                  {post.authorName && <span> — {post.authorName}</span>}
                  {post.excerpt && <p>{post.excerpt}</p>}
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    )
  }

  return (
    <div className="home">
      <div className="content">
        <h1>MAISPERTO CMS</h1>
        <p>
          <a href={payloadConfig.routes.admin}>Acessar Painel Admin</a>
        </p>
      </div>
    </div>
  )
}