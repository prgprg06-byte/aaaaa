import { Hono } from 'hono'

type Bindings = { DB: D1Database }

export const apiRoutes = new Hono<{ Bindings: Bindings }>()

// Track page view
apiRoutes.post('/track', async (c) => {
  const { page_slug, funnel_stage, lead_id, referrer } = await c.req.json()
  try {
    await c.env.DB.prepare(
      'INSERT INTO page_views (lead_id, page_slug, funnel_stage, referrer) VALUES (?, ?, ?, ?)'
    ).bind(lead_id || null, page_slug, funnel_stage || '', referrer || '').run()

    // Update lead score if lead exists
    if (lead_id) {
      const scoreMap: Record<string, number> = {
        'tofu': 5, 'mofu': 10, 'bofu': 25, 'post': 3
      }
      const score = scoreMap[funnel_stage] || 5
      await c.env.DB.prepare(
        'UPDATE leads SET lead_score = MIN(lead_score + ?, 100), last_activity = CURRENT_TIMESTAMP WHERE id = ?'
      ).bind(score, lead_id).run()

      // Auto-update funnel stage
      const lead = await c.env.DB.prepare('SELECT lead_score FROM leads WHERE id = ?').bind(lead_id).first()
      if (lead) {
        let stage = 'cold'
        const ls = lead.lead_score as number
        if (ls > 80) stage = 'sales_ready'
        else if (ls > 50) stage = 'hot'
        else if (ls > 20) stage = 'warm'
        await c.env.DB.prepare('UPDATE leads SET funnel_stage = ? WHERE id = ?').bind(stage, lead_id).run()
      }
    }
    return c.json({ success: true })
  } catch (e) {
    return c.json({ success: false, error: 'tracking failed' }, 500)
  }
})

// Capture lead (email for lead magnet)
apiRoutes.post('/lead', async (c) => {
  const { name, email, phone, source, utm_source, utm_medium, utm_campaign } = await c.req.json()
  if (!email) return c.json({ success: false, error: 'email required' }, 400)

  try {
    // Check existing lead
    const existing = await c.env.DB.prepare('SELECT id, lead_score FROM leads WHERE email = ?').bind(email).first()
    let leadId: number

    if (existing) {
      leadId = existing.id as number
      await c.env.DB.prepare(
        'UPDATE leads SET name = COALESCE(?, name), phone = COALESCE(?, phone), lead_score = MIN(lead_score + 15, 100), last_activity = CURRENT_TIMESTAMP WHERE id = ?'
      ).bind(name || null, phone || null, leadId).run()
    } else {
      const result = await c.env.DB.prepare(
        'INSERT INTO leads (name, email, phone, source, utm_source, utm_medium, utm_campaign, lead_score, funnel_stage) VALUES (?, ?, ?, ?, ?, ?, ?, 15, ?)'
      ).bind(name || '', email, phone || '', source || 'direct', utm_source || '', utm_medium || '', utm_campaign || '', 'warm').run()
      leadId = result.meta.last_row_id as number
    }

    return c.json({ success: true, lead_id: leadId })
  } catch (e) {
    return c.json({ success: false, error: 'lead capture failed' }, 500)
  }
})

// Download lead magnet
apiRoutes.post('/lead-magnet', async (c) => {
  const { email, name } = await c.req.json()
  if (!email) return c.json({ success: false, error: 'email required' }, 400)

  try {
    // Create or update lead
    let existing = await c.env.DB.prepare('SELECT id FROM leads WHERE email = ?').bind(email).first()
    let leadId: number

    if (existing) {
      leadId = existing.id as number
      await c.env.DB.prepare(
        'UPDATE leads SET lead_score = MIN(lead_score + 20, 100), last_activity = CURRENT_TIMESTAMP WHERE id = ?'
      ).bind(leadId).run()
    } else {
      const result = await c.env.DB.prepare(
        'INSERT INTO leads (name, email, lead_score, funnel_stage, source) VALUES (?, ?, 20, ?, ?)'
      ).bind(name || '', email, 'warm', 'lead_magnet').run()
      leadId = result.meta.last_row_id as number
    }

    await c.env.DB.prepare(
      'INSERT INTO lead_magnet_downloads (lead_id, email, name) VALUES (?, ?, ?)'
    ).bind(leadId, email, name || '').run()

    return c.json({ success: true, lead_id: leadId })
  } catch (e) {
    return c.json({ success: false, error: 'download failed' }, 500)
  }
})

