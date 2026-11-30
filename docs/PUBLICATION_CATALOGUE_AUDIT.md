# Complete publication catalogue audit

Updated 30 November 2026. This is an internal editorial and technical audit, not
a claim that every supplied publication has been independently verified.

## Import and source fidelity

- Source: `Scientific_Publication_Catalogue_Web_Updated.docx`.
- Imported exactly **59** numbered entries: **50 original research**, **2 reviews**,
  **2 preprints**, and **5 outreach**. The scientific catalogue contains 54.
- No thesis was imported: the source mentions one but supplies no numbered entry.
- Read `word/document.xml` and `word/_rels/document.xml.rels` directly. All 59
  actual hyperlink destinations are preserved, not replaced by visible labels,
  title searches, redirect landing pages, or generic publisher homepages.
- Canonical records live only in `src/content/catalogue-data.ts`, checked against
  `CatalogueRecord`. Homepage, Research, Publications and Outreach reuse them.
- Preserved all 35 existing stable IDs by matching DOI or normalized title.
  New entries use source-number IDs. No duplicate DOIs, IDs or slugs were found.
- Retained 38 available DOI identifiers; 21 records have no DOI. Some DOI links
  come from the previous supplied 35-record bibliography. Per-record provenance
  is recorded in `publication-catalogue-manifest.json`. Missing DOIs remain absent.
- Original titles, authors and English editorial summaries are preserved.
  The single exception is entry 54's final sentence about its editorial status,
  moved to this internal audit/manifest instead of an article description:
  “This entry is retained as a preprint in the catalogue because a final
  peer-reviewed publication has not been verified.” The public preprint badge
  communicates its publication type. Both summary hashes are retained.
- Spanish summaries are available for all 59 records; original Spanish research
  and outreach titles are not presented as official English translations.
- The source does not encode italic text in these title/summary runs. The renderer
  applies semantic italics to identified scientific species names and preserves
  Greek symbols and chemical nomenclature as text.
- Category assignments come from each record, not the potentially abbreviated
  category index. Papers outside the four areas remain unassigned and visible
  when no area filter is selected. Computational does not automatically mean AI.
- Homepage's existing 30+ peer-reviewed-publication claim is unchanged; the source
  classification remains provisional pending author confirmation.

## Source records requiring author review

The source explicitly marks these records as editorial drafts or incomplete
bibliographic verification. They remain in the catalogue with their summaries.
These notes are not displayed as article descriptions.

