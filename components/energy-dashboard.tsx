'use client'

import { useMemo, useState } from 'react'
import {
  Activity,
  ArrowDownRight,
  ArrowUpRight,
  Bell,
  Bolt,
  ChevronDown,
  CircleHelp,
  Clock3,
  Coffee,
  Cpu,
  Home,
  Leaf,
  Lightbulb,
  MoreHorizontal,
  Plug,
  Refrigerator,
  Settings2,
  ShieldCheck,
  Sun,
  Waves,
  Zap,
} from 'lucide-react'

type Range = 'Today' | 'Week' | 'Month'

const rangeData: Record<Range, { labels: string[]; values: number[]; total: string; change: string }> = {
  Today: {
    labels: ['00:00', '03:00', '06:00', '09:00', '12:00', '15:00', '18:00', '21:00', 'Now'],
    values: [18, 15, 17, 34, 28, 47, 40, 67, 54, 61, 48, 72, 63, 84, 70, 93, 80, 76, 88, 66, 72, 55, 67, 50, 59, 44, 63, 49, 72, 58, 68, 53, 60, 44, 58, 42, 52, 38, 48, 33, 42, 30, 38, 24, 31, 20, 26, 18],
    total: '12.8',
    change: '8.4%',
  },
  Week: {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    values: [38, 58, 43, 75, 49, 82, 62, 51, 71, 47, 64, 88, 60, 45, 72, 55, 81, 63, 50, 69, 42, 60, 77, 52, 68, 39, 55, 73, 48, 62, 84, 57, 44, 70, 52, 66, 39, 59, 78, 49, 63, 40, 57, 74, 46, 61, 80, 55],
    total: '86.4',
    change: '5.2%',
  },
  Month: {
    labels: ['1', '5', '10', '15', '20', '25', '30'],
    values: [46, 68, 51, 77, 44, 61, 83, 57, 72, 49, 66, 88, 59, 43, 71, 54, 80, 62, 48, 67, 41, 59, 76, 50, 66, 38, 54, 72, 47, 61, 82, 55, 42, 68, 50, 64, 37, 57, 76, 47, 61, 38, 55, 72, 45, 60, 78, 53],
    total: '348.2',
    change: '3.1%',
  },
}

const circuits = [
  { name: 'Kitchen', detail: 'Refrigerator · Oven · Kettle', power: '842', share: 34, icon: Refrigerator },
  { name: 'Living room', detail: 'TV · Entertainment · Lighting', power: '516', share: 21, icon: Home },
  { name: 'Climate control', detail: 'Heat pump · Air circulation', power: '438', share: 18, icon: Waves },
  { name: 'Laundry', detail: 'Washer · Dryer', power: '276', share: 11, icon: Sun },
]

function UsageChart({ range }: { range: Range }) {
  const data = rangeData[range]
  const points = useMemo(() => data.values.map((value, index) => `${(index / (data.values.length - 1)) * 760},${180 - value * 1.52}`).join(' '), [data.values])
  const area = `0,180 ${points} 760,180`

  return (
    <div className="chart-wrap" aria-label={`${range} energy usage chart`} role="img">
      <div className="chart-tooltip"><span className="tooltip-dot" /> 2:40 PM <strong>1.84 kW</strong></div>
      <svg className="usage-chart" viewBox="0 0 760 190" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id="chartFill" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="var(--accent)" stopOpacity=".22" />
            <stop offset="100%" stopColor="var(--accent)" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[30, 80, 130, 180].map((y) => <line key={y} x1="0" y1={y} x2="760" y2={y} className="chart-grid" />)}
        <polygon points={area} fill="url(#chartFill)" />
        <polyline points={points} fill="none" className="chart-line" />
        <line x1="525" y1="18" x2="525" y2="180" className="chart-cursor" />
        <circle cx="525" cy="39" r="5" className="chart-point" />
      </svg>
      <div className="chart-labels">{data.labels.map((label) => <span key={label}>{label}</span>)}</div>
    </div>
  )
}

