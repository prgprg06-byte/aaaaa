-- Seed data for testing
INSERT OR IGNORE INTO leads (name, email, phone, region, business_type, funnel_stage, lead_score, source) VALUES
  ('김테스트', 'test@example.com', '010-1234-5678', '서울', '지식창업', 'warm', 35, 'direct'),
  ('이샘플', 'sample@example.com', '010-9876-5432', '경기', '통신매장', 'hot', 65, 'google'),
  ('박예시', 'example@example.com', '010-5555-1234', '부산', '부업', 'cold', 10, 'instagram');