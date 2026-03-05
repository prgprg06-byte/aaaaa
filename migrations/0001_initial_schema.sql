-- Leads (잠재고객)
CREATE TABLE IF NOT EXISTS leads (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT,
  email TEXT,
  phone TEXT,
  region TEXT,
  business_type TEXT,
  interest TEXT,
  funnel_stage TEXT DEFAULT 'cold',
  lead_score INTEGER DEFAULT 0,
  source TEXT,
  utm_source TEXT,
  utm_medium TEXT,
  utm_campaign TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  last_activity DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Page Views (페이지 방문 추적)
CREATE TABLE IF NOT EXISTS page_views (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  lead_id INTEGER,
  page_slug TEXT NOT NULL,
  funnel_stage TEXT,
  duration INTEGER DEFAULT 0,
  cta_clicked INTEGER DEFAULT 0,
  referrer TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (lead_id) REFERENCES leads(id)
);

-- Consultations (상담 신청)
CREATE TABLE IF NOT EXISTS consultations (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  lead_id INTEGER,
  name TEXT NOT NULL,
  phone TEXT NOT NULL,
  email TEXT,
  region TEXT,
  business_type TEXT,
  preferred_type TEXT DEFAULT 'online',
  message TEXT,
  status TEXT DEFAULT 'pending',
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (lead_id) REFERENCES leads(id)
);

-- Lead Magnet Downloads (리드마그넷 다운로드)
CREATE TABLE IF NOT EXISTS lead_magnet_downloads (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  lead_id INTEGER,
  email TEXT NOT NULL,
  name TEXT,
  magnet_type TEXT DEFAULT 'ebook',
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (lead_id) REFERENCES leads(id)
);

-- Indexes
CREATE INDEX IF NOT EXISTS idx_leads_email ON leads(email);
CREATE INDEX IF NOT EXISTS idx_leads_funnel_stage ON leads(funnel_stage);
CREATE INDEX IF NOT EXISTS idx_leads_lead_score ON leads(lead_score);
CREATE INDEX IF NOT EXISTS idx_page_views_lead_id ON page_views(lead_id);
CREATE INDEX IF NOT EXISTS idx_page_views_page_slug ON page_views(page_slug);
CREATE INDEX IF NOT EXISTS idx_consultations_status ON consultations(status);