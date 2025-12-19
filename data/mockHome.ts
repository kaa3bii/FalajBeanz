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
];
