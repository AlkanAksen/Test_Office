# Office Desk kit - real-world reference data (audit 2026-11-20)

Sizes are W x H x D mm (W = width across the front, H = height, D = depth front to back). Ours = ref/office/MEASURED.txt
(includes props on the item). Source codes: DS = datasheet / spec sheet / manual, MFR = maker page, STD = published
standard, RES = reseller listing, EST = class estimate (no single product found). Dev = our / real, worst axis.
Drawings / CAD links are geometry reference only, never shipped.

## Summary

Items checked: 36. Sources: DS/MFR/STD 16 (DS 7, MFR 7, STD 2), RES 12, EST 8.

### Flagged items

| id | ours W x H x D | real W x H x D | suggested scale {x, y, z} | reason |
|---|---|---|---|---|
| bookshelf | 800 x 1800 x 300 | 800 x 2020 x 280 | {1.00, 1.12, 0.93} | H -11% vs IKEA BILLY 202 cm (an 1800 class bookcase also exists, optional) |
| projector | 304 x 100 x 255 | 302 x 82 x 237 | {0.99, 0.82, 0.93} | body 22% too tall for a portable 3LCD office projector |
| desk_speakerphone | 280 x 30 x 280 | 240 x 77 x 240 | {0.86, 2.57, 0.86} | disc far too thin and a bit too wide vs Konftel 300 |
| document_scanner | 430 x 132 x 310 | 485 x 118 x 280 (long side along x) | {1.13, 0.89, 0.90} | Epson V600 mapped with its 485 depth on our x; all axes 11-13% off |
| stapler | 154 x 45 x 40 (lying along x) | 188 x 61 x 43 | {1.22, 1.36, 1.08} | short and low vs a full-strip desk stapler (half-strip class 140-160 long would fit x only) |
| hole_punch | 150 x 60 x 117 | 107 x 137 x 100 (listing, lever up?) | {0.71, 2.28, 0.85} | LOW CONFIDENCE: listings disagree (98 x 109 x 121 too); our lever-down height 60 is low for any 2-hole 30-sheet punch |
| tape_dispenser | 160 x 120 x 60 | 163 x 70 x 70 | {1.02, 0.58, 1.17} | body + roll 71% too tall vs Scotch C38 |
| desk_calculator | 110 x 24 x 170 | 103 x 29 x 147 | {0.94, 1.21, 0.86} | 16% too long, 17% too thin vs Casio MS-80B |
| desk_fan | 312 x 456 x 220 | 356 x 465 x 295 | {1.14, 1.02, 1.34} | base too shallow, head narrow vs a 12 in table fan (Lasko D12225) |

## Main table

