// Mock data for Falaj Home screen

export interface Banner {
    id: string;
    title: string;
    subtitle: string;
    backgroundColor: string;
    secondaryColor: string;
    image?: any;
}

export interface FilterChip {
    id: string;
    label: string;
    active?: boolean;
}

export interface Supplier {
    id: string;
    name: string;
    subtitle: string;
    distance: string;
    location: string;
    rating: number;
    reviewCount: number;
    status: 'new' | 'open' | 'closed';
    logoColor: string;
    logo?: any;
}

export interface Branch {
    id: string;
    supplierId: string;
    name: string;
    distance: string;
    location: string;
    rating: number;
    reviewCount: number;
    status: 'new' | 'open' | 'closed';
}

// Import images
const AlainLogo = require('@/assets/images/alain.png');
const WahaLogo = require('@/assets/images/waha.png');
const SpringLogo = require('@/assets/images/spring.png');
const SummerOffers = require('@/assets/images/Suumer Offers.png');

export const mockBanners: Banner[] = [
    {
        id: '1',
        title: 'حافظ على ترطيبك اليوم',
        subtitle: 'اطلب خلال 10 ثوانٍ مع فلِج',
        backgroundColor: '#90D1CA',
        secondaryColor: '#129990',
        image: SummerOffers,
    },
    {
        id: '2',
        title: 'مياه نقية لعائلتك',
        subtitle: 'توصيل سريع إلى باب منزلك',
        backgroundColor: '#129990',
        secondaryColor: '#096B68',
    },
    {
        id: '3',
        title: 'عروض حصرية',
        subtitle: 'خصم ٢٠٪ على طلبك الأول',
        backgroundColor: '#096B68',
        secondaryColor: '#90D1CA',
    },
];

export const mockFilterChips: FilterChip[] = [
    { id: '1', label: 'مفتوح الآن', active: true },
    { id: '2', label: 'المفضلة', active: false },
    { id: '3', label: 'خصومات', active: false },
    { id: '4', label: 'توصيل سريع', active: false },
    { id: '5', label: 'الأعلى تقييماً', active: false },
];

export const mockFeaturedSupplier: Supplier = {
    id: 'featured',
    name: 'العين',
    subtitle: 'مياه معدنية طبيعية',
    distance: '2 كم',
    location: 'مسقط، عمان',
    rating: 4.9,
    reviewCount: 156,
    status: 'open',
    logoColor: '#90D1CA',
    logo: AlainLogo,
};

export const mockRecentOrder = {
    id: 'recent1',
    supplierName: 'برزمان',
    itemsDescription: '2 x 5 جالون',
    logo: SpringLogo,
};

export const mockSuppliers: Supplier[] = [
    {
        id: '1',
        name: 'العين',
        subtitle: 'مياه معدنية طبيعية',
        distance: '1 كم',
        location: 'محضة، عمان',
        rating: 4.6,
        reviewCount: 38,
        status: 'new',
        logoColor: '#129990',
        logo: AlainLogo,
    },
    {
        id: '2',
        name: 'الواحة',
        subtitle: 'مياه نقية مفلترة',
        distance: '3 كم',
        location: 'البريمي، عمان',
        rating: 4.8,
        reviewCount: 33,
        status: 'closed',
        logoColor: '#096B68',
        logo: WahaLogo,
    },
    {
        id: '3',
        name: 'سبرينج',
        subtitle: 'مياه عذبة طازجة',
        distance: '2.4 كم',
        location: 'صحار، عمان',
        rating: 4.5,
        reviewCount: 12,
        status: 'new',
        logoColor: '#90D1CA',
        logo: SpringLogo,
    },
    {
        id: '4',
        name: 'العين بلس',
        subtitle: 'مياه جبلية نقية',
        distance: '5 كم',
        location: 'نزوى، عمان',
        rating: 4.7,
        reviewCount: 89,
        status: 'open',
        logoColor: '#129990',
        logo: AlainLogo,
    },
    {
        id: '5',
        name: 'الواحة جولد',
        subtitle: 'توصيل سريع',
        distance: '1.5 كم',
        location: 'مسقط، عمان',
        rating: 4.4,
        reviewCount: 67,
        status: 'open',
        logoColor: '#096B68',
        logo: WahaLogo,
    },
    {
        id: '6',
        name: 'تانوف',
        subtitle: 'مياه أفلاج عمان',
        distance: '2.8 كم',
        location: 'بهلا، عمان',
        rating: 4.9,
        reviewCount: 124,
        status: 'new',
        logoColor: '#129990',
        logo: SpringLogo,
    },
    {
        id: '7',
        name: 'صافي',
        subtitle: 'مياه صحية نقية',
        distance: '4.2 كم',
        location: 'صلالة، عمان',
        rating: 4.3,
        reviewCount: 45,
        status: 'open',
        logoColor: '#90D1CA',
        logo: WahaLogo,
    },
    {
        id: '8',
        name: 'نبع الجبل',
        subtitle: 'من قمم الجبال',
        distance: '6.1 كم',
        location: 'الجبل الأخضر، عمان',
        rating: 4.7,
        reviewCount: 78,
        status: 'new',
        logoColor: '#096B68',
        logo: AlainLogo,
    },
    {
        id: '9',
        name: 'مزون ووتر',
        subtitle: 'جودة عالمية',
        distance: '3.5 كم',
        location: 'السيب، عمان',
        rating: 4.6,
        reviewCount: 92,
        status: 'closed',
        logoColor: '#129990',
        logo: SpringLogo,
    },
    {
        id: '10',
        name: 'قطرة',
        subtitle: 'كل قطرة تحسب',
        distance: '0.8 كم',
        location: 'المعبيلة، عمان',
        rating: 4.8,
        reviewCount: 156,
        status: 'open',
        logoColor: '#90D1CA',
        logo: WahaLogo,
    },
];

