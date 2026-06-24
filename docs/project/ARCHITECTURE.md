# LineForge — Mimari

## Genel Bakış

LineForge, Trello/Jira'nın evrimsel varyantı olarak NestJS + Prisma + PostgreSQL backend ve Next.js App Router frontend ile inşa edilmiştir.

```
┌─────────────┐     NEXT_PUBLIC_API_URL     ┌──────────────────┐
│  Next.js    │ ──────────────────────────► │  NestJS API      │
│  Frontend   │         /api prefix          │  (port 5020)     │
│  (4020)     │ ◄────────────────────────── │                  │
└─────────────┘         JWT Bearer           └────────┬─────────┘
                                                      │
                                                      ▼
                                             ┌──────────────────┐
                                             │  PostgreSQL      │
                                             │  (Prisma ORM)    │
                                             └──────────────────┘
```

## Veritabanı İlişkileri

```
Organization ──┬── Board ── Column ── Issue ──┬── Comment
               │                              ├── IssueLabel ── Label
               ├── TeamMember                 ├── Dependency (blocks/blocked_by)
               ├── Sprint ── SprintIssue      └── Ceremony
               └── AuditLog
```

## Backend Modülleri

| Modül | Sorumluluk |
|-------|------------|
| `auth` | JWT login/register, @HttpCode(200) login |
| `organizations` | Workspace CRUD, plan tier limits |
| `boards` | Kanban tahta yönetimi |
| `columns` | Tahta sütunları (To Do, In Progress, Done) |
| `issues` | Görev kartları, öncelik, story point |
| `sprints` | Sprint planlama, velocity hesaplama |
| `dependencies` | Görevler arası bağımlılık grafiği |
| `team-members` | Ekip üyesi yönetimi |
| `ceremonies` | Standup/retro/planning oturumları |
| `audit-logs` | KVKK uyumlu denetim izi |
| `labels` | Etiket yönetimi |
| `comments` | Görev yorumları |
| `settings` | Org ayarları, AI kredi yönetimi |
| `dashboard` | KPI istatistikleri |

## Frontend Layout

- `/` — Landing (pazarlama)
- `/login`, `/register` — Kimlik doğrulama
- `/dashboard/*` — Korumalı alan (sidebar-nav + app-layout)
- `/pricing` — Monetizasyon katmanları

## Monetizasyon Kapıları

- `Organization.planTier`: starter | pro | enterprise
- `Organization.maxBoards`, `maxUsers`: plan limitleri
- `Organization.aiCredits`: orta vade AI sprint kredileri
- `Organization.analyticsEnabled`: gelişmiş analitik duvarı

## Tasarım Sistemi

Stitch API'den alınan **Slate & Electric Violet** token seti:
- Primary: `#4d44e3` (surface-tint)
- Inter + JetBrains Mono
- Dark-sidebar kanban-centric layout
- Asset: `assets/8bd9b711521443ff8bbdd6e9223dace6`

## Port Yapılandırması

| Servis | Port |
|--------|------|
| Backend | 5020 |
| Frontend | 4020 |
