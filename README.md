# 다쏜다 창업 - 퍼널형 홈페이지 자동화 시스템

## 프로젝트 개요
- **프로젝트명**: 다쏜다 창업 퍼널형 홈페이지
- **목표**: 잠재고객을 유입시켜 단계별로 육성하고 무료 창업상담 신청까지 전환시키는 퍼널 시스템
- **타겟**: 월 매출 500~3,000만원 1인 지식창업가
- **최종 전환 목표**: 무료 창업상담 신청

## URLs
- **라이브 미리보기**: https://3000-ixgmf344mcsttbya4g869-a402f90a.sandbox.novita.ai
- **관리자 대시보드**: /admin
- **상담 신청 페이지**: /lp14

## 기능 목록 (완료)

### 20개 랜딩페이지 퍼널
| 단계 | 페이지 | 역할 |
|------|--------|------|
| TOFU (인지) | LP01~LP06 | 유입 및 관심 유발 |
| MOFU (신뢰) | LP07~LP13 | 신뢰 구축 및 증거 제시 |
| BOFU (전환) | LP14~LP17 | 상담 신청 유도 |
| POST (유지) | LP18~LP20 | 온보딩 및 확장 |

### 백엔드 API
| 엔드포인트 | 메서드 | 기능 |
|-----------|--------|------|
| /api/track | POST | 페이지 방문 추적 |
| /api/lead | POST | 리드 캡처 (이메일 수집) |
| /api/lead-magnet | POST | 리드마그넷 다운로드 |
| /api/consultation | POST | 상담 신청 |
| /api/cta-click | POST | CTA 클릭 추적 |
| /api/stats | GET | 퍼널 통계 (관리자용) |
| /api/consultation/:id | PATCH | 상담 상태 업데이트 |

### 관리자 대시보드 (/admin)
- 총 리드 수 / 상담 신청 수 / 대기 건수 / 전환율
- 퍼널 파이프라인 (Cold → Warm → Hot → Sales Ready)
- 최근 상담 신청 목록
- 최근 리드 목록
- 페이지별 성과 (방문수, CTA 클릭, CTR)

### 리드 스코어링 시스템
- TOFU 페이지 방문: +5점
- MOFU 페이지 방문: +10점
- BOFU 페이지 방문: +25점
- 이메일 수집: +15점
- 리드마그넷 다운로드: +20점
- CTA 클릭: +5점
- 상담 신청: 100점 (Sales Ready)

## 데이터 아키텍처
- **DB**: Cloudflare D1 (SQLite)
- **테이블**: leads, page_views, consultations, lead_magnet_downloads

## 기술 스택
- **프레임워크**: Hono (TypeScript)
- **프론트엔드**: TailwindCSS CDN + Font Awesome
- **데이터베이스**: Cloudflare D1
- **배포**: Cloudflare Pages
- **폰트**: Noto Sans KR (Google Fonts)

## 미구현 사항 (Phase 2)
- [ ] 이메일 자동 발송 (육성 시퀀스)
- [ ] 카카오톡 채널 연동
- [ ] 커스텀 도메인 연결
- [ ] A/B 테스트 기능
- [ ] 전자책 PDF 실제 파일 연동
- [ ] UTM 파라미터 자동 추적 강화
- [ ] 관리자 인증 (로그인)

## 배포
- **플랫폼**: Cloudflare Pages
- **상태**: 로컬 개발 서버 구동 중
- **마지막 업데이트**: 2026-03-05