function Sidebar() {
  const [active, setActive] = useState('Overview')
  const nav = [
    { label: 'Overview', icon: Activity },
    { label: 'Circuits', icon: Plug },
    { label: 'Insights', icon: Leaf },
  ]

  return (
    <aside className="sidebar">
      <a className="brand" href="#overview" aria-label="Wattwise home">
        <span className="brand-mark"><Zap size={17} fill="currentColor" /></span>
        <span>wattwise<span className="brand-period">.</span></span>
      </a>
      <div className="home-switcher"><span className="home-avatar"><Home size={16} /></span><span className="home-name">Maple residence<small>Home · Portland, OR</small></span><ChevronDown size={14} /></div>
      <span className="nav-caption">WORKSPACE</span>
      <nav className="main-nav" aria-label="Main navigation">
        {nav.map(({ label, icon: Icon }) => <button key={label} className={`nav-item ${active === label ? 'active' : ''}`} onClick={() => setActive(label)}><Icon size={17} strokeWidth={1.8} />{label}{label === 'Insights' && <span className="nav-badge">2</span>}</button>)}
      </nav>
      <span className="nav-caption devices-caption">YOUR HOME</span>
      <div className="device-nav">
        <button className="device-item"><span className="device-icon"><Lightbulb size={16} /></span><span>Lighting</span><span className="device-state">4</span></button>
        <button className="device-item"><span className="device-icon"><Coffee size={16} /></span><span>Appliances</span><span className="device-state">8</span></button>
        <button className="device-item"><span className="device-icon"><Cpu size={16} /></span><span>Climate</span><span className="device-state">2</span></button>
      </div>
      <div className="sidebar-bottom">
        <div className="plan-card"><div className="plan-top"><span className="plan-icon"><ShieldCheck size={15} /></span><span>On track this month</span></div><div className="plan-meter"><span /></div><div className="plan-foot"><span>$84.20 of $120</span><span>70%</span></div></div>
        <button className="nav-item settings-link"><Settings2 size={17} />Settings</button>
        <div className="profile-row"><div className="profile-avatar">JD</div><div className="profile-name">Jordan Davis<small>Home owner</small></div><MoreHorizontal size={18} /></div>
      </div>
    </aside>
  )
}

