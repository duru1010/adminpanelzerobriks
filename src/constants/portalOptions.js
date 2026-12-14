import {
  MapPin,
  LayoutGrid,
  IndianRupee,
  Sparkles,
  Camera,
  Shield,
  Heart,
  CheckCircle2,
  TrendingUp,
  Zap,
} from 'lucide-react';

export const STEPS = [
  {
    id: 1,
    title: 'Property Details & Location',
    subtitle: 'Enter your property type, address and floor details',
    icon: MapPin,
  },
  {
    id: 2,
    title: 'Property Configuration & Specifications',
    subtitle: 'Specify your property configuration, area, room details and furnishing status.',
    icon: LayoutGrid,
  },
  {
    id: 3,
    title: 'Pricing & Loan Builder',
    subtitle: 'Financials & EMI builder',
    icon: IndianRupee,
  },
  {
    id: 4,
    title: 'Amenities & Insights',
    subtitle:
      'Society & neighborhood • Amenities & Facilities — Select available property amenities, utilities, security features and neighborhood facilities.',
    icon: Sparkles,
  },
  {
    id: 5,
    title: 'Media & Publish',
    subtitle: 'Photos, video & go live',
    icon: Camera,
  },
];

export const LIST_ON_ZEROBRIKS_BENEFITS = [
  { title: 'Zero Brokerage', description: 'Direct deals, no middlemen', icon: Shield },
  { title: 'Genuine Interest', description: 'Connect with verified buyers & tenants', icon: Heart },
  { title: 'Verified Leads', description: 'Only genuine enquiries reach you', icon: CheckCircle2 },
  { title: 'Greater Visibility', description: 'High exposure across multiple cities', icon: TrendingUp },
  { title: 'Track & Manage', description: 'Easily manage your listing and enquiries', icon: LayoutGrid },
  { title: 'Quick & Easy Listing', description: 'List your property in just a few steps', icon: Zap },
];

export const ZEROBRIKS_STATS = [
  { value: '30K+', label: 'Active Users' },
  { value: '7K+', label: 'Properties Listed' },
  { value: '8+', label: 'Cities' },
];

export const SUB_TYPES_BY_CATEGORY = {
  Residential: ['Flat / Apartment', 'Independent House', 'Villa', 'Builder Floor', 'Studio', 'Penthouse'],
  Commercial: ['Office Space', 'Retail Shop', 'Showroom', 'Co-working Space'],
  Industrial: ['Warehouse', 'Industrial Shed', 'Factory'],
  'Land / Plot': ['Residential Plot', 'Commercial Land', 'Agricultural Land'],
};

export const AGE_OF_PROPERTY_OPTIONS = [
  'New Construction',
  'Less than 1 Year',
  '1–5 Years',
  '5–10 Years',
  '10–15 Years',
  '15–20 Years',
  'Above 20 Years',
];

export const PREFERRED_TENANT_OPTIONS = [
  'Family Only',
  'Bachelor (Male)',
  'Bachelor (Female)',
  'Working Professionals',
  'Anyone / No Preference',
  'Company Lease / Corporate Guest House',
];

export const PET_ACCOMMODATION_OPTIONS = [
  'Dogs & Cats Allowed',
  'Allowed',
  'Not Allowed',
  'Owner Approval Required',
];

export const WATER_SUPPLY_OPTIONS = [
  'Municipal Water',
  'Borewell Water',
  '24×7 Water Supply',
  'Both Municipal & Borewell',
];

export const FURNISHING_ITEMS = [
  'Modular Kitchen',
  'Wardrobes',
  'Air Conditioners (AC)',
  'Beds',
  'Sofa Set',
  'Dining Table',
  'Refrigerator',
  'Washing Machine',
  'Water Purifier (RO)',
  'Geysers',
];

export const SECURITY_OPTIONS = [
  'Gated Community',
  '24/7 Security Guard',
  'CCTV Surveillance',
  'Video Door Phone',
  'Biometric / Smart Lock',
  'Intercom Facility',
];

