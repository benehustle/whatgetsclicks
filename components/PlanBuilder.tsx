'use client'

import { useEffect, useRef, useState, type FormEvent } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Pencil, Printer, RotateCcw, Save } from 'lucide-react'
import { audiences, buildPlan, calculators, channels, goals, starter, websiteHost, type Brief, type Industry } from './PlanLogic'
import s from '@/app/plan/plan.module.css'

const key = 'wgc.plan.v1'
const labels = ['Your business', 'Your goal', 'Your budget']
type Snapshot = { brief: Brief; done: number[] }

function readPlan(): Snapshot | null {
  const raw = localStorage.getItem(key)
  if (!raw) return null
  const { brief, done } = JSON.parse(raw)
  if (!brief || !Object.keys(starter).every(k => typeof brief[k] === 'string')
    || !Object.hasOwn(goals, brief.goal) || !Object.hasOwn(audiences, brief.audience)
    || !Number.isFinite(Number(brief.budget)) || Number(brief.budget) < 0
    || !Array.isArray(done) || !done.every(n => Number.isInteger(n) && n >= 0 && n < 12)) return null
  return { brief, done: Array.from(new Set<number>(done)) }
}

export default function PlanBuilder({ industries }: { industries: Industry[] }) {
  const [brief, setBrief] = useState<Brief>(starter)
  const [step, setStep] = useState(0)
  const [done, setDone] = useState<number[]>([])
  const [stored, setStored] = useState(false)
  const [notice, setNotice] = useState('')
  const [editing, setEditing] = useState<Brief | null>(null)
  const focus = useRef<HTMLHeadingElement>(null)
  const industry = industries.find(i => i.slug === brief.industry)
  const result = buildPlan(brief, industry)
  const channel = channels[result.channel]
  const calculator = calculators[result.channel]
  const total = result.weeks.flatMap(w => w.tasks).length

  useEffect(() => {
    const slug = new URLSearchParams(window.location.search).get('industry')
    try {
      const previous = readPlan()
      if (previous) {
        setBrief(previous.brief)
        setDone(previous.done)
        setStored(true)
        setStep(3)
        return
      }
    } catch {
      setNotice('Couldn’t open a saved plan. You can still build and print one here.')
    }
    if (slug && industries.some(i => i.slug === slug)) setBrief({ ...starter, industry: slug })
  }, [industries])

  function update(field: Partial<Brief>) {
    setBrief(old => ({ ...old, ...field }))
  }
  function go(next: number) {
    setStep(next)
    requestAnimationFrame(() => {
      focus.current?.focus({ preventScroll: true })
      focus.current?.scrollIntoView({ block: 'start' })
    })
  }
  function save(input: Brief, ids: number[]) {
    try {
      localStorage.setItem(key, JSON.stringify({ brief: input, done: ids }))
      setStored(true)
      setNotice('')
    } catch {
      setStored(false)
      setNotice('Saving failed. Your browser may block storage. Print a copy before you leave.')
    }
  }
  function mark(id: number) {
    const next = done.includes(id) ? done.filter(n => n !== id) : [...done, id]
    setDone(next)
    if (stored) save(brief, next)
  }
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    for (const el of Array.from(form.querySelectorAll<HTMLInputElement>('input[type=text]'))) {
      if (el.required && !el.value.trim()) {
        el.setCustomValidity('Please enter a value.')
        el.reportValidity()
        return
      }
    }
    if (step < 2) { go(step + 1); return }
    const site = form.elements.namedItem('website') as HTMLInputElement
    const host = websiteHost(brief.website)
    if (brief.website.trim() && !host) {
      site.setCustomValidity('Enter a website like example.com or leave this blank.')
      site.reportValidity()
      return
    }
    const clean = { ...brief, website: host, name: brief.name.trim(), offer: brief.offer.trim(), market: brief.market.trim() }
    const changed = editing && JSON.stringify(clean) !== JSON.stringify(editing)
    if (changed && (done.length || stored) && !window.confirm('Replace the current plan and clear the old checklist progress?')) return
    if (changed) {
      setDone([])
      if (stored) save(clean, [])
    }
    setBrief(clean)
    setEditing(null)
    go(3)
  }
  function clear() {
    if (!window.confirm('Delete this plan and its progress from this browser and start again?')) return
    try { localStorage.removeItem(key) }
    catch {
      if (stored) { setNotice('The browser blocked deletion. Clear site data in browser settings to remove the saved plan.'); return }
    }
    setStored(false)
    setNotice('')
    setDone([])
    setBrief(starter)
    go(0)
  }

  if (step < 3) return (
    <div className={s.page}>
      <div className={'wrap ' + s.builder}>
        <div className={s.lead}>
          <div className="eyebrow">Free marketing plan</div>
          <h1>Plan your next <span>30 days.</span></h1>
          <p>Find your first channel and get a weekly checklist built around your business. No email required.</p>
          <Image src="/brand/runner.webp" width={265} height={265} alt="" unoptimized />
        </div>
        <form className={s.sheet} onSubmit={submit} onInput={e => {
          if (e.target instanceof HTMLInputElement) e.target.setCustomValidity('')
        }}>
          <div className={s.stepHead}>
            <span>Step {step + 1} of 3</span>
            <span className={s.dashes} aria-hidden="true">{labels.map((label, i) => <i key={label} data-active={i <= step} />)}</span>
          </div>
          <h2 tabIndex={-1} ref={focus}>{labels[step]}</h2>
          {step === 0 && <>
            <label className={s.field}>Business name
              <input type="text" value={brief.name} required maxLength={70} autoComplete="organization" placeholder="e.g. Riverside Electrical" onChange={e => update({ name: e.target.value })} />
            </label>
            <label className={s.field}>Industry
              <select required value={brief.industry} onChange={e => update({ industry: e.target.value })}>
                <option value="" disabled>Choose an industry</option>
                {industries.map(i => <option key={i.slug} value={i.slug}>{i.name}</option>)}
                <option value="other">Other industry</option>
              </select>
            </label>
            <label className={s.field}>Where are your customers?
              <input type="text" value={brief.market} required maxLength={90} placeholder="City, region or country" onChange={e => update({ market: e.target.value })} />
            </label>
          </>}
          {step === 1 && <>
            <label className={s.field}>Which product or service comes first?
              <input type="text" required value={brief.offer} maxLength={100} placeholder="e.g. Home EV charger installation" onChange={e => update({ offer: e.target.value })} />
            </label>
            <fieldset className={s.options}>
              <legend>What matters most this month?</legend>
              {(Object.keys(goals) as Brief['goal'][]).map(goal => (
                <label key={goal} data-selected={goal === brief.goal}>
                  <input type="radio" name="goal" checked={goal === brief.goal} onChange={() => update({ goal })} value={goal} />
                  {goals[goal]}
                </label>
              ))}
            </fieldset>
          </>}
          {step === 2 && <>
            <label className={s.field}>Monthly ad spend in US dollars
              <input type="number" min="0" max="999999999" step="0.01" inputMode="decimal" required value={brief.budget} placeholder="e.g. 1500" onChange={e => update({ budget: e.target.value })} />
              <small>Exclude management fees. Enter 0 for an unpaid plan.</small>
            </label>
            <label className={s.field}>How do customers find the offer?
              <select value={brief.audience} onChange={e => update({ audience: e.target.value as Brief['audience'] })}>
                {Object.entries(audiences).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
              </select>
            </label>
            <label className={s.field}>Website (optional)
              <input type="text" name="website" inputMode="url" autoCapitalize="none" maxLength={250} value={brief.website} placeholder="example.com" onChange={e => update({ website: e.target.value })} />
              <small>We use the domain in your checklist. We don’t scan the site.</small>
            </label>
          </>}
          <div className={s.controls}>
            {step > 0 && <button className={s.minor} type="button" onClick={() => go(step - 1)}><ArrowLeft size={17} /> Back</button>}
            <button className="btn dark" type="submit">{step < 2 ? 'Continue' : editing ? 'Update my plan' : 'Build my plan'} <ArrowRight size={20}/></button>
          </div>
          {editing && <button className={s.minor} type="button" onClick={() => { setBrief(editing); setEditing(null); go(3) }}>Cancel changes</button>}
          <p className={s.help}>Your answers stay in this browser. You choose whether to save them.</p>
          {notice && <p role="status" className={s.help}>{notice}</p>}
        </form>
      </div>
    </div>
  )

  return (
    <article className={'wrap ' + s.plan}>
      <div className="eyebrow">What Gets Clicks · 30-day plan</div>
      <h1 tabIndex={-1} ref={focus}>{brief.name}<span>.</span></h1>
      <p className={s.bio}>{[industry?.name, brief.market, brief.website].filter(Boolean).join('  /  ')}</p>
      <div className={s.resultGrid}>
        <div className={s.focus}>
          <div className="eyebrow">Your starting channel</div>
          <h2>{channel}</h2>
          <p>{result.reason}</p>
          <p>{result.budgetNote}</p>
        </div>
        <div className={s.progress}>
          <p className="eyebrow">Track this month</p>
          <h2>{result.metric}</h2>
          <p>Count each {result.outcome} once. Keep a record of where it came from.</p>
          <div className={s.count} aria-live="polite">{done.length} of {total} tasks complete {done.length === total && <Check size={18}/>}</div>
          <progress value={done.length} max={total} aria-label="Checklist progress" />
        </div>
      </div>

      <div className={s.actions}>
        <div className={s.controls}>
          {!stored && <button className="btn dark" onClick={() => save(brief, done)}><Save size={18} /> Save on this device</button>}
          {stored && <span className={s.saved}><Check size={19} /> Saved on this device</span>}
          <button className="btn outline" onClick={() => window.print()}><Printer size={18} /> Print / save PDF</button>
          <button className={s.minor} onClick={() => { setEditing(brief); go(0) }}><Pencil size={16} /> Edit answers</button>
          <button className={s.minor} onClick={clear}><RotateCcw size={16} /> Start over</button>
        </div>
        <p className={s.help} role="status">{notice || (stored ? 'Progress saves as you go. Reopen this page in the same browser to continue. Start over deletes this copy.' : 'Save to keep your answers and progress in this browser. Otherwise they disappear when you leave.')}</p>
      </div>

      <div className={s.list}>
        {result.weeks.map((w, i) => (
          <section className={s.week} key={w.days}>
            <div>
              <div className="eyebrow">{w.days}</div>
              <h2>{w.title}</h2>
            </div>
            <div>
              {w.tasks.map((task, j) => {
                const id = i * 3 + j
                return <label className={s.task} key={id}>
                  <input type="checkbox" checked={done.includes(id)} onChange={() => mark(id)} />
                  <span>{task}</span>
                </label>
              })}
            </div>
          </section>
        ))}
      </div>
      <p className={s.method}>This plan uses your answers to choose one starting channel. A zero ad budget or an organic search goal prioritises SEO. Otherwise we use buying behaviour, then your goal. No account or website data was checked. Results depend on your market, offer and follow-up.</p>
      <div className={s.links}>
        {industry && <Link href={'/industries/' + industry.slug}>{industry.name} marketing guide <ArrowUpRight size={18}/></Link>}
        <Link href={'/tools/' + calculator.slug}>{calculator.name} <ArrowUpRight size={18}/></Link>
      </div>
      <aside className={s.hire}>
        <div>
          <div className="eyebrow">Optional management</div>
          <h2>Want help with {channel}?</h2>
          <p>One channel US$299/month, any two US$499/month or all three US$699/month. Ad spend is separate.</p>
        </div>
        <Link href={'/get-started?channels=' + result.channel} className="btn dark">Get expert help <ArrowRight size={19}/></Link>
      </aside>
    </article>
  )
}