// Mock branches for suppliers
export const mockBranches: Record<string, Branch[]> = {
    '1': [
        { id: '1-1', supplierId: '1', name: 'العين - محضة', distance: '1 كم', location: 'محضة، عمان', rating: 4.6, reviewCount: 38, status: 'new' },
        { id: '1-2', supplierId: '1', name: 'العين - مسقط', distance: '298 كم', location: 'مسقط، عمان', rating: 0, reviewCount: 0, status: 'closed' },
    ],
    '2': [
        { id: '2-1', supplierId: '2', name: 'الواحة - البريمي', distance: '3 كم', location: 'البريمي، عمان', rating: 4.8, reviewCount: 33, status: 'closed' },
        { id: '2-2', supplierId: '2', name: 'الواحة - صحار', distance: '45 كم', location: 'صحار، عمان', rating: 4.5, reviewCount: 21, status: 'open' },
        { id: '2-3', supplierId: '2', name: 'الواحة - نزوى', distance: '120 كم', location: 'نزوى، عمان', rating: 4.7, reviewCount: 56, status: 'new' },
    ],
    '3': [
        { id: '3-1', supplierId: '3', name: 'سبرينج - صحار', distance: '2.4 كم', location: 'صحار، عمان', rating: 4.5, reviewCount: 12, status: 'new' },
    ],
    '4': [
        { id: '4-1', supplierId: '4', name: 'العين بلس - نزوى', distance: '5 كم', location: 'نزوى، عمان', rating: 4.7, reviewCount: 89, status: 'open' },
        { id: '4-2', supplierId: '4', name: 'العين بلس - بهلا', distance: '15 كم', location: 'بهلا، عمان', rating: 4.4, reviewCount: 34, status: 'open' },
    ],
    'featured': [
        { id: 'f-1', supplierId: 'featured', name: 'العين - مسقط', distance: '2 كم', location: 'مسقط، عمان', rating: 4.9, reviewCount: 156, status: 'open' },
        { id: 'f-2', supplierId: 'featured', name: 'العين - السيب', distance: '8 كم', location: 'السيب، عمان', rating: 4.7, reviewCount: 89, status: 'new' },
    ],
};

export const branchFilterChips: FilterChip[] = [
    { id: '1', label: 'مفتوح الآن', active: false },
    { id: '2', label: 'المفضلة', active: false },
    { id: '3', label: 'خصومات كبيرة', active: false },
    { id: '4', label: 'رائج', active: false },
];

// Product images
const GallonIcon = require('@/assets/images/1Gallon_icon.png');
const Bottle1LIcon = require('@/assets/images/1L_icon.png');
const Bottle500mlIcon = require('@/assets/images/500ml_icon.png');
const Bottle250mlIcon = require('@/assets/images/250ml_icon.png');
const GlassIcon = require('@/assets/images/glassy_icon.png');
const GasIcon = require('@/assets/images/Gas_icon.png');

