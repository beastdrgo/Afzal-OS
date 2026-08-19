# Personalization Audit — AFZAL OS

The build was created from scratch using the reference OS for **behaviour and layout only**. No
reference-owner identity was copied. This file records the purge check required before ship.

## Reference tokens that must never appear → status
| Reference token (owner/brand/handle/domain/claim) | In this build? |
|---|---|
| Owner name "Shreyas Raj" | REMOVED — replaced by Mohammed Afzal |
| Domain / greeting from reference | REMOVED — only `afzalxq.me` is used |
| Browser name "RajNet" | REMOVED — renamed "AfzalNet" |
| Brands: RapidXAI / rapid-xai.com | REMOVED |
| Products: Pawd Store, Kawsaypac, EXTNGO, Imperium, Cotopaxi | REMOVED |
| Stack names: Dograh, Vobiz, Rumik, Deepgram/Groq copy | REMOVED |
| Handles: @ai.w.raj, @theshreyasraj9595 | REMOVED |
| Metrics: ₹80Cr, $100K+, 100K community, 31.7K subs | REMOVED — no metrics invented |
| Location "Pune, India" | REMOVED — replaced by Puttur, Karnataka |
| Reference testimonial names/videos | REMOVED — none invented |

## Automated scan
Run from repo root; must return no matches in shipped files:

```bash
grep -rniE "shreyas|rajnet|rapid-?xai|pawd|imperium|cotopaxi|kawsaypac|extngo|dogra|vobiz|rumik|@ai\.w\.raj|theshreyasraj|80cr|pune" \
  --include=*.js --include=*.html --include=*.css --include=*.json --include=*.txt .
```

**Last run: CLEAN (0 matches).**

## Identity source
All visible identity strings resolve from `content/owner-profile.js`. There is no automatic
domain-greeting anywhere in the interface. The domain appears only in `<head>` metadata, canonical
URL, JSON-LD, and Founder.txt contact — never as identity copy near the hero.