// Submit consultation request
apiRoutes.post('/consultation', async (c) => {
  const { name, phone, email, region, business_type, preferred_type, message } = await c.req.json()
  if (!name || !phone) return c.json({ success: false, error: 'name and phone required' }, 400)

  try {
    let leadId: number | null = null

    if (email) {
      const existing = await c.env.DB.prepare('SELECT id FROM leads WHERE email = ?').bind(email).first()
      if (existing) {
        leadId = existing.id as number
        await c.env.DB.prepare(
          'UPDATE leads SET lead_score = 100, funnel_stage = ?, phone = COALESCE(?, phone), region = COALESCE(?, region), last_activity = CURRENT_TIMESTAMP WHERE id = ?'
        ).bind('sales_ready', phone, region || null, leadId).run()
      }
    }

    if (!leadId) {
      const result = await c.env.DB.prepare(
        'INSERT INTO leads (name, email, phone, region, business_type, lead_score, funnel_stage, source) VALUES (?, ?, ?, ?, ?, 100, ?, ?)'
      ).bind(name, email || '', phone, region || '', business_type || '', 'sales_ready', 'consultation').run()
      leadId = result.meta.last_row_id as number
    }

    await c.env.DB.prepare(
      'INSERT INTO consultations (lead_id, name, phone, email, region, business_type, preferred_type, message) VALUES (?, ?, ?, ?, ?, ?, ?, ?)'
    ).bind(leadId, name, phone, email || '', region || '', business_type || '', preferred_type || 'online', message || '').run()

    return c.json({ success: true, consultation_id: leadId })
  } catch (e) {
    return c.json({ success: false, error: 'consultation submit failed' }, 500)
  }
})

// Get funnel stats (for admin)
apiRoutes.get('/stats', async (c) => {
  try {
    const totalLeads = await c.env.DB.prepare('SELECT COUNT(*) as count FROM leads').first()
    const byStage = await c.env.DB.prepare(
      'SELECT funnel_stage, COUNT(*) as count FROM leads GROUP BY funnel_stage'
    ).all()
    const totalConsultations = await c.env.DB.prepare('SELECT COUNT(*) as count FROM consultations').first()
    const pendingConsultations = await c.env.DB.prepare(
      "SELECT COUNT(*) as count FROM consultations WHERE status = 'pending'"
    ).first()
    const topPages = await c.env.DB.prepare(
      'SELECT page_slug, COUNT(*) as views, SUM(cta_clicked) as clicks FROM page_views GROUP BY page_slug ORDER BY views DESC LIMIT 20'
    ).all()
    const recentLeads = await c.env.DB.prepare(
      'SELECT * FROM leads ORDER BY created_at DESC LIMIT 200'
    ).all()
    const recentConsultations = await c.env.DB.prepare(
      'SELECT * FROM consultations ORDER BY created_at DESC LIMIT 200'
    ).all()
    const dailyLeads = await c.env.DB.prepare(
      "SELECT DATE(created_at) as date, COUNT(*) as count FROM leads WHERE created_at >= datetime('now', '-30 days') GROUP BY DATE(created_at) ORDER BY date"
    ).all()

    return c.json({
      total_leads: totalLeads?.count || 0,
      by_stage: byStage?.results || [],
      total_consultations: totalConsultations?.count || 0,
      pending_consultations: pendingConsultations?.count || 0,
      top_pages: topPages?.results || [],
      recent_leads: recentLeads?.results || [],
      recent_consultations: recentConsultations?.results || [],
      daily_leads: dailyLeads?.results || []
    })
  } catch (e) {
    return c.json({ error: 'stats failed' }, 500)
  }
})

// Update consultation status
apiRoutes.patch('/consultation/:id', async (c) => {
  const id = c.req.param('id')
  const { status } = await c.req.json()
  try {
    await c.env.DB.prepare('UPDATE consultations SET status = ? WHERE id = ?').bind(status, id).run()
    return c.json({ success: true })
  } catch (e) {
    return c.json({ success: false }, 500)
  }
})

// CTA click tracking
apiRoutes.post('/cta-click', async (c) => {
  const { page_slug, lead_id } = await c.req.json()
  try {
    await c.env.DB.prepare(
      'UPDATE page_views SET cta_clicked = 1 WHERE page_slug = ? AND lead_id = ? ORDER BY created_at DESC LIMIT 1'
    ).bind(page_slug, lead_id || 0).run()

    if (lead_id) {
      await c.env.DB.prepare(
        'UPDATE leads SET lead_score = MIN(lead_score + 5, 100), last_activity = CURRENT_TIMESTAMP WHERE id = ?'
      ).bind(lead_id).run()
    }
    return c.json({ success: true })
  } catch (e) {
    return c.json({ success: false }, 500)
  }
})