// Product categories and products
export interface ProductCategory {
    id: string;
    name: string;
    icon?: string;
}

export interface Product {
    id: string;
    name: string;
    description?: string;
    price: number;
    categoryId: string;
    hasStamp?: boolean;
    image?: any;
}

export const productCategories: ProductCategory[] = [
    { id: 'trending', name: 'رائج', icon: '🔥' },
    { id: 'gallons', name: 'جالونات' },
    { id: 'bottles', name: 'عبوات' },
    { id: 'cartons', name: 'كراتين' },
    { id: 'accessories', name: 'ملحقات' },
];

export const mockProducts: Product[] = [
    // Trending
    { id: 'p1', name: 'جالون ٥ لتر', description: 'الأكثر طلباً', price: 1.500, categoryId: 'trending', hasStamp: true, image: GallonIcon },
    { id: 'p2', name: 'كرتون مياه صغير', description: '٢٤ عبوة', price: 2.000, categoryId: 'trending', hasStamp: true, image: Bottle500mlIcon },
    { id: 'p3', name: 'جالون ١٠ لتر', description: 'للعائلات', price: 2.500, categoryId: 'trending', hasStamp: true, image: GallonIcon },

    // Gallons
    { id: 'p4', name: 'جالون ٥ لتر', price: 1.500, categoryId: 'gallons', hasStamp: true, image: GallonIcon },
    { id: 'p5', name: 'جالون ١٠ لتر', price: 2.500, categoryId: 'gallons', hasStamp: true, image: GallonIcon },
    { id: 'p6', name: 'جالون ٢٠ لتر', price: 4.000, categoryId: 'gallons', hasStamp: true, image: GallonIcon },
    { id: 'p7', name: 'جالون ٥ لتر (٣ قطع)', price: 4.000, categoryId: 'gallons', hasStamp: true, image: GallonIcon },
    { id: 'p8', name: 'جالون ١٠ لتر (٢ قطعة)', price: 4.500, categoryId: 'gallons', hasStamp: true, image: GallonIcon },

    // Bottles
    { id: 'p9', name: 'عبوة ٥٠٠ مل', price: 0.100, categoryId: 'bottles', image: Bottle500mlIcon },
    { id: 'p10', name: 'عبوة ١ لتر', price: 0.150, categoryId: 'bottles', image: Bottle1LIcon },
    { id: 'p11', name: 'عبوة ١.٥ لتر', price: 0.200, categoryId: 'bottles', image: Bottle1LIcon },
    { id: 'p12', name: 'عبوة ٢٥٠ مل', price: 0.080, categoryId: 'bottles', image: Bottle250mlIcon },
    { id: 'p13', name: 'عبوة زجاجية ٣٣٠ مل', price: 0.300, categoryId: 'bottles', image: GlassIcon },
    { id: 'p14', name: 'مياه غازية ٣٣٠ مل', price: 0.250, categoryId: 'bottles', image: GasIcon },

    // Cartons
    { id: 'p15', name: 'كرتون ٥٠٠ مل', description: '٢٤ عبوة', price: 2.000, categoryId: 'cartons', hasStamp: true, image: Bottle500mlIcon },
    { id: 'p16', name: 'كرتون ١ لتر', description: '١٢ عبوة', price: 1.500, categoryId: 'cartons', hasStamp: true, image: Bottle1LIcon },
    { id: 'p17', name: 'كرتون ٢٥٠ مل', description: '٢٤ عبوة', price: 1.600, categoryId: 'cartons', hasStamp: true, image: Bottle250mlIcon },
    { id: 'p18', name: 'كرتون زجاجي', description: '١٢ عبوة', price: 3.000, categoryId: 'cartons', hasStamp: true, image: GlassIcon },

    // Accessories
    { id: 'p19', name: 'مضخة يدوية', description: 'للجالونات', price: 3.000, categoryId: 'accessories' },
    { id: 'p20', name: 'حامل جالون', description: 'معدني', price: 5.000, categoryId: 'accessories' },
    { id: 'p21', name: 'موزع مياه', description: 'كهربائي', price: 25.000, categoryId: 'accessories' },
];

// Branch details
export interface BranchDetails {
    branchId: string;
    heroImage?: any;
    readyTime: string;
    openUntil: string;
    stampsCollected: number;
    stampsTotal: number;
}
