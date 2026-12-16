# Finnish glossary

The terms and style every Finnish translation on the site follows (scripts/i18n/translate.mjs and translate-content.mjs send this file with every request). Change a term here, then run scripts/i18n/review.mjs to apply it to the existing Finnish (not --all, which would translate everything again and lose the reviewed fixes). Revised by gpt-6.2-sol after a native-style review; still to be read by a native speaker.

## Terms

| English | Finnish | Note |
|---|---|---|
| voice agent | puheagentti | Päätermi. Älä käytä “botti”. |
| AI voice agent | AI-puheagentti | Käytä, kun tekoäly pitää mainita lyhyessä otsikossa tai tuotevertailussa. Yleisessä ostajatekstissä ensimaininnalla tarvittaessa tekoälyllä toimiva puheagentti, sen jälkeen puheagentti. Älä ota tekoälypuheagenttia pakolliseksi termiksi. |
| agent | agentti | Lyhyt muoto, kun asiayhteys on selvä. |
| receptionist | vastaanottovirkailija | Ihminen vastaanotossa. Ei “vastaanottaja”: se on kirjeen, viestin tai siirretyn puhelun vastaanottaja. |
| AI receptionist | AI-vastaanottovirkailija | Käyttötapauksen nimi otsikoissa, valikoissa ja sivujen nimissä, koska sillä sitä haetaan. Leipätekstissä voi kirjoittaa myös vastaanoton puheagentti. Ei AI-vastaanottaja. |
| answering service | puhelinvastauspalvelu | Lyhyesti vastauspalvelu, kun puhelinkonteksti on selvä. Luonteva termi ylivuoto- ja päivystyskäyttöön. |
| call | puhelu | Perustermi. |
| inbound call | saapuva puhelu | Vastakohta lähtevälle puhelulle. |
| outbound call | lähtevä puhelu | Käytä myös kampanjoiden yhteydessä. |
| inbound and outbound | saapuvat ja lähtevät puhelut | Ei “inbound/outbound”, ellei UI-tila vaadi lyhyyttä. |
| contact center | contact center | Vakiintunut B2B- ja telealalla; “asiakaspalvelukeskus” kuulostaa usein organisaatiolta, ei järjestelmältä. |
| customer service | asiakaspalvelu | Yleistermi. |
| customer experience | asiakaskokemus | Markkinointitermi. |
| call transfer | puhelun siirto | Yleistermi. |
| transfer | siirto | Kun asiayhteydestä käy ilmi, että kyse on puhelusta. |
| cold transfer | suora siirto | Luontevampi kuin “kylmä siirto”. |
| warm transfer | siirto välipuhelulla | Ostajatekstissä esimerkiksi: Agentti kertoo vastaanottajalle tilanteen ennen kuin yhdistää puhelun. |
| hand-off | siirto toiselle agentille | Kun keskustelu siirtyy AI-agentilta toiselle. |
| briefing (in a warm transfer) | taustatiedot | Verbinä kertoa tilanteesta tai käydä tilanne lyhyesti läpi. Esim. Agentti kertoo vastaanottajalle lyhyesti, mistä puhelussa on kyse. Briiffaus ja briiffata eivät ole oletustermejä, mutta niitä ei kielletä rennossa tekstissä. |
| briefing instructions | ohjeet siitä, mitä vastaanottajalle kerrotaan | Kentän otsikkona Mitä vastaanottajalle kerrotaan ennen siirtoa? |
| hold music | odotusmusiikki | Puhelunsiirron yhteydessä. |
| phone menu | puhelinvalikko | Käyttäjälle ymmärrettävä termi. |
| IVR | IVR | Säilytä lyhenne teknisissä otsikoissa; selitä tarvittaessa puhelinvalikkona. |
| press-1 menu | näppäinvalikko | Esimerkissä puhelinvalikko, jossa soittaja valitsee näppäimellä, tai suora lainaus ”Paina 1, jos…”. |
| keypad input | näppäinsyöttö | DTMF/valintanäppäimet; älä käytä liian pitkää muotoa. |
| voicemail | vastaaja | Ei “voicemail” suomenkielisessä tekstissä. |
| voicemail detection | vastaajan tunnistus | Puhelinagentti erottaa ihmisen ja vastaajan. |
| voicemail message | vastaajaviesti | Viesti, jonka agentti jättää vastaajaan. |
| campaign | soittokampanja | Lyhyesti kampanja myös käyttöliittymässä ja leipätekstissä, kun puhelinkonteksti on selvä. |
| outbound campaign | soittokampanja | Jos suunta pitää ilmaista, lähtevien puhelujen kampanja. |
| calling window | sallitut soittoajat | Käyttöliittymässä lyhyesti Soittoajat. |
| retry | uusintayritys | Puhelun uusi yritys, ei “retry”. |
| concurrency | samanaikaiset puhelut | Kun kyse on paketin tai järjestelmän rajasta, samanaikaisten puhelujen enimmäismäärä. Esim. Enintään 20 puhelua kerralla. |
| concurrent connections | samanaikaiset yhteydet | Teknisempi kuin samanaikaiset puhelut; käytä hinnoittelussa, jos yhteys ei aina ole puhelu. |
| latency | viive | Esim. “noin sekunnin viive”. |
| realtime | reaaliaikainen | Yhdyssana taivutetaan normaalisti: reaaliaikaisesti. |
| realtime speech-to-speech | reaaliaikainen puheesta puheeksi -malli | Leipätekstissä tarvittaessa: malli käsittelee puhetta ja vastaa puheella reaaliajassa. |
| speech-to-text | puheentunnistus | STT pidetään lyhenteenä teknisissä listauksissa. |
| text-to-speech | puhesynteesi | TTS pidetään lyhenteenä teknisissä listauksissa. |
| speech recognition | puheentunnistus | Sama kuin speech-to-text käyttäjän näkökulmasta. |
| language model | kielimalli | LLM säilyy lyhenteenä teknisissä kohdissa. |
| voice model | äänimalli | Malli, joka tuottaa äänen. |
| cascade | kaskadi | Teknisessä yhteydessä; selitä tarvittaessa: STT → LLM → ääni. |
| backup model | varamalli | Malli, joka otetaan käyttöön, jos ensisijainen malli ei ole käytettävissä. |
| provider | palveluntarjoaja | AI- tai puhepalvelun tarjoaja. |
| bring your own key | Käytä omaa API-avainta | Lyhyemmin Käytä omaa avainta, jos avaimen tyyppi käy ilmi samasta näkymästä. |
| knowledge base | tietopohja | AI-kontekstissa luontevampi kuin tietokanta. |
| source | lähde | Tietopohjan dokumentti, URL tai teksti. |
| indexing | indeksointi | Tietopohjan käsittely hakua varten. |
| tools | työkalut | Agentin käyttämät API:t, MCP-palvelimet ja toiminnot. |
| action | toiminto | Kun agentti tekee jotain järjestelmässä. |
| HTTP tool | HTTP-työkalu | Tekninen termi; yhdysmerkki. |
| MCP server | MCP-palvelin | Taivuta: MCP-palvelimella, MCP-palvelimeen. |
| MCP client | MCP-asiakasohjelma | Arkkitehtuurikuvauksessa tarvittaessa MCP-asiakaskomponentti. |
| API | API | Taivutus kaksoispisteellä: API:lla, API:in. |
| REST API | REST-rajapinta | Käytä suomenkielisessä leipätekstissä. REST API käy rajapinnan nimenä, teknisessä otsikossa tai luettelossa. |
| WebSocket | WebSocket | Tuotenimi/tekninen termi ennallaan. |
| SDK | SDK | Taivutus: SDK:lla. |
| webhook | webhook | Vakiintunut tekninen termi; taivutus: webhookilla. |
| signed webhook | allekirjoitettu webhook | HMAC-allekirjoitetut tapahtumat. |
| endpoint | päätepiste | API- ja webhook-yhteyksissä. |
| workspace | työtila | Omnian sisäinen tila/projekti. |
| agent definition | agenttimääritys | Teknisissä kohdissa. |
| prompt | agentin ohjeet; kehote tai prompti | Käytä agentin ohjeita, kun tarkoitat agentin toimintaa ohjaavaa tekstiä. Käytä teknisessä tekstissä kehotetta tai promptia asiayhteyden mukaan. Säilytä Prompt, jos viittaat sillä nimettyyn kenttään. |
| instructions | ohjeet | Agentille annettavat säännöt ja toimintatapa. |
| post-call analysis | puhelun jälkianalyysi | Analyysi puhelun jälkeen. |
| call analysis | puheluanalyysi | Lyhyempi yleistermi. |
| call scoring | puhelun pisteytys | Liidien ja laadun arviointiin. |
| rubric | arviointikriteerit; arviointimatriisi | Käytä arviointikriteerejä, kun tarkoitat kriteerilistaa, ja arviointimatriisia, kun kuvataan myös tasot ja pisteytys. Rubriikki käy arvioinnin asiantuntijatekstissä, mutta ei ole sivuston oletustermi. |
| pass or fail | hyväksytty tai hylätty | Testien ja arvioinnin tulos. |
| structured data | rakenteinen data | CRM:ään, helpdeskiin tai webhookiin lähetettävä tieto. |
| summary | yhteenveto | Puhelun tiivistelmä. |
| transcript | litterointi | Käytä käyttöliittymässä ja ominaisuusnimissä. Ostajatekstissä puhelun litterointi tai puhelu tekstinä. Transkriptio käy puheteknisessä tekstissä. |
| recording | tallenne | Puhelutallenne. |
| call report | puheluraportti | Yhteenveto, lopputulos, litterointi ja tapahtumat. |
| call event | puhelutapahtuma | Webhookeissa ja lokissa. |
| live listen | puhelun kuuntelu reaaliajassa | Painikkeessa Kuuntele puhelua. Livekuuntelu käy lyhyenä ominaisuusnimenä. |
| instruct live | Anna agentille ohjeita puhelun aikana | Painikkeessa Anna ohje, jos kohde on näkymässä selvä. |
| simulated caller | simuloitu soittaja | Testauksessa AI esittää soittajaa. |
| scripted test | käsikirjoitettu testi | Ennalta määritetty keskustelutesti. |
| mocked tool | simuloitu työkalu | Käytä yleistekstissä ja kuvaa toiminta täsmällisesti: Työkalu palauttaa testissä määritetyn vastauksen kutsumatta oikeaa järjestelmää. Kehittäjädokumentaatiossa tarvittaessa mockattu työkalu. |
| test conversation | testikeskustelu | Testit ajetaan tekstikeskusteluina. |
| lead | liidi | Vakiintunut B2B-myyntitermi. |
| lead qualification | liidien kvalifiointi | Käytä myynti- ja CRM-kontekstissa. Yleisessä ostajatekstissä esimerkiksi: tunnista myynnille sopivat liidit. |
| ready lead | myynnille siirrettävä liidi | Lyhyenä tilana Valmis siirrettäväksi, kun kohde on selvä. |
| appointment booking | ajanvaraus | Käytä myös terveydenhuollossa ja palveluissa. |
| booking system | ajanvarausjärjestelmä | Kalenterit ja varausjärjestelmät. |
| CRM | CRM | Taivutus: CRM:ään, CRM:ssä. |
| phone number | puhelinnumero | Perustermi. |
| carrier | operaattori | Teleoperaattori; “carrier” ei suomeksi. |
| phone system | puhelinjärjestelmä | PBX, pilvipuhelin ja vastaavat. |
| PBX | PBX | Säilytä lyhenne; taivutus: PBX:ään. |
| SIP trunk | SIP-runkoyhteys | Käytä suomenkielisessä leipätekstissä. SIP trunk käy teknisessä asetuksessa tai silloin, kun viitataan samannimiseen kenttään. |
| telephony | puhelinliikenne; puhelinratkaisut tai puhelintekniikka | Käytä puhelinliikennettä liikenteestä ja reitityksestä. Käytä puhelinratkaisuja tai puhelintekniikkaa, kun tarkoitat palveluja, järjestelmiä tai teknologiaa laajemmin. |
| self-hosting | ajo omassa ympäristössä | Selkeä B2B-muoto; otsikoissa myös “oma ympäristö”. |
| data residency | datan sijainti | Täsmennä, missä dataa säilytetään ja tarvittaessa missä sitä käsitellään, jos lähdeteksti kattaa myös käsittelyn. |
| EU-hosted | EU:ssa ylläpidetty; EU:ssa sijaitsevassa palvelinympäristössä toimiva | Valitse ilmaus sen mukaan, mitä lähdeteksti tarkoittaa. Käytä ilmauksia ”data säilytetään EU:ssa” tai ”data pysyy EU:ssa” vain, jos lähde nimenomaisesti tukee kyseistä väitettä. Hostattu käy teknisessä tekstissä. |
| hosted (Omnia runs it) | Omnian ylläpitämä | Pilvipalveluna, jos kyse on pilvipalvelusta. Fully hosted: kokonaan Omnian ylläpitämä. Hostattu ja hostata käyvät tarvittaessa teknisessä tekstissä. |
| dedicated deployment | asiakkaalle varattu käyttöympäristö | Dedikoitu ympäristö käy teknisessä vertailussa. Älä täsmennä eristyksen tasoa ilman lähdetietoa. |
| deployment | käyttöönotto | Jos kyse on ympäristöstä, käytä “käyttöympäristö”. |
| data processing agreement / DPA | henkilötietojen käsittelysopimus (DPA) | Käytä koko termiä ensimaininnalla, sen jälkeen käsittelysopimusta tai lyhennettä DPA asiayhteyden mukaan. Säilytä asiakirjan virallinen nimi, jos viittaat nimettyyn sopimukseen. |
| data controller | rekisterinpitäjä | Tietosuojakäytännössä. |
| personal data | henkilötiedot | GDPR-termi. |
| legal basis | käsittelyperuste | Tietosuojakäytännössä. |
| consent | suostumus | Tietosuojassa ja evästeissä. |
| retention | säilytysaika | Datan säilytys. |
| audit log | auditointiloki | Enterprise- ja tietoturvatermi. |
| secure capture | suojattu tiedonkeruu | Leipätekstissä esimerkiksi arkaluonteisten tietojen kerääminen suojatusti puhelun aikana, jos lähde kuvaa tätä toimintoa. |
| masked | peitetty | Näytetään vain osittain, esim. peitetty esikatselu. Ei maskattu. |
| encrypted at rest and in transit | salattu tallennettuna ja siirron aikana | Ei “levossa”: se on sanatarkka käännös englannista. |
| voice AI | puhetekoäly | Käytä, kun tarvitaan suomenkielinen kategorianimi. Leipätekstissä kerro mieluummin, mitä tekoäly tekee. Puhe-AI käy lyhyenä teknisenä kategorianimenä, mutta ei ole oletus ostajatekstissä. |
| at scale | suurilla puhelumäärillä; laajassa käytössä | Käytä suurilla puhelumäärillä, kun puheluita on paljon, tai laajassa käytössä, kun kyse on käytön laajuudesta. Suuressa mittakaavassa käy, kun kyse on toiminnan tai käyttöönoton laajuudesta. |
| vendor scale | toimittajan koko; toimittajan kapasiteetti; toiminnan laajuus; kyky palvella suuria asiakkaita | Käytä toimittajan kokoa, jos tarkoitat yrityksen kokoa. Muuten valitse ilmaus sen mukaan, tarkoitatko kapasiteettia, toiminnan laajuutta vai kykyä palvella suuria asiakkaita. Vältä irrallista ilmausta toimittajan mittakaava. |
| practice (a consultancy's business line) | liiketoiminta; palvelu | Esim. “AI-asiakaspalveluliiketoiminta”. Ei “käytäntö”: se tarkoittaa tapaa tai sääntöä. |
| voice guide (Luna on this site) | puheavustaja | “Luna, puheavustajamme”. Ei “puheopas”. |
| use case | käyttötapaus | Sivut ja navigaatio: “Käyttötapaukset”. |
| pricing | hinnoittelu | Navigaatiossa ja CTA:ssa. |
| plan | paketti | Hinnoittelupaketit. |
| Free / Starter / Pro / Scale / Business / Business Plus / Enterprise | Free / Starter / Pro / Scale / Business / Business Plus / Enterprise | Pakettien nimet pidetään englanniksi. |
| credits | krediitit | Hinnoitteluyksikkö; yksikkö “krediitti”. |
| credit rollover | krediittien siirtyminen seuraavalle kuukaudelle | Hinnoittelussa esimerkiksi: Käyttämättömät krediitit siirtyvät seuraavalle kuukaudelle. |
| Get started for free | Aloita ilmaiseksi | Pääasiallinen CTA. |
| Start free | Aloita ilmaiseksi | Sama CTA lyhyessä muodossa. |
| Talk to sales | Ota yhteyttä myyntiin | Luonteva B2B-CTA. |
| Contact sales | Ota yhteyttä myyntiin | Sama kuin Talk to sales. |
| See pricing | Katso hinnat | CTA. |
| Get in touch | Ota yhteyttä | Yleinen yhteydenotto. |

## Style

- Kirjoita sujuvaa suomalaista SaaS-kieltä, älä käännä sanajärjestystä englannista. Tiivistä, yhdistä ja rytmitä lauseita tarvittaessa.
- Puhuttele ostajaa luontevasti yksikön toisessa persoonassa, kun puhut hänen valinnoistaan tai toimistaan. Älä pakota puhuttelua joka lauseeseen. Nimeä tekijä, kun sillä on väliä; käytä passiivia, kun tekijä ei ole olennainen.
- Vältä käännöskieltä ja valitse sanasto lukijan mukaan. Älä käännä at rest ilmauksella levossa tässä tietoturvayhteydessä. Suosi ostajatekstissä selkeää yleiskieltä; vakiintunut ammattisanasto käy teknisissä ja rennommissa teksteissä.
- Käytä yleisessä ostajatekstissä tekoälyä, kun puhut teknologiasta yleisesti. AI käy vakiintuneissa tuotetermeissä, lyhyissä otsikoissa ja teknisissä vertailuissa. Käytä samasta asiasta samalla sivulla johdonmukaista nimitystä äläkä toista AI:ta tai tekoälyä, jos puheagentti yksin riittää.
- Älä kutsu Omnian puheagenttia botiksi. Käytä puheagenttia, AI-puheagenttia tai agenttia asiayhteyden mukaan. Botti käy toista tuoteryhmää kuvattaessa, jos se on täsmällinen termi, esimerkiksi chatbotti.
- Otsikoissa käytä lauseenomaista kirjainkokoa: “Puheagentit, jotka vastaavat puhelimeen”, ei englannin Title Casea.
- Säilytä tuote- ja yritysnimet ennallaan: Omnia Voice, Luna, Omnia Meet, Twilio, Telnyx, Plivo, Amazon Connect, Genesys, Gemini Live, GPT Realtime, Vapi, Retell.
- Taivuta nimiä ja lyhenteitä suomen sääntöjen mukaan: Omnialla, Omnia Voicessa, Lunalle, Twilion, MCP:llä, API:lla, CRM:ään, PBX:ään.
- Käytä suomalaista numero- ja valuuttamuotoa: 0,08 $, 9 $/kk, 1 000, 17 %. Jätä väli numeron ja yksikön väliin.
- Säilytä tekniset lyhenteet ja nimet ennallaan: MCP, SIP, PBX, STT, LLM, TTS, CRM, API, IVR, SDK, OAuth. Selitä lyhenne tai sen merkitys ensimaininnalla, jos sitä ei voi olettaa lukijalle tutuksi ja tieto auttaa ymmärtämään asian.
- CTA:t ovat lyhyitä ja verbivetoisia: “Aloita ilmaiseksi”, “Katso hinnat”, “Ota yhteyttä myyntiin”, “Lue opas”.
- Tietosuoja- ja sopimustekstissä käytä täsmällisiä GDPR-termejä: henkilötiedot, rekisterinpitäjä, henkilötietojen käsittelijä, käsittelyperuste, suostumus ja henkilötietojen käsittelysopimus (DPA). Säilytä nimettyjen sopimusasiakirjojen viralliset nimet.
