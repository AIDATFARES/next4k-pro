'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import Icon from './Icon';
import { pricingConfig } from '@/config/pricing';
import { facts, whatsappMessages } from '@/config/site';
import { activeDurations, formatMoney, getDiscount, getPrice, planFeatures, savingsVsShortest } from '@/lib/pricing';
import { whatsappUrl } from '@/lib/whatsapp';

const screensLabel = (n) => `${n} screen${n > 1 ? 's' : ''}`;
const audience = { 1: 'Solo viewer', 2: 'Two rooms', 3: 'Full home' };

/**
 * Accessible segmented control (radiogroup, arrow keys move the choice).
 * @param {{ label: string, options: {value: any, label: string, sub?: string}[], value: any, onChange: Function, name: string }} props
 */
export function Segmented({ label, options, value, onChange, name }) {
  const idx = options.findIndex((o) => o.value === value);
  const refs = useRef([]);
  const onKey = (e) => {
    if (!['ArrowRight', 'ArrowLeft', 'ArrowUp', 'ArrowDown'].includes(e.key)) return;
    e.preventDefault();
    const dir = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : -1;
    const next = (idx + dir + options.length) % options.length;
    onChange(options[next].value);
    refs.current[next]?.focus();
  };
  return (
    <div className="seg" role="radiogroup" aria-label={label} onKeyDown={onKey} style={{ '--index': idx, '--count': options.length }} data-name={name}>
      <span className="seg__thumb" aria-hidden="true" />
      {options.map((o, i) => (
        <button
          key={String(o.value)}
          ref={(el) => (refs.current[i] = el)}
          type="button"
          role="radio"
          aria-checked={value === o.value}
          tabIndex={value === o.value ? 0 : -1}
          onClick={() => onChange(o.value)}
        >
          <span className="seg__label">{o.label}</span>
          {o.sub && <span className="seg__sub">{o.sub}</span>}
        </button>
      ))}
    </div>
  );
}

