
import { PortfolioStats, Scenario, ScenarioType, MarketingVideo, Branch, ComparisonLink } from './types';

// --- NEW DATA FOR REVENUE LEAKAGE DASHBOARD ---
export const PORTFOLIO_STATS: PortfolioStats = {
    id: 'mathwaa-portfolio',
    name: 'Mathwaa Portfolio',
    properties: [
        {
            id: 'p1',
            name: 'Mathwaa 1: King Faisal',
            totalUnits: 48,
            vacantUnits: 4,
            avgAnnualRent: 38400,
            type: 'Residential',
            manualMonthlyLeakage: 13500,
            vacantUnitDetails: [
                { id: '01-014', price: 3200, type: 'Medium Bedroom' },
                { id: '01-010', price: 3900, type: 'Internal Master' },
                { id: '01-019', price: 3200, type: 'Medium Bedroom' },
                { id: '01-007', price: 3200, type: 'Medium Bedroom' }
            ]
        },
        {
            id: 'p2',
            name: 'Mathwaa 2: Al Arid',
            totalUnits: 4,
            vacantUnits: 3,
            avgAnnualRent: 38400,
            type: 'Residential',
            manualMonthlyLeakage: 9600,
            vacantUnitDetails: [
                { id: '02-038', price: 4300, type: 'Internal Master' },
                { id: '02-040', price: 2800, type: 'Small Bedroom' },
                { id: '02-038-B', price: 2500, type: 'Shared Room' }
            ]
        },
        {
            id: 'p3',
            name: 'Mathwaa 3: Al Arid',
            totalUnits: 4,
            vacantUnits: 1,
            avgAnnualRent: 38400,
            type: 'Residential',
            manualMonthlyLeakage: 3200,
            vacantUnitDetails: [
                { id: '03-044', price: 3200, type: 'Medium Bedroom' }
            ]
        },
        {
            id: 'p4',
            name: 'Mathwaa 4: Al Arid',
            totalUnits: 3,
            vacantUnits: 1,
            avgAnnualRent: 38400,
            type: 'Residential',
            manualMonthlyLeakage: 3000,
            vacantUnitDetails: [
                { id: '04-047-B', price: 3000, type: 'Shared Room' }
            ]
        },
        {
            id: 'p5',
            name: 'Mathwaa 5: Al Arid',
            totalUnits: 8,
            vacantUnits: 1,
            avgAnnualRent: 38400,
            type: 'Residential',
            manualMonthlyLeakage: 3600,
            vacantUnitDetails: [
                { id: '05-052', price: 3600, type: 'Internal Master' }
            ]
        },
        {
            id: 'p6',
            name: 'Mathwaa 6: Al Arid',
            totalUnits: 5,
            vacantUnits: 2,
            avgAnnualRent: 38400,
            type: 'Residential',
            manualMonthlyLeakage: 6500,
            vacantUnitDetails: [
                { id: '06-055', price: 2900, type: 'Medium Bedroom' },
                { id: '06-058', price: 3600, type: 'Internal Master' }
            ]
        },
        {
            id: 'p7',
            name: 'Mathwaa 7: Al Arid',
            totalUnits: 4,
            vacantUnits: 1,
            avgAnnualRent: 38400,
            type: 'Residential',
            manualMonthlyLeakage: 4000,
            vacantUnitDetails: [
                { id: '07-063', price: 4000, type: 'Studio' }
            ]
        },
        {
            id: 'p8',
            name: 'Mathwaa 8: Al Arid',
            totalUnits: 5,
            vacantUnits: 0,
            avgAnnualRent: 34800,
            type: 'Residential',
            manualMonthlyLeakage: 0,
            vacantUnitDetails: []
        },
        {
            id: 'p9',
            name: 'Mathwaa 9: Al Arid',
            totalUnits: 2,
            vacantUnits: 1,
            avgAnnualRent: 46800,
            type: 'Residential',
            manualMonthlyLeakage: 3900,
            vacantUnitDetails: [
                { id: '09-069', price: 3900, type: 'External Master' }
            ]
        },
        {
            id: 'p10',
            name: 'Mathwaa 10: Al Arid',
            totalUnits: 4,
            vacantUnits: 2,
            avgAnnualRent: 38400,
            type: 'Residential',
            manualMonthlyLeakage: 7100,
            vacantUnitDetails: [
                { id: '10-072', price: 3200, type: 'Big Bedroom' },
                { id: '10-070', price: 3900, type: 'Internal Master' }
            ]
        },
        {
            id: 'p11',
            name: 'Mathwaa 11: Al Arid',
            totalUnits: 1,
            vacantUnits: 0,
            avgAnnualRent: 96000,
            type: 'Residential',
            manualMonthlyLeakage: 0,
            vacantUnitDetails: []
        },
        {
            id: 'p13',
            name: 'Mathwaa 13: Al Aqiq',
            totalUnits: 36,
            vacantUnits: 7,
            avgAnnualRent: 84000,
            type: 'Residential',
            manualMonthlyLeakage: 46900,
            vacantUnitDetails: [
                { id: '13-1008', price: 7000, type: 'Suite - 1BR' },
                { id: '13-1016', price: 7200, type: 'Suite - 1BR' },
                { id: '13-1009', price: 6700, type: 'Studio' },
                { id: '13-1035', price: 6700, type: 'Small Studio' },
                { id: '13-1024', price: 5600, type: 'Small Studio' },
                { id: '13-1034', price: 6700, type: 'Studio' },
                { id: '13-1014', price: 7000, type: 'Studio with Balcony' }
            ]
        },
        {
            id: 'p14',
            name: 'Mathwaa 14: Al Malqa',
            totalUnits: 5,
            vacantUnits: 1,
            avgAnnualRent: 48000,
            type: 'Residential',
            manualMonthlyLeakage: 4000,
            vacantUnitDetails: [
                { id: '14-076', price: 4000, type: 'Internal Master' }
            ]
        },
        {
            id: 'p15',
            name: 'Mathwaa 15: Al Yasmin',
            totalUnits: 5,
            vacantUnits: 1,
            avgAnnualRent: 42000,
            type: 'Residential',
            manualMonthlyLeakage: 3500,
            vacantUnitDetails: [
                { id: '15-083', price: 3500, type: 'Big Bedroom' }
            ]
        },
        {
            id: 'p16',
            name: 'Mathwaa 16: Al Yasmin',
            totalUnits: 4,
            vacantUnits: 0,
            avgAnnualRent: 42000,
            type: 'Residential',
            manualMonthlyLeakage: 0,
            vacantUnitDetails: []
        },
        {
            id: 'p17',
            name: 'Mathwaa 17: Al Yasmin',
            totalUnits: 5,
            vacantUnits: 2,
            avgAnnualRent: 45600,
            type: 'Residential',
            manualMonthlyLeakage: 8300,
            vacantUnitDetails: [
                { id: '17-090', price: 4500, type: 'Internal Master' },
                { id: '17-092', price: 3800, type: 'Medium Bedroom' }
            ]
        },
        {
            id: 'p18',
            name: 'Mathwaa 18: Al Sulaimaniyah',
            totalUnits: 4,
            vacantUnits: 1,
            avgAnnualRent: 48000,
            type: 'Residential',
            manualMonthlyLeakage: 3750,
            vacantUnitDetails: [
                { id: '18-095', price: 3750, type: 'Medium Bedroom' }
            ]
        },
        {
            id: 'p19',
            name: 'Mathwaa 19: Al Zahrah',
            totalUnits: 3,
            vacantUnits: 0,
            avgAnnualRent: 30000,
            type: 'Residential',
            manualMonthlyLeakage: 0,
            vacantUnitDetails: []
        },
        {
            id: 'p20',
            name: 'Mathwaa 20: Al Zahrah',
            totalUnits: 4,
            vacantUnits: 4,
            avgAnnualRent: 36000,
            type: 'Residential',
            manualMonthlyLeakage: 11700,
            vacantUnitDetails: [
                { id: '20-100', price: 2700, type: 'Internal Small Master' },
                { id: '20-101', price: 3000, type: 'Internal Master' },
                { id: '20-102', price: 3000, type: 'Internal Master' },
                { id: '20-103', price: 3000, type: 'External Master' }
            ]
        },
        {
            id: 'p21',
            name: 'Mathwaa 21: Al Zahrah',
            totalUnits: 5,
            vacantUnits: 0,
            avgAnnualRent: 38400,
            type: 'Residential',
            manualMonthlyLeakage: 0,
            vacantUnitDetails: []
        },
        {
            id: 'p23',
            name: 'Mathwaa 23: Al Yarmouk',
            totalUnits: 4,
            vacantUnits: 0,
            avgAnnualRent: 42000,
            type: 'Residential',
            manualMonthlyLeakage: 0,
            vacantUnitDetails: []
        },
        {
            id: 'p24',
            name: 'Mathwaa 24: Al Yarmouk',
            totalUnits: 3,
            vacantUnits: 1,
            avgAnnualRent: 42000,
            type: 'Residential',
            manualMonthlyLeakage: 4500,
            vacantUnitDetails: [
                { id: '24-120', price: 4500, type: 'External Super Master' }
            ]
        },
        {
            id: 'p25',
            name: 'Mathwaa 25: Al Yarmouk',
            totalUnits: 3,
            vacantUnits: 1,
            avgAnnualRent: 42000,
            type: 'Residential',
            manualMonthlyLeakage: 3500,
            vacantUnitDetails: [
                { id: '25-124', price: 3500, type: 'Big Bedroom' }
            ]
        },
        {
            id: 'p26',
            name: 'Mathwaa 26: Al Narjis',
            totalUnits: 4,
            vacantUnits: 1,
            avgAnnualRent: 52800,
            type: 'Residential',
            manualMonthlyLeakage: 4400,
            vacantUnitDetails: [
                { id: '26-131', price: 4400, type: 'Internal Master' }
            ]
        },
        {
            id: 'p27',
            name: 'Mathwaa 27: Al Malqa',
            totalUnits: 4,
            vacantUnits: 0,
            avgAnnualRent: 54000,
            type: 'Residential',
            manualMonthlyLeakage: 0,
            vacantUnitDetails: []
        },
        {
            id: 'p28',
            name: 'Mathwaa 28: Al Narjis',
            totalUnits: 7,
            vacantUnits: 2,
            avgAnnualRent: 42000,
            type: 'Residential',
            manualMonthlyLeakage: 7800,
            vacantUnitDetails: [
                { id: '28-139', price: 3900, type: 'External Super Master' },
                { id: '28-138', price: 3900, type: 'Big Super Master' }
            ]
        },
        {
            id: 'p29',
            name: 'Mathwaa 29: Al Nada',
            totalUnits: 4,
            vacantUnits: 2,
            avgAnnualRent: 48000,
            type: 'Residential',
            manualMonthlyLeakage: 7900,
            vacantUnitDetails: [
                { id: '29-136', price: 3950, type: 'Medium Bedroom' },
                { id: '29-135', price: 3950, type: 'Medium Bedroom' }
            ]
        },
        {
            id: 'p30',
            name: 'Mathwaa 30: Al Arid',
            totalUnits: 3,
            vacantUnits: 1,
            avgAnnualRent: 42000,
            type: 'Residential',
            manualMonthlyLeakage: 3500,
            vacantUnitDetails: [
                { id: '30-147', price: 3500, type: 'Medium Bedroom' }
            ]
        },
        {
            id: 'p31',
            name: 'Mathwaa 31: Al Salam',
            totalUnits: 12,
            vacantUnits: 3,
            avgAnnualRent: 42000,
            type: 'Residential',
            manualMonthlyLeakage: 10700,
            vacantUnitDetails: [
                { id: '31-166', price: 3200, type: 'Medium Bedroom' },
                { id: '31-171', price: 3700, type: 'Internal Small Master' },
                { id: '31-170', price: 3800, type: 'Internal Master' }
            ]
        },
        {
            id: 'p32',
            name: 'Mathwaa 32: Al Qayrawan',
            totalUnits: 5,
            vacantUnits: 2,
            avgAnnualRent: 54000,
            type: 'Residential',
            manualMonthlyLeakage: 8200,
            vacantUnitDetails: [
                { id: '32-149', price: 4500, type: 'External Master' },
                { id: '32-152', price: 3700, type: 'Medium Bedroom' }
            ]
        },
        {
            id: 'p33',
            name: 'Mathwaa 33: Al Olaya',
            totalUnits: 26,
            vacantUnits: 6,
            avgAnnualRent: 72000,
            type: 'Residential',
            manualMonthlyLeakage: 34330,
            vacantUnitDetails: [
                { id: '33-012', price: 5610, type: 'Suite - 1BR' },
                { id: '33-025', price: 5520, type: 'Studio with Balcony' },
                { id: '33-023', price: 5350, type: 'Studio with Balcony' },
                { id: '33-005', price: 6140, type: 'Studio with Balcony' },
                { id: '33-022', price: 5790, type: 'Studio with Balcony' },
                { id: '33-021', price: 5920, type: 'Studio with Balcony' }
            ]
        },
        {
            id: 'p34',
            name: 'Mathwaa 34: Al Malqa',
            totalUnits: 4,
            vacantUnits: 0,
            avgAnnualRent: 36000,
            type: 'Residential',
            manualMonthlyLeakage: 0,
            vacantUnitDetails: []
        },
        {
            id: 'p37',
            name: 'Mathwaa 37: Al Arid',
            totalUnits: 5,
            vacantUnits: 0,
            avgAnnualRent: 42000,
            type: 'Residential',
            manualMonthlyLeakage: 0,
            vacantUnitDetails: []
        },
        {
            id: 'p38',
            name: 'Mathwaa 38: Al Sulaimaniyah',
            totalUnits: 38,
            vacantUnits: 10,
            avgAnnualRent: 69600,
            type: 'Residential',
            manualMonthlyLeakage: 59050,
            vacantUnitDetails: [
                { id: '38-223', price: 5838, type: 'Studio with Balcony' },
                { id: '38-208', price: 5959, type: 'Studio with Yard' },
                { id: '38-220', price: 5569, type: 'Studio with Balcony' },
                { id: '38-236', price: 5838, type: 'Studio with Balcony' },
                { id: '38-237', price: 5759, type: 'Studio with Balcony' },
                { id: '38-229', price: 5959, type: 'Studio with Balcony' },
                { id: '38-216', price: 5905, type: 'Studio with Balcony' },
                { id: '38-205', price: 5842, type: 'Studio with Yard' },
                { id: '38-221', price: 6150, type: 'Studio with Balcony' },
                { id: '38-206', price: 6231, type: 'Studio with Yard' }
            ]
        },
        {
            id: 'p39',
            name: 'Mathwaa 39: Al Nakheel',
            totalUnits: 4,
            vacantUnits: 2,
            avgAnnualRent: 54000,
            type: 'Residential',
            manualMonthlyLeakage: 8000,
            vacantUnitDetails: [
                { id: '39-173', price: 4000, type: 'Medium Bedroom' },
                { id: '39-174', price: 4000, type: 'Medium Bedroom' }
            ]
        },
        {
            id: 'p40',
            name: 'Mathwaa 40: Al Wadi',
            totalUnits: 3,
            vacantUnits: 1,
            avgAnnualRent: 54000,
            type: 'Residential',
            manualMonthlyLeakage: 4500,
            vacantUnitDetails: [
                { id: '40-184', price: 4500, type: 'External Master' }
            ]
        },
        {
            id: 'p42',
            name: 'Mathwaa 42: Al Arid',
            totalUnits: 63,
            vacantUnits: 12,
            avgAnnualRent: 24000,
            type: 'Residential',
            manualMonthlyLeakage: 29300,
            vacantUnitDetails: [
                { id: '42-138-A', price: 1900, type: 'Shared Room' },
                { id: '42-053-B', price: 1850, type: 'Shared Room' },
                { id: '42-052', price: 3200, type: 'Medium Bedroom' },
                { id: '42-051', price: 3200, type: 'Medium Bedroom' },
                { id: '42-050', price: 3900, type: 'Internal Master' },
                { id: '42-049', price: 3900, type: 'External Master' },
                { id: '42-138-B', price: 1900, type: 'Shared Room' },
                { id: '42-141-B', price: 1900, type: 'Medium Bedroom' },
                { id: '42-140-B', price: 1900, type: 'Shared Room' },
                { id: '42-140-A', price: 1900, type: 'Shared Room' },
                { id: '42-141-A', price: 1900, type: 'Medium Bedroom' },
                { id: '42-055-B', price: 1850, type: 'Shared Room' }
            ]
        },
        {
            id: 'p43',
            name: 'Mathwaa 43: Al Ta\'awun',
            totalUnits: 20,
            vacantUnits: 1,
            avgAnnualRent: 120000,
            type: 'Residential',
            manualMonthlyLeakage: 13500,
            vacantUnitDetails: [
                { id: '43-002', price: 13500, type: 'Suite - 1BR' }
            ]
        },
        {
            id: 'p44',
            name: 'Mathwaa 44: Al Yasmin',
            totalUnits: 2,
            vacantUnits: 1,
            avgAnnualRent: 39600,
            type: 'Residential',
            manualMonthlyLeakage: 3300,
            vacantUnitDetails: [
                { id: '48-022', price: 3300, type: 'Medium Bedroom' }
            ]
        },
        {
            id: 'p49',
            name: 'Mathwaa 49: Al Narjis',
            totalUnits: 5,
            vacantUnits: 0,
            avgAnnualRent: 38400,
            type: 'Residential',
            manualMonthlyLeakage: 0,
            vacantUnitDetails: []
        },
        {
            id: 'p50',
            name: 'Mathwaa 50: Al Narjis',
            totalUnits: 5,
            vacantUnits: 2,
            avgAnnualRent: 38400,
            type: 'Residential',
            manualMonthlyLeakage: 6800,
            vacantUnitDetails: [
                { id: '50-005', price: 2900, type: 'Shared Room' },
                { id: '50-002', price: 3900, type: 'External Master' }
            ]
        },
        {
            id: 'p51',
            name: 'Mathwaa 51: Al Narjis',
            totalUnits: 10,
            vacantUnits: 10,
            avgAnnualRent: 72000,
            type: 'Residential',
            manualMonthlyLeakage: 59200,
            vacantUnitDetails: [
                { id: '51-230', price: 9500, type: '2BR Apartment' },
                { id: '51-223', price: 4000, type: 'Medium Bedroom' },
                { id: '51-222', price: 5000, type: 'Medium Bedroom' },
                { id: '51-221', price: 6500, type: 'Internal Master' },
                { id: '51-202', price: 6300, type: 'Studio' },
                { id: '51-214', price: 4000, type: 'Medium Bedroom' },
                { id: '51-213', price: 5800, type: 'Medium Bedroom' },
                { id: '51-212', price: 6300, type: 'Internal Master' },
                { id: '51-211', price: 5500, type: 'External Master' },
                { id: '51-201', price: 6300, type: 'Studio' }
            ]
        },
        {
            id: 'p52',
            name: 'Mathwaa 52: Al Murooj',
            totalUnits: 32,
            vacantUnits: 0,
            avgAnnualRent: 30000,
            type: 'Residential',
            manualMonthlyLeakage: 0,
            vacantUnitDetails: []
        },
        {
            id: 'p53',
            name: 'Mathwaa 53: Al Murooj',
            totalUnits: 32,
            vacantUnits: 0,
            avgAnnualRent: 31200,
            type: 'Residential',
            manualMonthlyLeakage: 0,
            vacantUnitDetails: []
        }
    ]
};

