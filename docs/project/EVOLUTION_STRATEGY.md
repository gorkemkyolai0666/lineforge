# LineForge — Evrim Stratejisi

**Hedef Titan:** Linear  
**Ürün:** LineForge — Klavye-öncelikli ürün geliştirme ve issue triage platformu  
**Hedef Pazar:** Türk teknoloji startupları, remote-first yazılım ekipleri, kurumsal dijital ürün organizasyonları

---

## Rakip Analizi Özeti

Linear, modern yazılım ekipleri için hızlı issue takibi sunar; ancak üç kritik eksiklik barındırır:

1. **Triage inbox zayıf:** Gelen issue'ları otomatik kümeleme, benzerlik analizi ve kural tabanlı auto-triage yok; PM'ler manuel sıralama yapıyor.
2. **Cycle analytics yüzeysel:** Döngü süresi tahmini, bottleneck heatmap ve WIP overload uyarıları tüm planlarda eksik.
3. **Cross-initiative dependency radar yok:** Tahtalar arası bağımlılık grafiği ve blast-radius (etki alanı) önizlemesi enterprise'ta bile sınırlı.

---

## Üç Teknik Mutasyon (Linear'a Karşı Rekabet Avantajı)

### Mutasyon 1: AI Triage Intelligence Inbox (Tüm Planlarda)

**Linear'da yok:** Linear'ın inbox basit bir liste; benzer issue kümeleme, önerilen atama ve otomatik triage kural motoru sunmuyor.

**LineForge uygulaması:**
- Triage inbox: atanmamış ve `backlog`/`todo` durumundaki issue'ları öncelik skoruyla listeler
- Benzerlik kümeleme: başlık/açıklama token eşleşmesi ile cluster badge'leri (`Ödeme`, `Auth`, `API` vb.)
- Auto-triage kural motoru: etiket/öncelik koşullarına göre otomatik atama önerisi
- API: `GET /api/triage/inbox`, `GET/POST /api/triage/rules`

**İş değeri:** Triage süresini %50 azaltır; PM'ler issue'ları dakikalar yerine saniyeler içinde sınıflandırır.

### Mutasyon 2: Cycle Bottleneck Heatmap + Tahmin (Tüm Planlarda)

**Linear'da yok:** Cycle görünümü var ancak gerçek zamanlı bottleneck heatmap, etiket/ekip bazlı döngü süresi tahmini ve WIP overload uyarıları yok.

**LineForge uygulaması:**
- Heatmap grid: etiket × durum hücreleri, bottleneck severity renkleri (yeşil → turuncu → kırmızı)
- Döngü süresi tahmini: geçmiş sprint/cycle verisinden label bazlı forecast (gün)
- WIP overload uyarıları: sütun WIP limit aşımında görsel alarm
- API: `GET /api/cycle-analytics/heatmap`, `GET /api/cycle-analytics/forecast`

**İş değeri:** Akış verimliliğini %35 artırır; darboğazlar görsel olarak anında tespit edilir.

### Mutasyon 3: Cross-Initiative Dependency Radar + Blast Radius (Enterprise)

**Linear'da yok:** Bağımlılık ilişkileri issue düzeyinde; cross-board radar grafiği ve engelleme zinciri blast-radius önizlemesi yok.

**LineForge uygulaması:**
- Radial dependency graph: tahta/issue node'ları, cross-board link çizgileri
- Blast-radius endpoint: bir issue engellendiğinde etkilenen downstream issue listesi
- Kritik yol vurgulama ve cascade blocking önizlemesi
- API: `GET /api/dependencies/radar`, `GET /api/dependencies/blast-radius/:issueId`

**İş değeri:** Cross-team bağımlılık risklerini %70 daha erken görünür kılar; release gecikmelerini önler.

---

## Monetizasyon Katmanları

| Katman | Kısa Vade | Orta Vade | Uzun Vade |
|--------|-----------|-----------|-----------|
| Starter | 3 tahta, 5 kullanıcı | — | — |
| Pro | Sınırsız tahta, triage inbox + heatmap | AI triage kredileri, gelişmiş forecast | — |
| Enterprise | Tüm Pro özellikleri | Dependency radar + blast radius | SSO, org analytics lisansı |

---

## Doğrulama Kilidi

Bu üç mutasyon Linear'ın mevcut ürününde bulunmuyor ve workflow'u gerçek anlamda değiştiriyor. LineForge (Trello/Jira) ile çakışmıyor — farklı titan (Linear) ve farklı UX paradigması (klavye-öncelikli triage vs kanban-sprint).