function useUrlSync(enabled, devices, setDevices, duration, setDuration) {
  useEffect(() => {
    if (!enabled) return;
    const p = new URLSearchParams(window.location.search);
    const d = Number(p.get('devices'));
    const plan = p.get('plan');
    if (pricingConfig.deviceOptions.includes(d)) setDevices(d);
    if (plan && activeDurations().some((x) => x.id === plan)) setDuration?.(plan);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [enabled]);
  useEffect(() => {
    if (!enabled) return;
    const url = new URL(window.location.href);
    url.searchParams.set('devices', String(devices));
    if (duration) url.searchParams.set('plan', duration);
    window.history.replaceState(null, '', url);
  }, [enabled, devices, duration]);
}

/**
 * Plan builder: choose screens and length, get one live summary card with the
 * total, the monthly equivalent and a WhatsApp button that carries the
 * exact selection and price.
 */
export function PlanFinder({ syncUrl = false, headingLevel: H = 'h3' }) {
  const durations = activeDurations();
  const highlighted = pricingConfig.highlightedDuration;
  const [devices, setDevices] = useState(pricingConfig.defaultDevices);
  const [durationId, setDurationId] = useState(durations.some((d) => d.id === highlighted) ? highlighted : durations[0]?.id);
  const [pulse, setPulse] = useState(0);
  useUrlSync(syncUrl, devices, setDevices, durationId, setDurationId);

  const duration = durations.find((d) => d.id === durationId);
  const { price } = getPrice(devices, durationId);
  const formatted = formatMoney(price);
  const discount = getDiscount(devices, durationId);
  const saving = savingsVsShortest(devices, durationId);
  const perMonth = price != null ? formatMoney(price / duration.months) : null;
  const wa = formatted ? whatsappMessages.planPrice(duration.label, devices, formatted) : whatsappMessages.plan(duration.label, devices);

  const set = (fn) => (v) => { fn(v); setPulse((n) => n + 1); };

  return (
    <div className="builder">
      <div className="builder__controls">
        <div className="builder__group">
          <p className="builder__label"><span aria-hidden="true">1</span> Screens playing at once</p>
          <Segmented
            name="screens"
            label="Number of screens that play at once"
            value={devices}
            onChange={set(setDevices)}
            options={pricingConfig.deviceOptions.map((n) => ({ value: n, label: screensLabel(n), sub: audience[n] }))}
          />
        </div>
        <div className="builder__group">
          <p className="builder__label"><span aria-hidden="true">2</span> Plan length</p>
          <Segmented
            name="duration"
            label="Plan length"
            value={durationId}
            onChange={set(setDurationId)}
            options={durations.map((d) => ({ value: d.id, label: d.label, sub: pricingConfig.badges[d.id] || (d.months === 3 ? 'Shortest term' : 'Mid-length') }))}
          />
        </div>
        <ul className="builder__includes">
          {planFeatures().slice(0, 4).map((f) => (
            <li key={f.text}><Icon name="check" /> {f.text}</li>
          ))}
        </ul>
      </div>

      <div className="builder__ticket" aria-live="polite">
        <div key={pulse} className="builder__ticket-inner">
          <span className="builder__kicker">Your Next4K selection</span>
          <H className="builder__title">{duration.label} · {screensLabel(devices)}</H>
          <div className="builder__price">
            {discount && <s className="builder__was">{formatMoney(discount.compareAt)}</s>}
            <span className="builder__amount">{formatted ?? 'On request'}</span>
            <span className="builder__once">single payment</span>
          </div>
          {perMonth && <p className="builder__permonth">Works out at <strong>{perMonth}</strong> a month for {screensLabel(devices)}.</p>}
          <div className="builder__tags">
            {discount && <span className="tag tag--warm">10% off — save {formatMoney(discount.saved)}</span>}
            {saving && <span className="tag">Save {saving.pct}% vs {saving.baseMonths}-month plan</span>}
            {pricingConfig.badges[durationId] && <span className="tag tag--warm">{pricingConfig.badges[durationId]}</span>}
          </div>
          <div className="builder__perf" aria-hidden="true" />
          <a className="btn btn--wa btn--lg btn--block" href={whatsappUrl(wa)} target="_blank" rel="noopener noreferrer">
            <Icon name="whatsapp" /> Send this plan on WhatsApp<span className="sr-only"> (opens in a new tab)</span>
          </a>
          <Link href={`/order/?plan=${durationId}&devices=${devices}`} className="btn btn--ghost btn--block">
            Rather use a form? Order here <Icon name="arrow" />
          </Link>
          <p className="builder__note">No payment is taken on this website. Payment and activation are arranged with you in the WhatsApp chat.</p>
        </div>
      </div>
    </div>
  );
}

const lengthName = { 3: 'Short plan', 6: 'Mid-term plan', 12: 'Best monthly value' };

function PlanRow({ duration, devices, highlighted, badge, heading: H = 'h3' }) {
  const { price } = getPrice(devices, duration.id);
  const discount = getDiscount(devices, duration.id);
  const formatted = formatMoney(price);
  const perMonth = price != null && duration.months > 1 ? formatMoney(price / duration.months) : null;
  const saving = savingsVsShortest(devices, duration.id);
  const wa = formatted ? whatsappMessages.planPrice(duration.label, devices, formatted) : whatsappMessages.plan(duration.label, devices);

  return (
    <article className={`plan-row${highlighted ? ' plan-row--star' : ''}`} aria-label={`${duration.label} plan, ${screensLabel(devices)}`}>
      {badge && <span className="plan-row__badge"><Icon name="crown" /> {badge}</span>}
      <div className="plan-row__head">
        <H className="plan-row__name">{duration.label}</H>
        <span className="plan-row__screens"><Icon name={devices > 1 ? 'screens' : 'tv'} /> {lengthName[duration.months] || 'Plan'} · {screensLabel(devices)}</span>
      </div>
      <div className="plan-row__money">
        <div className="plan-row__price">
          <span className="plan-row__amount">{formatted ?? 'On request'}</span>
          {discount && <s className="plan-row__was">{formatMoney(discount.compareAt)}</s>}
        </div>
        {perMonth && <p className="plan-row__pm"><strong>{perMonth}</strong> per month</p>}
        <div className="plan-row__tags">
          {discount && <span className="tag tag--warm">10% off — save {formatMoney(discount.saved)}</span>}
          {!discount && saving && <span className="tag">Save {saving.pct}% vs {saving.baseMonths}-month plan</span>}
          {!discount && !saving && <span className="tag">Smallest upfront payment</span>}
        </div>
      </div>
      <ul className="plan-row__perks">
        <li><Icon name="check" /> <span><strong>{duration.months} months</strong> on {screensLabel(devices)}</span></li>
        <li><Icon name="check" /> <span>{facts.channelCount.toLocaleString('en-US')}+ live channels</span></li>
        <li><Icon name="check" /> <span>{facts.vodCount.toLocaleString('en-US')}+ VOD movies and series</span></li>
        <li><Icon name="check" /> <span>4K and Full HD streams</span></li>
        <li><Icon name="check" /> <span>EPG programme guide</span></li>
        <li><Icon name="check" /> <span>Smart TV, Fire TV, MAG, phone and PC</span></li>
        {facts.freeTrial && <li><Icon name="check" /> <span>Free trial before you pay</span></li>}
        {facts.refundWindowDays && <li><Icon name="check" /> <span>{facts.refundWindowDays}-day refund window</span></li>}
        <li><Icon name="check" /> <span>24/7 WhatsApp support</span></li>
      </ul>
      <div className="plan-row__actions">
        <a className={`btn ${highlighted ? 'btn--primary' : 'btn--secondary'} btn--block`} href={whatsappUrl(wa)} target="_blank" rel="noopener noreferrer">
          <Icon name="whatsapp" /> Get {duration.label}<span className="sr-only"> for {screensLabel(devices)} on WhatsApp (opens in a new tab)</span>
        </a>
        <Link href={`/order/?plan=${duration.id}&devices=${devices}`} className="plan-row__order">
          Order with the form<span className="sr-only"> for {duration.label}, {screensLabel(devices)}</span>
        </Link>
      </div>
    </article>
  );
}

/** Three plan cards side by side (3, 6, 12 months), a screens switch above, and the list of what every plan includes. */
export default function Pricing({ syncUrl = false, planHeading = 'h3' }) {
  const [devices, setDevices] = useState(pricingConfig.defaultDevices);
  const [switching, setSwitching] = useState(false);
  const durations = activeDurations();
  const features = planFeatures();
  useUrlSync(syncUrl, devices, setDevices);

  const change = (n) => {
    if (n === devices) return;
    setSwitching(true);
    setTimeout(() => {
      setDevices(n);
      setSwitching(false);
    }, 140);
  };

  return (
    <div className="rows-wrap">
      <div className="rows-switch">
        <span className="rows-switch__label"><Icon name="screens" /> Show prices for</span>
        <Segmented
          name="plan-screens"
          label="Show prices for"
          value={devices}
          onChange={change}
          options={pricingConfig.deviceOptions.map((n) => ({ value: n, label: screensLabel(n) }))}
        />
      </div>
      <p className="sr-only" aria-live="polite">Prices shown for {screensLabel(devices)}.</p>
      <div className={`plan-rows${switching ? ' is-switching' : ''}`}>
        {durations.map((d) => (
          <PlanRow
            key={d.id}
            duration={d}
            devices={devices}
            highlighted={pricingConfig.highlightedDuration === d.id}
            badge={pricingConfig.badges[d.id]}
            heading={planHeading}
          />
        ))}
      </div>
      <div className="rows__included">
        <p className="rows__included-title">Every Next4K plan includes</p>
        <ul>
          {features.map((f) => (
            <li key={f.text}><Icon name="check" /> {f.text}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
