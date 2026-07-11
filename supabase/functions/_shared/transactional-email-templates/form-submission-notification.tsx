import * as React from 'npm:react@18.3.1'
import {
  Body,
  Container,
  Head,
  Heading,
  Hr,
  Html,
  Preview,
  Section,
  Text,
} from 'npm:@react-email/components@0.0.22'
import type { TemplateEntry } from './registry.ts'

interface Field {
  label: string
  value: string
}

interface Props {
  source?: string
  submittedAt?: string
  fields?: Field[]
}

const Email = ({ source = 'Website form', submittedAt, fields = [] }: Props) => (
  <Html lang="en" dir="ltr">
    <Head />
    <Preview>New submission from {source}</Preview>
    <Body style={main}>
      <Container style={container}>
        <Heading style={h1}>New form submission</Heading>
        <Text style={meta}>
          <strong>Source:</strong> {source}
          {submittedAt ? ` · ${submittedAt}` : ''}
        </Text>
        <Hr style={hr} />
        <Section>
          {fields.length === 0 ? (
            <Text style={body}>No fields submitted.</Text>
          ) : (
            fields.map((f, i) => (
              <Section key={i} style={fieldRow}>
                <Text style={label}>{f.label}</Text>
                <Text style={value}>{f.value || '—'}</Text>
              </Section>
            ))
          )}
        </Section>
        <Hr style={hr} />
        <Text style={footer}>
          Sent automatically from countercode.io
        </Text>
      </Container>
    </Body>
  </Html>
)

export const template = {
  component: Email,
  subject: (data: Props) => `New submission: ${data?.source || 'Website form'}`,
  displayName: 'Form submission notification',
  to: 'will@countercode.io',
  previewData: {
    source: 'Contact form',
    submittedAt: new Date().toISOString(),
    fields: [
      { label: 'Name', value: 'Jane Doe' },
      { label: 'Email', value: 'jane@example.com' },
      { label: 'Message', value: 'Hello there!' },
    ],
  },
} satisfies TemplateEntry

const main = { backgroundColor: '#ffffff', fontFamily: 'Arial, sans-serif' }
const container = { padding: '32px 28px', maxWidth: '600px', margin: '0 auto' }
const h1 = { color: '#0f172a', fontSize: '22px', fontWeight: 700, margin: '0 0 8px' }
const meta = { color: '#475569', fontSize: '13px', margin: '0 0 8px' }
const hr = { borderColor: '#e2e8f0', margin: '20px 0' }
const fieldRow = { margin: '0 0 14px' }
const label = {
  color: '#0f766e',
  fontSize: '12px',
  textTransform: 'uppercase' as const,
  letterSpacing: '0.06em',
  margin: '0 0 4px',
  fontWeight: 600,
}
const value = { color: '#0f172a', fontSize: '15px', margin: 0, whiteSpace: 'pre-wrap' as const }
const body = { color: '#0f172a', fontSize: '15px' }
const footer = { color: '#94a3b8', fontSize: '12px', margin: '0' }