| id | Reference product | Real W x H x D (mm) | Ours (mm) | Dev (worst axis %) | Drawings / CAD / 3D model refs | Src |
|---|---|---|---|---|---|---|
| office_desk | EN 527-1 work desk, 1600 x 800 top at 740 (e.g. IKEA BEKANT 160 x 80) | 1600 x 740 x 800 | 1600 x 740 x 800 | 0% | IKEA product pages carry assembly-drawing PDFs (dimensions) | STD |
| office_chair | Herman Miller Aeron size B | 719-772 x 933-1045 x 699-719 | 654 x 1041 x 682 | W -9% | Herman Miller free 3D models (DWG/RFA/SKP/OBJ) on hermanmiller.com, licence: HM terms, for planning use | MFR |
| filing_cabinet | Bisley BS4E 4-drawer filing cabinet | 470 x 1321 x 622 | 470 x 1320 x 631 | +1% | Bisley publishes product drawings/BIM on bisley.com (not checked) | RES |
| bookshelf | IKEA BILLY 80 x 28 x 202 | 800 x 2020 x 280 | 800 x 1800 x 300 | H -11% | IKEA assembly instructions PDF (dimensioned) | MFR |
| whiteboard | Nobo Impression Pro steel mobile whiteboard 1200 x 900 | 1371 x 1788 x 600 | 1280 x 1820 x 600 | W -7% | none found | MFR |
| cork_board | not found as one product: easel-mounted 900 x 600 cork board | 900 x 900-1700 x 300-500 (EST class) | 900 x 900 x 300 | within class | none | EST |
| standing_desk | FlexiSpot E7, 140 x 70 top, height 580-1230 | 1400 x 580-1230 x 700 | 1400 x 1113 x 700 | 0% (set at ~1100) | FlexiSpot manual PDF has frame drawings | MFR |
| waste_bin | Rubbermaid FG295600 7 gal deskside (rectangular) | 262 x 381 x 368 | 300 x 411 x 300 (round) | shape differs; round 20-30 l bins are 280-320 dia x 350-420 (EST) | none | RES |
| coat_rack | Safco 4256 family coat rack | 419 dia x 1848 | 462 x 1819 x 424 | W +10% (hooks) | none | RES |
| water_cooler | Oasis Mirage floor bottled cooler (19 l bottle) | 310 x ~1000 base (+ bottle ~1450 total) x 330 | 320 x 1530 x 355 | D +8% | none | RES |
| office_monitor | Dell P2422H 24 in, with stand | 538 x 496 (lowest ~346) x 180 | 547 x 458 x 180 | H -8% | Dell support pages carry dimension drawings | DS |
| office_keyboard | Logitech MK270 keyboard + mouse | keyboard 441 x 18 x 149, mouse 60 x 39 x 99 | 579 x 30 x 135 (both) | D -9% | Logitech datasheet PDF | DS |
| desk_phone | Cisco IP Phone 8841 (excl. foot stand) | 257 x 229 (panel) x 40; on stand ~257 x ~150 x ~200 (EST) | 234 x 106 x 274 | W -9% (tilted on stand) | Cisco datasheet c78-731638 | DS |
| laser_printer | Brother HL-L6210DW mono laser | 373 x 289 x 388 | 400 x 310 x 365 | W +7% | Brother support site has dimension drawings | DS |
| desk_lamp | IKEA FORSA work lamp | base 150 dia, H 350, shade 120 (posable) | 349 x 393 x 180 | H +12% (posable arm, not flagged) | IKEA assembly PDF | MFR |
| paper_shredder | Fellowes Powershred 79Ci | 382 x 542 x 264 | 370 x 534 x 270 | W -3% | none | RES |
| projector | Epson EB-W51 | 302 x 82 x 237 | 304 x 100 x 255 | H +22% | Epson datasheet PDF | DS |
| desk_speakerphone | Konftel 300IP | 240 x 77 x 240 | 280 x 30 x 280 | H -61% | Konftel datasheet PDF (provu.co.uk) | RES |
| document_scanner | Epson Perfection V600 (W 280 x D 485 x H 118) | 485 x 118 x 280 mapped to our axes | 430 x 132 x 310 | H +12% | Epson support specs page | DS |
| stapler | Swingline 747 Classic full-strip | 188 long x 61 x 43 | 154 x 45 x 40 | H -26% | Cooper Hewitt object record (photos) | RES |
| hole_punch | Leitz 5008 NeXXt 2-hole 30 sheets (80 mm centres, ISO 838) | 107 x 137 x 100 (RES, disputed) | 150 x 60 x 117 | H -56% (low confidence) | none | RES |
| tape_dispenser | Scotch C38 desktop dispenser | 163 x 70 x 70 | 160 x 120 x 60 | H +71% | none | MFR |
| scissors | Fiskars 8 in office scissors | 203 x ~12 x ~80 | 217 x 14 x 112 | D +40% (finger loops spread; small item, not flagged) | none | EST |
| pen_cup | generic mesh pen cup | 80-90 dia x 95-100 (+ pens) | 100 x 201 x 88 (with pens) | within class | none | EST |
| sticky_notes | 3M Post-it 654 pad 76 x 76 | 76 x 76 pads | 4 pads, 188 x 30 x 184 | 0% per pad | none | MFR |
| paper_ream | ISO 216 A4, 500 sheets 80 g/m2 | 210 x 50 x 297 | 277 x 54 x 335 (ream + loose sheet) | 0% for the ream | ISO 216 | STD |
| ring_binder | A4 lever-arch file 75 mm spine (Leitz 1010 class) | 75 x 318 x 285 | 72 x 320 x 290 | +2% | none | EST |
| clipboard | A4 clipboard | 230 x ~20 x 320-340 | 230 x 22 x 320 | 0% | none | EST |
| desk_calculator | Casio MS-80B | 103 x 29 x 147 | 110 x 24 x 170 | D +16% | Casio user manual (spec page) | DS |
| rubber_stamp | handle stamp + ink pad (pad 110 x 70 class) | pad ~110 x 15 x 70, stamp ~60 dia x 100 | 199 x 136 x 70 | within class | none | EST |
| paper_clips | 28 mm paper clips in a magnetic dispenser | clip 28-33 x 8; dispenser ~70 dia x 70 | 100 x 24 x 99 | dispenser shallow, small item | none | EST |
| coffee_machine | Mr. Coffee 12-cup Switch drip brewer | 218 x 343 x 328 | 240 x 360 x 310 | W +10% | none | RES |
| office_mug | standard 11 oz ceramic mug | 82 dia x 95 (+ handle ~120 wide) | 121 x 95 x 81 | 0% | none | RES |
| potted_plant | floor plant in 10 l pot | pot ~260 dia x 220, plant 600-700 | 401 x 651 x 406 | within class | none | EST |
| desk_fan | Lasko D12225 12 in oscillating table fan | 356 x 465 x 295 | 312 x 456 x 220 | D -25% | none | RES |
| vending_snack | AMS 39 5-wide snack machine | 991 x 1829 x 889 | 900 x 1800 x 806 | W -9% | Betson / Capital Vending spec PDF | RES |

