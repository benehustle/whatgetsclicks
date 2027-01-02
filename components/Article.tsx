import PartnerHandoff from './PartnerHandoff'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowRight, ArrowUpRight, Calculator } from 'lucide-react'
import { articles, type Article as Entry } from '@/data/articles'
import { industries } from '@/data/industries'
import { tools } from '@/data/tools'
import { base, brand, meta, published } from '@/lib/seo'
import { Callout, Faq, Intro, Schema } from './Common'
import s from './Article.module.css'

const author = brand + ' editorial team'
const pathOf = (a: Entry) => '/' + a.category + '/' + a.slug
const anchor = (text: string) => text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/-$/, '')

export function getArticle(category: Entry['category'], slug: string) {
  const article = articles.find(a => a.category === category && a.slug === slug)
  if (!article) notFound()
  return article
}

const editorialPolicy = '/about#editorial-policy'
const displayDate = new Intl.DateTimeFormat('en-AU', { dateStyle: 'long', timeZone: 'UTC' })

function articleDates(item: Entry) {
  const datePublished = item.datePublished ?? published
  return { datePublished, dateModified: item.dateModified ?? datePublished }
}

export function articleMetadata(item: Entry) {
  const { datePublished, dateModified } = articleDates(item)
  const metadata = meta(item.seoTitle ?? item.title, item.description, pathOf(item))
  return { ...metadata, openGraph: { ...metadata.openGraph, type: 'article' as const, publishedTime: datePublished, modifiedTime: dateModified, authors: [author] } }
}

export default function Article({ item }: { item: Entry }) {
  const { datePublished, dateModified } = articleDates(item)
  const guide = item.category === 'guides'
  const category = guide ? 'Guides' : 'Comparisons'
  const path = pathOf(item)
  const tool = tools.find(t => t.slug === item.tool)!
  const sections = item.sections.map(section => ({ ...section, id: anchor(section.heading) }))
  const words = [item.intro, ...sections.flatMap(x => [x.heading, ...x.body, ...(x.steps || []), ...(x.table?.rows.flat() || [])]), ...item.faqs.flat()].join(' ').split(/\s+/).length
  const related = articles.filter(a => a.slug !== item.slug && a.channels.some(c => item.channels.includes(c)))
  const siblings = new Set(sections.flatMap(section => section.links?.map(([, href]) => href) ?? []))
  const readings = [
    ...articles.filter(a => siblings.has(pathOf(a))),
    ...related.filter(a => !siblings.has(pathOf(a))),
  ].slice(0, 3)
  const examples = item.industryExamples ?? (item.channels.includes('seo')
    ? ['ecommerce', 'shopify-stores', 'plumbers']
    : ['hvac', 'contractors', 'roofers'])
  const toolUrl = '/tools/' + item.tool

  return <>
    <article className={s.story}>
      <Schema data={{
        '@type': 'Article', headline: item.title, description: item.description,
        mainEntityOfPage: base + path, url: base + path, datePublished, dateModified,
        author: { '@type': 'Organization', name: author, url: base + editorialPolicy },
        publisher: { '@type': 'Organization', name: brand, url: base },
        image: base + '/brand/social.jpg', articleSection: category,
        citation: item.sources.map(([, href]) => href),
      }} />
      <Intro title={item.title} text={item.intro}
        items={[[category, '/' + item.category], [item.title, path]]}
        art={guide && item.channels[0] !== 'web' ? item.channels[0] : undefined}
        label={(guide ? 'Practical guide' : 'Comparison') + '  /  ' + Math.ceil(words / 210) + ' min read'} />

      <div className="wrap">
        <div className={s.byline}>
          <strong><Link href={editorialPolicy}>{author}</Link></strong>
          <time dateTime={datePublished}>{displayDate.format(new Date(datePublished))}</time>
          {item.sourcesAccessed && dateModified !== datePublished && <time dateTime={dateModified}>Updated {displayDate.format(new Date(dateModified))}</time>}
        </div>
        <div className={s.reader}>
          <aside className={s.aside}>
            <nav aria-label="In this article">
              <span className="eyebrow">In this article</span>
              <ol>{sections.map(({ id, heading }) => <li key={id}><a href={'#' + id}>{heading}</a></li>)}</ol>
              <div className={s.shortcuts}><a href="#questions">Common questions</a><a href="#sources">Sources</a></div>
            </nav>
            <Link href={toolUrl} className={s.tool}>
              <span className="eyebrow"><Calculator size={17} aria-hidden/> Free calculator</span>
              <strong>{tool.title}<ArrowUpRight size={23} aria-hidden/></strong>
            </Link>
          </aside>
          <div className={s.copy}>
            {sections.map(({ id, heading, body, inlineLink, steps, table, links }) => <section id={id} key={id}>
              <h2>{heading}</h2>
              {body.map(p => {
                if (!inlineLink || !p.includes(inlineLink[0])) return <p key={p}>{p}</p>
                const [label, href] = inlineLink
                const [before, after] = p.split(label)
                return <p key={p}>{before}<a href={href} style={{ textDecoration: 'underline' }}>{label}</a>{after}</p>
              })}
              {table && <div className={s.tableWrap} role="region" aria-label={table.caption} tabIndex={0}>
                <table>
                  <caption>{table.caption}</caption>
                  <thead><tr>{table.headers.map(header => <th scope="col" key={header}>{header}</th>)}</tr></thead>
                  <tbody>{table.rows.map(([label, ...cells]) => <tr key={label}>
                    <th scope="row">{label}</th>
                    {cells.map((cell, i) => <td key={table.headers[i + 1]}>{cell}</td>)}
                  </tr>)}</tbody>
                </table>
              </div>}
              {steps && <ol>{steps.map(step => <li key={step}>{step}</li>)}</ol>}
              {links && <div className={s.inlineLinks}>
                {links.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}
              </div>}
            </section>)}
            <div id="questions"><Faq faqs={item.faqs}/></div>
            <section id="sources" className={s.sources}>
              <h2>Sources</h2>
              <p>{item.slug.endsWith('-australia') ?'The examples use published partner fees and the assumptions shown above. Confirm your scope and payment dates with the provider.':item.sourcesAccessed?'The sources below explain the platform features and rules. Worked examples are illustrative. Confirm fees and scope with the provider.':'Platform guidance comes from the sources below. The calculations use illustrative figures.'}</p>
              {item.sources.map(([label, href]) => <a key={href} href={href}>{label}{item.sourcesAccessed && ' · accessed ' + item.sourcesAccessed}<ArrowUpRight size={18} aria-hidden/></a>)}
            </section>
            <Link className="btn" href="/plan">Get my free 30-day plan <ArrowRight aria-hidden/></Link>
          </div>
        </div>
      </div>
    </article>
    <section className={'wrap rule section ' + s.more}>
      <div>
        <h2>Keep reading</h2>
        {readings.map(a => <Link key={a.slug} href={pathOf(a)}>{a.title}<ArrowUpRight aria-hidden/></Link>)}
      </div>
      <div>
        <h2>Industry guides</h2>
        {industries.filter(i => examples.includes(i.slug)).map(i => <Link key={i.slug} href={'/industries/' + i.slug}>{i.name}<ArrowUpRight aria-hidden/></Link>)}
      </div>
    </section>
    {item.channels.length===1
      ? <div className="wrap"><PartnerHandoff brands={item.channels} placement={(guide?'guide-':'compare-')+item.slug} variant="compact"/></div>
       : <Callout title={item.slug==='in-house-marketing-vs-agency'?'Compare management options':undefined} />}
  </>
}