export function EnergyDashboard() {
  const [range, setRange] = useState<Range>('Today')
  const [notificationsOpen, setNotificationsOpen] = useState(false)

  return (
    <main className="dashboard-shell" id="overview">
      <Sidebar />
      <section className="dashboard-main">
        <header className="topbar">
          <div className="breadcrumb">Workspace <span>/</span> <strong>Overview</strong></div>
          <div className="top-actions"><div className="live-indicator"><span /> Live data</div><button className={`icon-button ${notificationsOpen ? 'pressed' : ''}`} aria-label="Notifications" onClick={() => setNotificationsOpen((open) => !open)}><Bell size={18} /><i /></button><button className="help-button" aria-label="Help"><CircleHelp size={18} /></button></div>
        </header>
        {notificationsOpen && <div className="notification-popover"><strong>You&apos;re all caught up</strong><span>No new energy alerts right now.</span></div>}
        <div className="content-wrap">
          <section className="page-heading">
            <div><div className="eyebrow"><span className="eyebrow-line" /> ENERGY SNAPSHOT</div><h1>Energy overview</h1><p>Here&apos;s what&apos;s happening at home today.</p></div>
            <button className="date-button"><Clock3 size={15} /> Today <ChevronDown size={14} /></button>
          </section>

          <section className="stat-grid" aria-label="Energy summary">
            <article className="stat-card primary-stat"><div className="stat-heading"><span>LIVE POWER</span><span className="live-tag"><span /> LIVE</span></div><div className="stat-value">2.47<span>kW</span></div><div className="stat-foot"><span className="stat-compare"><ArrowDownRight size={14} /> 12%</span><span>vs. yesterday</span><span className="mini-wave">⌁</span></div></article>
            <article className="stat-card"><div className="stat-heading"><span>{range === 'Today' ? 'ENERGY TODAY' : range === 'Week' ? 'ENERGY THIS WEEK' : 'ENERGY THIS MONTH'}</span><span className="stat-icon"><Zap size={15} /></span></div><div className="stat-value">{rangeData[range].total}<span>kWh</span></div><div className="stat-foot"><span className="stat-compare"><ArrowDownRight size={14} /> {rangeData[range].change}</span><span>vs. previous period</span></div></article>
            <article className="stat-card"><div className="stat-heading"><span>EST. MONTHLY COST</span><span className="stat-icon"><span className="dollar-icon">$</span></span></div><div className="stat-value">$84<span className="cents">.20</span></div><div className="stat-foot"><span className="stat-muted">of $120 budget</span><span className="cost-track"><i /></span></div></article>
            <article className="stat-card"><div className="stat-heading"><span>CARBON FOOTPRINT</span><span className="stat-icon"><Leaf size={15} /></span></div><div className="stat-value">5.2<span>kg CO₂</span></div><div className="stat-foot"><span className="stat-compare"><ArrowDownRight size={14} /> 8%</span><span>below average</span></div></article>
          </section>

          <section className="middle-grid">
            <article className="panel usage-panel">
              <div className="panel-header"><div><h2>Energy usage</h2><p>Power consumption throughout the day</p></div><div className="range-switch" role="group" aria-label="Chart time range">{(['Today', 'Week', 'Month'] as Range[]).map((option) => <button key={option} className={range === option ? 'selected' : ''} onClick={() => setRange(option)}>{option}</button>)}</div></div>
              <div className="chart-stat"><strong>{rangeData[range].total} <small>kWh</small></strong><span><ArrowDownRight size={14} /> {rangeData[range].change} <i>from last {range === 'Today' ? 'day' : range.toLowerCase()}</i></span></div>
              <UsageChart range={range} />
              <div className="chart-footer"><span><span className="legend-dot" /> Usage</span><span className="peak-note"><span /> Peak demand at 2:40 PM</span></div>
            </article>
            <article className="panel breakdown-panel">
              <div className="panel-header"><div><h2>Where it goes</h2><p>Usage by area today</p></div><button className="more-button" aria-label="More options"><MoreHorizontal size={18} /></button></div>
              <div className="donut-row"><div className="donut-chart"><div className="donut-hole"><strong>2.47</strong><span>kW live</span></div></div><div className="donut-legend"><div><i className="dot-one" /><span>Kitchen</span><b>34%</b></div><div><i className="dot-two" /><span>Living</span><b>21%</b></div><div><i className="dot-three" /><span>Climate</span><b>18%</b></div><div><i className="dot-four" /><span>Other</span><b>27%</b></div></div></div>
              <div className="insight-callout"><span className="insight-symbol"><Sun size={15} /></span><p><strong>Nice work!</strong> You&apos;re using 8% less energy than this time last week.</p></div>
            </article>
          </section>

          <section className="bottom-grid">
            <article className="panel circuits-panel">
              <div className="panel-header circuits-heading"><div><h2>Top circuits</h2><p>Live power by monitored area</p></div><button className="text-button">View all <span>→</span></button></div>
              <div className="circuit-list">{circuits.map(({ name, detail, power, share, icon: Icon }) => <div className="circuit-row" key={name}><span className="circuit-icon"><Icon size={17} /></span><div className="circuit-info"><div className="circuit-title"><strong>{name}</strong><span>{power} W</span></div><p>{detail}</p><div className="circuit-meter"><span style={{ width: `${share * 2.4}%` }} /></div></div><span className="circuit-share">{share}%</span></div>)}</div>
            </article>
            <article className="panel alerts-panel">
              <div className="panel-header circuits-heading"><div><h2>Smart alerts</h2><p>Recent activity at home</p></div><span className="alert-count">2</span></div>
              <div className="alert-list"><div className="alert-row"><span className="alert-icon alert-warn"><Zap size={15} /></span><div><strong>High usage detected</strong><p>Kitchen circuit peaked at 1.2 kW</p><small>12 min ago</small></div></div><div className="alert-row"><span className="alert-icon alert-good"><Leaf size={15} /></span><div><strong>Daily goal on track</strong><p>You&apos;re under your energy budget</p><small>1 hr ago</small></div></div><div className="alert-row"><span className="alert-icon alert-neutral"><Plug size={15} /></span><div><strong>Device went idle</strong><p>Washing machine finished its cycle</p><small>2 hr ago</small></div></div></div>
            </article>
          </section>
          <footer className="dashboard-footer"><span><span className="footer-live" /> All sensors connected</span><span>Last synced just now <span className="footer-divider">·</span> Data refreshes every 5 sec</span></footer>
        </div>
      </section>
    </main>
  )
}