## Sources

- https://en.wikipedia.org/wiki/Desk (EN 527 desk heights)
- https://www.ikea.com/gb/en/p/-10508932 (BILLY 80 x 28 x 202)
- https://www.hermanmiller.com/en_gb/products/seating/office-chairs/aeron-chairs/specs/
- https://www.hermanmiller.com/resources/3d-models-and-planning-tools/product-models/individual/aeron-chair-b-size-armless
- https://www.staples.co.uk/office-furniture/office-storage/steel-filing-cabinets/bisley-1321mm-goose-grey-4-drawer-flush-fronted-filing-cabinet-bs4egy/
- https://www.noboeurope.com/en-ax/products/visual-communication-viscom/mobile-boards/nobo-steel-magnetic-mobile-whiteboard-1200x900mm/
- https://www.flexispot.com/spine-care-center/flexispot-e7-vs-flexispot-e7-pro-which-standing-desk-is-right-for-you
- https://www.staples.com/rubbermaid-indoor-trash-can-gray-plastic-7-gal-fg295600gray/product_RCP295600GY
- https://www.ontimesupplies.com/saf4256bl-family-coat-rack-4-garments-165w-x-165d-x-7275h-black.html
- https://www.liquidline.co.uk/water-dispensers/bottled-water-coolers/oasis-mirage-floorstanding-bottle-water-cooler/
- https://ik.imagekit.io/pimberly/65707b38e31f5a94719d7ba0/47b1c925/6708ee545f549d0012a9b1fe/product-pdf (Dell P2422H)
- https://www.logitech.com:443/content/dam/logitech/en/business/pdf/mk270-wireless-combo-data-sheet.pdf
- https://bxin.cisco.com/c/en/us/products/collateral/collaboration-endpoints/unified-ip-phone-8800-series/datasheet-c78-731638.pdf
- https://store.brother.co.uk/catalogs/brotheruk/devices/laser/hl/hll6210dw
- https://www.ikea.com/gb/en/p/forsa-work-lamp-white-50444429/
- https://www.winc.com.au/main-catalogue-productdetail/fellowes-powershred-79ci-cross-cut-shredder/86544881
- https://cdn.shopify.com/s/files/1/0281/0744/0225/files/eb-w51.eb-w51-datasheet.pdf
- https://www.onedirect.co.uk/konftel/konftel-300ip
- https://support.epson-europe.com/onlineguides/en/perfv600/html/specs_2.htm
- https://www.ontimesupplies.com/swi74701-747-classic-full-strip-stapler-20-sheet-capacity-black.html
- https://portal.aspensolutions.co.uk/catalog/product/view/id/7566905 (Leitz 5008)
- https://www.3m.com/3M/en_US/p/d/v000451438/ (Scotch C38)
- https://manuall.co.uk/casio-ms-80b-calculator/
- https://en.wikipedia.org/wiki/ISO_216
- https://www.target.com/p/-/A-91863923 (Mr. Coffee 12-cup)
- https://www.staples.com/lasko-12-oscillating-table-fan-3-speed-white-d12225/product_24687877
- https://www.betson.com/vending-products/snack-machine/