// --- LEGACY CONSTANTS PRESERVED BELOW ---

export const SCENARIOS: Scenario[] = [
  {
    id: 'study_a',
    type: ScenarioType.LONG_TERM,
    name: 'Study A: Apartments',
    color: '#2A5B64',
    description: 'Analysis for 7 units comprising 6 One-Bedroom and 1 Two-Bedroom apartments (Section D). Prices reflect annual leasing rates based on monthly operation. Management Fee set at 15%.',
    financials: {
        worst: { revenue: 485520, mabaatShare: 485520 * 0.15, netIncome: 485520 * 0.85, roi: 9.8 },
        base: { revenue: 543900, mabaatShare: 543900 * 0.15, netIncome: 543900 * 0.85, roi: 11.0 },
        best: { revenue: 602196, mabaatShare: 602196 * 0.15, netIncome: 602196 * 0.85, roi: 12.2 }
    },
    propertyValue: 4200000,
    unitCount: 7,
    unitLabel: 'Units',
    occupancyDurationLabel: 'Annual Leasing',
    unitMix: [
        { name: '1 Bedroom Apartment', count: 6, avgPrice: 77700, priceRange: { min: 69360, avg: 77700, max: 86028 } },
        { name: '2 Bedroom Apartment', count: 1, avgPrice: 77700, priceRange: { min: 69360, avg: 77700, max: 86028 } }
    ],
  },
  {
    id: 'study_b',
    type: ScenarioType.LONG_TERM,
    name: 'Study B: Co-living Plus',
    color: '#C98B8B',
    description: 'Enhanced Co-living model.',
    financials: {
        worst: { revenue: 2102400, mabaatShare: 2102400 * 0.15, netIncome: 2102400 * 0.85, roi: 11.7 },
        base: { revenue: 2221200, mabaatShare: 2221200 * 0.15, netIncome: 2221200 * 0.85, roi: 12.3 },
        best: { revenue: 2379600, mabaatShare: 2379600 * 0.15, netIncome: 2379600 * 0.85, roi: 13.2 }
    },
    propertyValue: 15300000,
    unitCount: 57,
    unitLabel: 'Rooms',
    occupancyDurationLabel: 'Annual Contracts',
    unitMix: [
        { name: 'Master Room', count: 33, avgPrice: 42000, priceRange: { min: 38400, avg: 42000, max: 46800 } },
        { name: 'Single Room', count: 24, avgPrice: 34800, priceRange: { min: 34800, avg: 34800, max: 34800 } }
    ],
  }
];

export const MARKETING_VIDEOS: MarketingVideo[] = [
    { id: 'v1', title: 'Community Overview', thumbnailUrl: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=800&q=80', videoUrl: '#' },
    { id: 'v2', title: 'Townhouse Interior', thumbnailUrl: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=800&q=80', videoUrl: '#' }
];

export const COMPARISON_LINKS: Record<string, ComparisonLink[]> = {
  study_a: [],
  study_b: []
};

export const MABAAT_SHARE_PERCENTAGE = 0.15;
export const BRANCHES: Branch[] = [];
