export type HistoricalEraId =
  | 'all'
  | 'antiquity'
  | 'classical-sacred'
  | 'medieval-feudal';

export interface AncientHeritageSite {
  id: string;
  name: string;
  eraId: Exclude<HistoricalEraId, 'all'>;
  eraLabel: string;
  datedPeriod: string;
  typology: string;
  district: string;
  stratumDepth: string;
  protectionTier: string;
  iconId: string;
  artifactIconId: string;
  artifactLabel: string;
  historicalOverview: string;
  smartCityIntegration: string;
}

export const HISTORICAL_ERAS: { id: HistoricalEraId; label: string }[] = [
  { id: 'all', label: 'All Historical Eras' },
  { id: 'antiquity', label: 'Antiquity & Bronze Age' },
  { id: 'classical-sacred', label: 'Classical & Sacred Sites' },
  { id: 'medieval-feudal', label: 'Medieval & Vernacular' },
];

export const ANCIENT_HERITAGE_SITES: AncientHeritageSite[] = [
  {
    id: 'acropolis-civic-forum',
    name: 'Civic Forum & Doric Colonnade',
    eraId: 'antiquity',
    eraLabel: 'Greco-Roman Antiquity',
    datedPeriod: 'c. 480 BCE – 120 CE',
    typology: 'Columnar Temple & Agora',
    district: 'Old Quarter · Sector 01',
    stratumDepth: 'Stratum III · −4.8 m',
    protectionTier: 'Grade I Buffer Zone',
    iconId: 'classical-building',
    artifactIconId: 'amphora',
    artifactLabel: 'Painted Attic Amphora',
    historicalOverview:
      'Constructed atop a limestone acropolis terrace with fluted Doric columns and carved entablature, serving for centuries as the city’s civic treasury, council hall, and legal archive.',
    smartCityIntegration:
      'Subsurface metro tunnels are routed 28 m clear of foundation footings, while structural strain gauges monitor marble vibration in real time.',
  },
  {
    id: 'grand-amphitheater-ruins',
    name: 'Imperial Flavian Amphitheater',
    eraId: 'antiquity',
    eraLabel: 'Roman Antiquity',
    datedPeriod: 'c. 70 – 217 CE',
    typology: 'Elliptical Stone Arena',
    district: 'Arena Precinct · Sector 02',
    stratumDepth: 'Stratum II · −3.2 m',
    protectionTier: 'UNESCO Core Monument',
    iconId: 'stadium',
    artifactIconId: 'scroll',
    artifactLabel: 'Municipal Games Decree',
    historicalOverview:
      'An elliptical travertine and brick-faced concrete arena engineered with vaulted radial Vomitoria corridors and subterranean hypogeum chambers beneath the timbered floor.',
    smartCityIntegration:
      'Pedestrian-only solar micro-mobility plaza with automated microclimate humidity sensors protecting ancient lime mortar joints.',
  },
  {
    id: 'megalithic-monolith-plaza',
    name: 'Carved Basalt Monolith Precinct',
    eraId: 'antiquity',
    eraLabel: 'Prehistoric Megalithic',
    datedPeriod: 'c. 1100 – 1500 CE',
    typology: 'Monolithic Ceremonial Quarry',
    district: 'Coastal Ridge · Sector 07',
    stratumDepth: 'Surface Datum · +0.0 m',
    protectionTier: 'Protected Cultural Landscape',
    iconId: 'moyai',
    artifactIconId: 'amphora',
    artifactLabel: 'Ceremonial Basalt Vessel',
    historicalOverview:
      'Hand-carved volcanic tuff statues erected on raised ahu stone platforms aligned with solstice horizons, commemorating ancestral lineages and celestial navigation traditions.',
    smartCityIntegration:
      'Zero-excavation coastal boardwalk and remote LiDAR erosion tracking prevent foot-traffic wear along the tuff perimeter.',
  },
  {
    id: 'neolithic-roundhouse-settlement',
    name: 'Pre-Urban Roundhouse & Timber Village',
    eraId: 'antiquity',
    eraLabel: 'Late Neolithic / Iron Age',
    datedPeriod: 'c. 1400 – 400 BCE',
    typology: 'Thatch & Wattle Dwelling Cluster',
    district: 'Riverbend Terrace · Sector 05',
    stratumDepth: 'Stratum IV · −6.4 m',
    protectionTier: 'Archaeological Reserve',
    iconId: 'hut',
    artifactIconId: 'amphora',
    artifactLabel: 'Corded Ware Storage Urn',
    historicalOverview:
      'Circular post-hole foundations, sunken hearths, and reconstructed thatched roofs revealing early agrarian granaries and riverside pottery kilns prior to stone urbanization.',
    smartCityIntegration:
      'Preserved inside the floodplain sponge-park greenbelt, paired with stormwater bioswales that stabilize archaeological soil moisture.',
  },
  {
    id: 'sacred-torii-grove',
    name: 'Ancient Torii Sanctuary Approach',
    eraId: 'classical-sacred',
    eraLabel: 'Classical Nara / Heian Era',
    datedPeriod: 'c. 710 – 1185 CE',
    typology: 'Timber Sanctuary Gateway',
    district: 'Cedar Grove · Sector 03',
    stratumDepth: 'Surface Datum · +1.2 m',
    protectionTier: 'Grade I Heritage Sightline',
    iconId: 'shinto-shrine',
    artifactIconId: 'scroll',
    artifactLabel: 'Engi Shrine Chronicle',
    historicalOverview:
      'Vermilion cypress post-and-lintel gateways marking the sacred transition from secular streets into ancient old-growth cedar groves maintained for over a millennium.',
    smartCityIntegration:
      'View-corridor zoning caps nearby high-rise heights so the axial mountain silhouette behind the gateway remains unobstructed.',
  },
  {
    id: 'stone-shikhara-temple',
    name: 'Carved Sandstone Shikhara Mandir',
    eraId: 'classical-sacred',
    eraLabel: 'Classical Gupta / Chola Era',
    datedPeriod: 'c. 600 – 1050 CE',
    typology: 'Stepped Stone Temple Tower',
    district: 'Temple Tank Quarter · Sector 04',
    stratumDepth: 'Stratum II · −2.1 m',
    protectionTier: 'Active Living Monument',
    iconId: 'hindu-temple',
    artifactIconId: 'scroll',
    artifactLabel: 'Copper-Plate Land Charter',
    historicalOverview:
      'Dry-fitted sandstone ashlar tiers crowned by an amalaka finial, flanked by a stepped stone water tank (kund) that historically supplied both ritual ablutions and neighborhood cooling.',
    smartCityIntegration:
      'Ancient stepwell rainwater harvesting channels were restored and connected directly into the district’s municipal greywater loop.',
  },
  {
    id: 'domed-caravanserai-mosque',
    name: 'Domed Courtyard Mosque & Minaret',
    eraId: 'classical-sacred',
    eraLabel: 'Islamic Golden Age',
    datedPeriod: 'c. 850 – 1320 CE',
    typology: 'Vaulted Dome & Geometric Courtyard',
    district: 'Bazaar Crossroads · Sector 06',
    stratumDepth: 'Stratum I · −1.4 m',
    protectionTier: 'Grade I Heritage Zone',
    iconId: 'mosque',
    artifactIconId: 'scroll',
    artifactLabel: 'Waqf Endowment Folio',
    historicalOverview:
      'Central ribbed masonry dome and calligraphic twin minarets anchoring a shaded arcade courtyard used historically by scholars, astronomers, and Silk Road merchants.',
    smartCityIntegration:
      'Passive wind-catcher shafts and historic courtyard fountain hydraulics serve as architectural blueprints for adjacent zero-energy civic buildings.',
  },
  {
    id: 'ancient-congregation-hall',
    name: 'Gabled Limestone Synagogue Hall',
    eraId: 'classical-sacred',
    eraLabel: 'Late Antiquity / Medieval',
    datedPeriod: 'c. 350 – 1280 CE',
    typology: 'Basilica-Plan Limestone Hall',
    district: 'Archival Lane · Sector 03',
    stratumDepth: 'Stratum II · −2.7 m',
    protectionTier: 'Grade II* Civic Archive',
    iconId: 'synagogue',
    artifactIconId: 'scroll',
    artifactLabel: 'Geniza Manuscript Cache',
    historicalOverview:
      'Carved limestone pediment overlooking a vaulted study hall housing centuries of liturgical manuscripts, guild ledgers, and bilingual municipal contracts.',
    smartCityIntegration:
      'Low-impact geothermal radiant loops warm the historic masonry without disturbing the sub-floor mosaic stratigraphy.',
  },
  {
    id: 'bastion-stone-citadel',
    name: 'Medieval Bastion Keep & Curtain Wall',
    eraId: 'medieval-feudal',
    eraLabel: 'High Middle Ages',
    datedPeriod: 'c. 1140 – 1450 CE',
    typology: 'Fortified Stone Citadel',
    district: 'Citadel Crown · Sector 01',
    stratumDepth: 'Stratum I · +4.0 m',
    protectionTier: 'Grade I Urban Fortress',
    iconId: 'castle',
    artifactIconId: 'scroll',
    artifactLabel: 'Royal Burgh Charter',
    historicalOverview:
      'Crenellated twin corner turrets, machicolated gatehouse, and ashlar curtain walls originally defending the river crossing and charter market below.',
    smartCityIntegration:
      'Medieval ramparts now function as an elevated greenway linking downtown transit hubs with zero vehicular intersections.',
  },
  {
    id: 'feudal-tiered-shiro',
    name: 'Moated Tiered Keep (Tenshu)',
    eraId: 'medieval-feudal',
    eraLabel: 'Azuchi–Momoyama / Edo',
    datedPeriod: 'c. 1575 – 1640 CE',
    typology: 'Multi-Tiered Timber & Stone Keep',
    district: 'Inner Moat Park · Sector 02',
    stratumDepth: 'Surface Datum · +2.5 m',
    protectionTier: 'National Treasure Precinct',
    iconId: 'japanese-castle',
    artifactIconId: 'scroll',
    artifactLabel: 'Castle Town Plan (Ezu)',
    historicalOverview:
      'Steep dry-stone ishigaki ramparts supporting plastered fire-resistant timber tiers and curved kawara-tiled gables designed to flex under seismic loads.',
    smartCityIntegration:
      'Original stone moat network doubles as emergency urban flood-retention capacity integrated into the citywide telemetry grid.',
  },
];