| Source no. | Title | Source verification note |
| --- | --- | --- |
| 16 | QSAR Studies, Molecular Docking, Molecular Dynamics, Synthesis, and Biological Evaluation of Novel Quinolinone-Based Thiosemicarbazones against Mycobacterium tuberculosis | Editorial draft based on supplied catalogue and scientific context; verify against official abstract before publication. |
| 18 | Unveiling the structure-reactivity relationship involved in the reaction mechanism of the HCl-catalyzed alkyl t-butyl ethers thermal decomposition. A computational study | Editorial draft based on supplied catalogue and scientific context; verify against official abstract before publication. |
| 21 | Molecular docking and molecular dynamics studies of sars-cov-2 inhibitors: Crocin, digitoxigenin, beta-eudesmol and favipiravir: Comparative study | Editorial draft based on supplied catalogue and scientific context; verify against official abstract before publication. |
| 33 | Sulfonylation of Five-Membered Aromatic Heterocycles Compounds through Nucleophilic Aromatic Substitution: Concerted or Stepwise Mechanism? | Editorial draft based on supplied catalogue and scientific context; verify against official abstract before publication. |
| 34 | Comparative study of the nucleophilic attack step in the proteases catalytic activity: A theoretical study | Editorial draft based on supplied catalogue and scientific context; verify against official abstract before publication. |
| 35 | Molecular modeling of four Dermaseptin-related peptides of the gliding tree frog Agalychnis spurrelli | Editorial draft based on supplied catalogue and scientific context; verify against official abstract before publication. |
| 36 | Modelamiento molecular de la dermaseptina SP2 extraída de Agalychnis spurrelli | Editorial draft based on supplied catalogue and scientific context; verify against official abstract before publication. |
| 37 | On the Reaction Mechanism of the 3, 4-Dimethoxybenzaldehyde Formation from 1-(3′, 4′-Dimethoxyphenyl) Propene | Editorial draft based on supplied catalogue and scientific context; verify against official abstract before publication. |
| 38 | Computational modeling of the interaction of silver nanoparticles with the lipid layer of the skin | Editorial draft based on supplied catalogue and scientific context; verify against official abstract before publication. |
| 39 | Estudio computacional de RMN del acetaminofén y sus precursores químicos | Editorial draft based on supplied catalogue and scientific context; verify against official abstract before publication. |
| 40 | Modelación molecular de la interacción del paracetamol y el 4-aminofenol con las enzimas Ciclooxigenasa 1 y 2 | Editorial draft based on supplied catalogue and scientific context; verify against official abstract before publication. |
| 41 | Computational study of vicarious nucleophilic substitution reactions | Editorial draft based on supplied catalogue and scientific context; verify against official abstract before publication. |
| 42 | Caracterización de los productos intermedios en la ruta sintética del acetaminofén. | Editorial draft based on supplied catalogue and scientific context; verify against official abstract before publication. |
| 44 | Theoretical characterization of the mechanism of Alder-ene reactions | Editorial draft based on supplied catalogue and scientific context; verify against official abstract before publication. |
| 47 | Caracterización por espectrofotometría infrarroja de los productos intermedios en la ruta sintética de ibuprofeno | Editorial draft based on supplied catalogue and scientific context; verify against official abstract before publication. |
| 48 | Determinación Computacional de la Afinidad y Eficiencia de Enlace de Antinflamatorios No Esteroideos Inhibidores de la Ciclooxigenasa-2 | Editorial draft based on supplied catalogue and scientific context; verify against official abstract before publication. |
| 49 | Modelamiento molecular de la interacción de ibuprofeno con las enzimas Ciclooxigenasa 1, 2 y el Citocromo P450 2C9 | Editorial draft based on supplied catalogue and scientific context; verify against official abstract before publication. |
| 50 | Estudio Teórico de Reacciones Alder-eno | Editorial draft based on supplied catalogue and scientific context; verify against official abstract before publication. |
| 51 | The Role of Organic Small Molecules in Pain Management | Editorial draft based on supplied catalogue and scientific context; verify against official abstract before publication. |
| 54 | Synthesis and Computational Modeling of the Interaction between Silver Nanoparticles and Trans-Anethole | Editorial draft based on supplied catalogue and scientific context; verify against official abstract before publication. |
| 56 | Diseño racional de medicamentos | Existing editorial summary retained; source link preserved. Confirm exact issue metadata before publication. |
| 57 | Caracterización computacional de péptidos antimicrobianos extraídos de anfibios ecuatorianos | Existing editorial summary retained; source link preserved. Confirm exact issue metadata before publication. |

Additional reconciliation points, left unchanged rather than guessed:

- **7:** source spells S. A. Shepherd as “Sheppard”; reconcile against the official
  article author list before production.
- **11:** source gives Yates, L.R.; earlier supplied bibliography gives L.R.L.
  Source wording is retained pending author-list review.
- **16:** supplied year is 2022; the DOI points to a 2023 journal issue. This may
  reflect online versus issue publication dates and needs a consistent policy.
- **21:** source venue is “AMG Transcend Association”, which appears to identify
  a publisher. Confirm the journal name. The supplied institutional record remains.
- **44:** original source URL uses HTTP. It is preserved without silently changing
  protocol; confirm a supported HTTPS alternative before replacing it.
- **54:** source classifies this as a preprint and links to a Scopus record, not
  an official SSRN full-text page. Card says “View source record”; no SSRN URL
  or peer-review status was fabricated.
- **56–57:** author strings “Olmedo, L.M.; Hoyos, M.S.S.C.” and issue metadata need
  confirmation. Do not silently expand names or infer page numbers. These unusual
  author strings are preserved and not incorrectly highlighted as Sebastian.

## External-link check

Checked **82** outgoing source/DOI actions. **51** returned
2xx, **31** could not be verified, and **0** returned
a confirmed missing-resource status (404/410). A 403, TLS/network failure or timeout
is not proof of a broken article. All supplied URLs remain intact. Publisher
identity-provider redirect URLs and transient query codes are not stored here.
The five Nuestra Ciencia PDF URLs all returned HTTP 200.

Unverified actions (full machine-readable results are in the adjacent link audit):

