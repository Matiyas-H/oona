# Finnish glossary

The terms and style every Finnish translation on the site follows (scripts/i18n/translate.mjs and translate-content.mjs send this file with every request). Change a term here, then run the scripts with --all to apply it everywhere. Proposed by gpt-5.5 and corrected after a review of the first translation (the “Ei …” notes name the wordings that review removed); to be reviewed by a native speaker.

## Terms

| English | Finnish | Note |
|---|---|---|
| voice agent | puheagentti | Päätermi. Älä käytä “botti”. |
| AI voice agent | AI-puheagentti | Käytä, kun AI on olennainen myyntiviestissä tai otsikossa. |
| agent | agentti | Lyhyt muoto, kun asiayhteys on selvä. |
| receptionist | vastaanottovirkailija | Ihminen vastaanotossa. Ei “vastaanottaja”: se on kirjeen, viestin tai siirretyn puhelun vastaanottaja. |
| AI receptionist | AI-vastaanottovirkailija | Vastaa puheluihin, varaa aikoja ja ohjaa eteenpäin. Ei “AI-vastaanottaja”. |
| answering service | vastauspalvelu | Luonteva termi ylivuoto- ja päivystyskäyttöön. |
| call | puhelu | Perustermi. |
| inbound call | saapuva puhelu | Vastakohta lähtevälle puhelulle. |
| outbound call | lähtevä puhelu | Käytä myös kampanjoiden yhteydessä. |
| inbound and outbound | saapuvat ja lähtevät puhelut | Ei “inbound/outbound”, ellei UI-tila vaadi lyhyyttä. |
| contact center | contact center | Vakiintunut B2B- ja telealalla; “asiakaspalvelukeskus” kuulostaa usein organisaatiolta, ei järjestelmältä. |
| customer service | asiakaspalvelu | Yleistermi. |
| customer experience | asiakaskokemus | Markkinointitermi. |
| call transfer | puhelun siirto | Yleistermi. |
| transfer | siirto | Kun “puhelun” on jo selvää. |
| cold transfer | suora siirto | Luontevampi kuin “kylmä siirto”. |
| warm transfer | lämmin siirto | Agentti kertoo kollegalle tilanteen ennen kuin yhdistää puhelun. |
| hand-off | siirto toiselle agentille | Kun keskustelu siirtyy AI-agentilta toiselle. |
| briefing (in a warm transfer) | taustatiedot; verbinä “kertoa tilanne” | Esim. “agentti kertoo kollegallesi tilanteen”, “taustatietojen kanssa”. Ei “briiffaus” eikä “briiffata”. |
| briefing instructions | ohjeet taustatiedoista | Mitä agentti kertoo kollegalle ennen yhdistämistä. |
| hold music | odotusmusiikki | Puhelunsiirron yhteydessä. |
| phone menu | puhelinvalikko | Käyttäjälle ymmärrettävä termi. |
| IVR | IVR | Säilytä lyhenne teknisissä otsikoissa; selitä tarvittaessa puhelinvalikkona. |
| press-1 menu | paina 1 -valikko | Säilytä välit ja yhdysmerkki näin. |
| keypad input | näppäinsyöttö | DTMF/valintanäppäimet; älä käytä liian pitkää muotoa. |
| voicemail | vastaaja | Ei “voicemail” suomenkielisessä tekstissä. |
| voicemail detection | vastaajan tunnistus | Puhelinagentti erottaa ihmisen ja vastaajan. |
| voicemail message | vastaajaviesti | Viesti, jonka agentti jättää vastaajaan. |
| campaign | soittokampanja | Puhelinkampanjoista; pelkkä “kampanja” vain markkinointianalytiikassa. |
| outbound campaign | lähtevä soittokampanja | Käytä tarvittaessa erottamaan saapuvista puheluista. |
| calling window | soittoikkuna | Aika, jonka sisällä kampanja saa soittaa. |
| retry | uusintayritys | Puhelun uusi yritys, ei “retry”. |
| concurrency | samanaikaiset puhelut | Selitä tarvittaessa: montako puhelua voi olla käynnissä yhtä aikaa. |
| concurrent connections | samanaikaiset yhteydet | Teknisempi kuin samanaikaiset puhelut; käytä hinnoittelussa, jos yhteys ei aina ole puhelu. |
| latency | viive | Esim. “noin sekunnin viive”. |
| realtime | reaaliaikainen | Yhdyssana taivutetaan normaalisti: reaaliaikaisesti. |
| realtime speech-to-speech | reaaliaikainen puheesta puheeksi | Mallikategoria; pidä selkeänä. |
| speech-to-text | puheentunnistus | STT pidetään lyhenteenä teknisissä listauksissa. |
| text-to-speech | puhesynteesi | TTS pidetään lyhenteenä teknisissä listauksissa. |
| speech recognition | puheentunnistus | Sama kuin speech-to-text käyttäjän näkökulmasta. |
| language model | kielimalli | LLM säilyy lyhenteenä teknisissä kohdissa. |
| voice model | äänimalli | Malli, joka tuottaa äänen. |
| cascade | kaskadi | Teknisessä yhteydessä; selitä tarvittaessa: STT → LLM → ääni. |
| backup model | varamalli | Malli, joka ottaa yli häiriötilanteessa. |
| provider | palveluntarjoaja | AI- tai puhepalvelun tarjoaja. |
| bring your own key | käytä omaa avainta | API-avaimista; älä käännä avainta “keyksi”. |
| knowledge base | tietopohja | AI-kontekstissa luontevampi kuin tietokanta. |
| source | lähde | Tietopohjan dokumentti, URL tai teksti. |
| indexing | indeksointi | Tietopohjan käsittely hakua varten. |
| tools | työkalut | Agentin käyttämät API:t, MCP-palvelimet ja toiminnot. |
| action | toiminto | Kun agentti tekee jotain järjestelmässä. |
| HTTP tool | HTTP-työkalu | Tekninen termi; yhdysmerkki. |
| MCP server | MCP-palvelin | Taivuta: MCP-palvelimella, MCP-palvelimeen. |
| MCP client | MCP-asiakas | Tekninen termi. |
| API | API | Taivutus kaksoispisteellä: API:lla, API:in. |
| REST API | REST API | Säilytä muodossa ilman yhdysmerkkiä. |
| WebSocket | WebSocket | Tuotenimi/tekninen termi ennallaan. |
| SDK | SDK | Taivutus: SDK:lla. |
| webhook | webhook | Vakiintunut tekninen termi; taivutus: webhookilla. |
| signed webhook | allekirjoitettu webhook | HMAC-allekirjoitetut tapahtumat. |
| endpoint | päätepiste | API- ja webhook-yhteyksissä. |
| workspace | työtila | Omnian sisäinen tila/projekti. |
| agent definition | agenttimääritys | Teknisissä kohdissa. |
| prompt | prompti | Käytä teknisessä vertailussa; muuten “agentin ohjeet”. |
| instructions | ohjeet | Agentille annettavat säännöt ja toimintatapa. |
| post-call analysis | puhelun jälkianalyysi | Analyysi puhelun jälkeen. |
| call analysis | puheluanalyysi | Lyhyempi yleistermi. |
| call scoring | puhelun pisteytys | Liidien ja laadun arviointiin. |
| rubric | arviointikriteerit | Ei “rubriikki”. |
| pass or fail | hyväksytty tai hylätty | Testien ja arvioinnin tulos. |
| structured data | rakenteinen data | CRM:ään, helpdeskiin tai webhookiin lähetettävä tieto. |
| summary | yhteenveto | Puhelun tiivistelmä. |
| transcript | litterointi | Puhelun teksti; “transkriptio” vain jos UI:ssä vakiintunut. |
| recording | tallenne | Puhelutallenne. |
| call report | puheluraportti | Yhteenveto, lopputulos, litterointi ja tapahtumat. |
| call event | puhelutapahtuma | Webhookeissa ja lokissa. |
| live listen | live-kuuntelu | Supervisor kuuntelee puhelua. |
| instruct live | ohjaa livenä | Kun agentille annetaan ohjeita kesken puhelun. |
| simulated caller | simuloitu soittaja | Testauksessa AI esittää soittajaa. |
| scripted test | käsikirjoitettu testi | Ennalta määritetty keskustelutesti. |
| mocked tool | simuloitu työkalu | Testissä työkalu ei kutsu oikeaa järjestelmää vaan palauttaa annetun vastauksen. Esim. “työkalujen vastaukset simuloidaan”. Ei “mockattu”. |
| test conversation | testikeskustelu | Testit ajetaan tekstikeskusteluina. |
| lead | liidi | Vakiintunut B2B-myyntitermi. |
| lead qualification | liidien kvalifiointi | Suomen SaaS- ja myyntikielessä yleinen. |
| ready lead | valmis liidi | Liidi, jonka voi siirtää myynnille. |
| appointment booking | ajanvaraus | Käytä myös terveydenhuollossa ja palveluissa. |
| booking system | ajanvarausjärjestelmä | Kalenterit ja varausjärjestelmät. |
| CRM | CRM | Taivutus: CRM:ään, CRM:ssä. |
| phone number | puhelinnumero | Perustermi. |
| carrier | operaattori | Teleoperaattori; “carrier” ei suomeksi. |
| phone system | puhelinjärjestelmä | PBX, pilvipuhelin ja vastaavat. |
| PBX | PBX | Säilytä lyhenne; taivutus: PBX:ään. |
| SIP trunk | SIP trunk | Vakiintunut teletermi; älä käännä väkisin. |
| telephony | puhelinliikenne | Kun puhutaan operaattoreista, numeroista ja reitityksestä. |
| self-hosting | ajo omassa ympäristössä | Selkeä B2B-muoto; otsikoissa myös “oma ympäristö”. |
| data residency | datan sijainti | Missä maassa/alueella data säilytetään. |
| EU-hosted | EU:ssa sijaitseva; “data pysyy EU:ssa” | Esim. “mallit, joiden data pysyy EU:ssa”. Ei “hostattu”. |
| hosted (Omnia runs it) | Omnian ylläpitämä; pilvipalveluna | “Omnian ylläpitämä MCP-palvelin”, “pelkkä pilvipalvelu” (fully hosted). Ei “hostattu” eikä “hostata”. |
| dedicated deployment | dedikoitu ympäristö | Enterprise-käyttöönotto. |
| deployment | käyttöönotto | Jos kyse on ympäristöstä, käytä “käyttöympäristö”. |
| data processing agreement / DPA | tietojenkäsittelysopimus | GDPR-termi. |
| data controller | rekisterinpitäjä | Tietosuojakäytännössä. |
| personal data | henkilötiedot | GDPR-termi. |
| legal basis | käsittelyperuste | Tietosuojakäytännössä. |
| consent | suostumus | Tietosuojassa ja evästeissä. |
| retention | säilytysaika | Datan säilytys. |
| audit log | auditointiloki | Enterprise- ja tietoturvatermi. |
| secure capture | suojattu tietojen keruu | Kortti-, PIN- ja henkilötunnusten käsittelyyn. |
| masked | maskattu | Näytetään vain osittain. |
| encrypted at rest and in transit | salattu tallennettuna ja siirron aikana | Ei “levossa”: se on sanatarkka käännös englannista. |
| voice AI | puhe-AI | Ei “voice AI” suomenkielisessä tekstissä. |
| at scale | isoilla volyymeilla; kun puheluita on paljon | Muotoile asiayhteyden mukaan. Ei “suuressa mittakaavassa”. |
| vendor scale | toimittajan koko | Ei “toimittajan mittakaava”. |
| practice (a consultancy's business line) | liiketoiminta; palvelu | Esim. “AI-asiakaspalveluliiketoiminta”. Ei “käytäntö”: se tarkoittaa tapaa tai sääntöä. |
| voice guide (Luna on this site) | puheavustaja | “Luna, puheavustajamme”. Ei “puheopas”. |
| use case | käyttötapaus | Sivut ja navigaatio: “Käyttötapaukset”. |
| pricing | hinnoittelu | Navigaatiossa ja CTA:ssa. |
| plan | paketti | Hinnoittelupaketit. |
| Free / Starter / Pro / Scale / Business / Business Plus / Enterprise | Free / Starter / Pro / Scale / Business / Business Plus / Enterprise | Pakettien nimet pidetään englanniksi. |
| credits | krediitit | Hinnoitteluyksikkö; yksikkö “krediitti”. |
| credit rollover | krediittien siirto | Käyttämättömien krediittien siirtyminen seuraavaan kuukauteen. |
| Get started for free | Aloita ilmaiseksi | Pääasiallinen CTA. |
| Start free | Aloita ilmaiseksi | Sama CTA lyhyessä muodossa. |
| Talk to sales | Ota yhteyttä myyntiin | Luonteva B2B-CTA. |
| Contact sales | Ota yhteyttä myyntiin | Sama kuin Talk to sales. |
| See pricing | Katso hinnat | CTA. |
| Get in touch | Ota yhteyttä | Yleinen yhteydenotto. |

## Style

- Kirjoita sujuvaa suomalaista SaaS-kieltä, älä käännä sanajärjestystä englannista. Tiivistä, yhdistä ja rytmitä lauseita tarvittaessa.
- Puhuttele lukijaa sinä-muodossa: “valitset”, “voit”, “saat”. Vältä passiivista korporaatiokieltä, ellei kyse ole lakitekstistä.
- Vältä sanatarkkoja käännöksiä ja anglismeja, joita suomalainen ei kirjoittaisi (esim. “levossa”, “suuressa mittakaavassa”, “briiffata”, “hostata”, “mockata”). Kirjoita, miten asia sanotaan suomeksi.
- Älä käytä sanaa “botti”. Käytä “puheagentti”, “AI-puheagentti” tai “agentti”.
- Otsikoissa käytä lauseenomaista kirjainkokoa: “Puheagentit, jotka vastaavat puhelimeen”, ei englannin Title Casea.
- Säilytä tuote- ja yritysnimet ennallaan: Omnia Voice, Luna, Omnia Meet, Twilio, Telnyx, Plivo, Amazon Connect, Genesys, Gemini Live, GPT Realtime, Vapi, Retell.
- Taivuta nimiä ja lyhenteitä suomen sääntöjen mukaan: Omnialla, Omnia Voicessa, Lunalle, Twilion, MCP:llä, API:lla, CRM:ään, PBX:ään.
- Käytä suomalaista numero- ja valuuttamuotoa: 0,08 $, 9 $/kk, 1 000, 17 %. Jätä väli numeron ja yksikön väliin.
- Pidä tekniset lyhenteet ennallaan: MCP, SIP, PBX, STT, LLM, TTS, CRM, API, IVR, SDK, OAuth. Selitä vain, jos teksti on suunnattu ei-tekniselle ostajalle.
- CTA:t ovat lyhyitä ja verbivetoisia: “Aloita ilmaiseksi”, “Katso hinnat”, “Ota yhteyttä myyntiin”, “Lue opas”.
- Tietosuoja- ja sopimustekstissä käytä vakiintuneita GDPR-termejä: henkilötiedot, rekisterinpitäjä, käsittelyperuste, suostumus, tietojenkäsittelysopimus.