export const LIFESTYLE_OPTIONS = [
  'Lift / Elevator',
  'Clubhouse',
  'Swimming Pool',
  'Gymnasium',
  'Children’s Play Area',
  'Rainwater Harvesting',
  'Waste Disposal',
  'Jogging Track',
  'Visitor Parking',
];

export const PHOTO_CATEGORIES = [
  { key: 'livingRoom', label: 'Living Room', sample: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=800&q=80' },
  { key: 'masterBedroom', label: 'Master Bedroom', sample: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=800&q=80' },
  { key: 'kitchen', label: 'Kitchen', sample: 'https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=800&q=80' },
  { key: 'bathrooms', label: 'Bathrooms', sample: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=800&q=80' },
  { key: 'balconyView', label: 'Balcony View', sample: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80' },
  { key: 'exterior', label: 'Building Exterior', sample: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=800&q=80' },
  { key: 'floorPlan', label: 'Floor Plan', sample: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=800&q=80' },
];

export const INITIAL_DATA = {
  // Step 1: Property Details & Location
  listingType: 'For Sale',
  propertyCategory: 'Residential',
  propertySubType: 'Flat / Apartment',
  projectName: '',
  propertyAddress: '',
  nearLandmark: '',
  city: 'Pune',
  locality: '',
  pinCode: '',
  floorNumber: '7',
  totalFloors: '14',
  wingName: 'Tower B',

  // Step 2: Property Configuration & Specifications
  configuration: '3 BHK',
  customConfig: '',
  areaUnit: 'sq. ft.',
  carpetArea: '1250',
  builtUpArea: '1480',
  superBuiltUpArea: '1776',
  bedrooms: 3,
  bathrooms: 3,
  balconies: 2,
  servantRoom: false,
  studyRoom: true,
  poojaRoom: true,
  storeRoom: false,
  furnishingStatus: 'Semi-Furnished',
  selectedFurnishingDropdown: 'Modular Kitchen',
  furnishingItems: ['Modular Kitchen', 'Wardrobes', 'Air Conditioners (AC)', 'Water Purifier (RO)', 'Geysers'],
  propertyAge: '1–5 Years',
  availableFrom: '2026-12-15',
  entranceFacing: 'East',
  preferredTenants: ['Family Only', 'Working Professionals'],
  overlooking: ['Park / Garden', 'Swimming Pool'],
  coveredCarParking: 2,
  coveredBikeParking: 1,
  openParking: 0,
  evCharging: true,

  // Step 3: Pricing & Loan Builder
  expectedPrice: '14500000',
  priceNegotiable: true,
  maintenanceAmount: '4500',
  maintenanceFrequency: 'Monthly',
  clubMembershipIncluded: true,
  parkingChargesIncluded: true,
  loanAmount: '10000000',
  loanInterestRate: '8.5',
  loanTenureYears: '20',

  // Rent / Lease / PG
  monthlyRent: '42000',
  rentMaintenanceType: 'Extra',
  rentMaintenanceAmount: '4500',
  securityDepositAmount: '126000',
  securityDepositMonths: 3,
  lockInMonths: '6',
  noticePeriodMonths: '2',

  // Step 4: Amenities & Insights
  powerBackup: '100% Full',
  waterSupply: 'Both Municipal & Borewell',
  pipedGas: true,
  securityFeatures: ['Gated Community', '24/7 Security Guard', 'CCTV Surveillance', 'Video Door Phone'],
  lifestyleFeatures: [
    'Lift / Elevator',
    'Clubhouse',
    'Swimming Pool',
    'Gymnasium',
    'Children’s Play Area',
    'Rainwater Harvesting',
  ],
  crossVentilation: 'High',
  ambientNoise: 'Quiet Residential',
  petPolicy: ['Dogs & Cats Allowed'],
  walkMetroMins: '4',
  walkGroceryMins: '3',
  walkParkMins: '2',
  walkHospitalMins: '10',
  walkSchoolMins: '5',
  walkBankMins: '4',
  ownerPersonalNote:
    'Waking up to birdsong overlooking the central podium garden while being 4 minutes from the Metro station makes this home extraordinarily peaceful yet super connected.',

  // Step 5: Media & Publish
  photos: {},
  videoTourUrl: '',
};