| Source no. | Supplied or DOI URL | Result |
| --- | --- | --- |
| 2 | [Original destination](https://doi.org/10.1021/acs.joc.6c00800) | HTTP 403 |
| 7 | [Original destination](https://doi.org/10.1002/anie.202422185) | HTTP 403 |
| 10 | [Original destination](https://doi.org/10.1128/spectrum.03339-23) | HTTP 403 |
| 13 | [Original destination](https://doi.org/10.1021/acs.jcim.2c01367) | HTTP 403 |
| 15 | [Original destination](https://infoanalitica-puce.edu.ec/index.php/infoanalitica/en/article/view/237) | fetch failed |
| 18 | [Original destination](https://onlinelibrary.wiley.com/doi/full/10.1002/qua.26915) | HTTP 403 |
| 19 | [Original destination](https://doi.org/10.1021/acsomega.1c04149) | HTTP 403 |
| 22 | [Original destination](https://www.sciencedirect.com/science/article/pii/S2210271X21000591) | HTTP 403 |
| 25 | [Original destination](https://www.scielo.cl/scielo.php?lng=en&nrm=iso&pid=S0717-97072021000305291&script=sci_arttext) | HTTP 403 |
| 29 | [Original destination](https://www.sciencedirect.com/science/article/abs/pii/S2210271X21001559) | HTTP 403 |
| 30 | [Original destination](https://doi.org/10.1002/jcc.26501) | HTTP 403 |
| 31 | [Original destination](https://www.sciencedirect.com/science/article/abs/pii/S2210271X20303091) | HTTP 403 |
| 33 | [Original destination](https://chemistry-europe.onlinelibrary.wiley.com/doi/full/10.1002/slct.202000656) | HTTP 403 |
| 34 | [Original destination](https://www.tandfonline.com/doi/abs/10.1080/00268976.2019.1705412) | HTTP 403 |
| 36 | [Original destination](https://www.infoanalitica-puce.edu.ec/index.php/infoanalitica/en/article/view/95) | fetch failed |
| 38 | [Original destination](https://onlinelibrary.wiley.com/doi/10.1155/2018/4927017) | HTTP 403 |
| 39 | [Original destination](https://infoanalitica-puce.edu.ec/index.php/infoanalitica/en/article/view/75) | fetch failed |
| 40 | [Original destination](https://remcb-puce.edu.ec/remcb/en/article/view/546) | fetch failed |
| 42 | [Original destination](https://infoanalitica-puce.edu.ec/index.php/infoanalitica/en/article/view/57) | fetch failed |
| 47 | [Original destination](https://infoanalitica-puce.edu.ec/index.php/infoanalitica/en/article/view/18) | fetch failed |
| 48 | [Original destination](https://remcb-puce.edu.ec/remcb/en/article/view/260) | fetch failed |
| 49 | [Original destination](https://remcb-puce.edu.ec/remcb/en/article/view/248) | fetch failed |
| 50 | [Original destination](https://rte.espol.edu.ec/index.php/tecnologica/en/article/view/100) | The operation was aborted due to timeout |
| 54 | [Original destination](https://www.scopus.com/pages/publications/85166339546) | HTTP 403 |
| 18 | [Original destination](https://doi.org/10.1002/qua.26915) | HTTP 403 |
| 25 | [Original destination](https://doi.org/10.4067/S0717-97072021000305291) | HTTP 403 |
| 32 | [Original destination](https://doi.org/10.4067/S0717-97072020000204804) | HTTP 403 |
| 33 | [Original destination](https://doi.org/10.1002/slct.202000656) | HTTP 403 |
| 34 | [Original destination](https://doi.org/10.1080/00268976.2019.1705412) | HTTP 403 |
| 38 | [Original destination](https://doi.org/10.1155/2018/4927017) | HTTP 403 |
| 8 | [Original destination](https://doi.org/10.3390/ijms252312649) | The operation was aborted due to timeout |

## Functional changes and validation

Publications supports title/author/keyword search, multi-area filtering, year and
publication-type filters, newest/oldest sorting, result counts and clearing all
filters. Outreach is separate at `/outreach`, linked from About and Publications,
with magazine issue, source page where supplied, topic tags and original PDFs.
Research links pass `?area=` to initialize the corresponding catalogue filter.
No runtime external API is used for catalogue display.

The branch is based on `feature/website-architecture-redesign` (draft PR #2),
which remains unmerged. The new changes will be reviewed in a separate draft PR.
No production, DNS, Resend, Turnstile, Vercel settings, contact API, CV binaries,
main navigation or homepage credential count were changed.

The local Next.js optimized build and TypeScript passed. All **22 automated
tests** passed, including source counts, type separation, source-link equality,
English-summary hashes, optional DOI validation, retained featured IDs, combined
filters, author highlighting, outreach issue/page metadata, legacy redirects
and the 11 unchanged contact-security tests. Browser/HTTP Preview checks will be
recorded in the draft PR. Production requires author review and explicit approval.
