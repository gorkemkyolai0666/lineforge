# LineForge — Monetizasyon Stratejisi

## Kısa Vade (0–6 ay): Abonelik Katmanları

| Plan | Fiyat | Limitler | Özellikler |
|------|-------|----------|------------|
| **Starter** | Ücretsiz | 3 tahta, 5 kullanıcı | Temel kanban, 1 sprint |
| **Pro** | ₺299/ay (~$6/kullanıcı) | Sınırsız tahta, 25 kullanıcı | Velocity planner, dependency graph |
| **Enterprise** | Özel fiyat | Sınırsız | SSO, KVKK audit, öncelikli destek |

**Kod mimarisi:** `Organization.planTier`, `maxBoards`, `maxUsers` alanları + middleware gate.

## Orta Vade (6–18 ay): Kullanım Bazlı Krediler

- **AI Sprint Kredileri:** Otomatik sprint kapsamı önerisi — ayda 50 ücretsiz, sonrası kredi paketi
- **Gelişmiş Analitik:** Burndown, velocity trend, ekip verimlilik raporları (Pro+ duvarı)
- **Entegrasyon API:** Webhook + REST API erişimi (kredi/token bazlı)

**Kod mimarisi:** `Organization.aiCredits`, `analyticsEnabled` boolean gates.

## Uzun Vade (18+ ay): Kurumsal Lisanslama

- **Organizasyon Yönetimi:** Çoklu workspace, merkezi faturalandırma
- **SSO/SAML:** Kurumsal kimlik sağlayıcı entegrasyonu
- **Veri Analitik Lisansı:** Anonimleştirilmiş ekip verimlilik benchmark'ları
- **White-label:** Ajanslar için markalı portal

**Kod mimarisi:** `EnterpriseSettings` modeli, `ssoEnabled`, `analyticsLicense` alanları.

## Rakip Fiyatlandırma Referansı

| Rakip | Giriş Fiyatı | Enterprise |
|-------|--------------|------------|
| Jira Standard | $7.75/kullanıcı/ay | $15.25+ |
| Trello Premium | $5/kullanıcı/ay | $17.50 |
| Linear | $8/kullanıcı/ay | Özel |
| Monday.com | $9/kullanıcı/ay | $19+ |

LineForge Pro: **$6/kullanıcı/ay** — rekabetçi konumlandırma.
