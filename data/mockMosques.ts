// Mock data for mosques with donation history

export interface Mosque {
    id: string;
    name: string;
    location: string;
    lastDonation: Date;
    totalDonations: number;
    urgencyLevel: 'urgent' | 'moderate' | 'recent';
    gallonsNeeded: number;
}

export interface UserDonation {
    id: string;
    mosqueId: string;
    mosqueName: string;
    gallons: number;
    date: Date;
}

// Calculate urgency based on days since last donation
function calculateUrgency(lastDonation: Date): 'urgent' | 'moderate' | 'recent' {
    const daysSince = Math.floor((Date.now() - lastDonation.getTime()) / (1000 * 60 * 60 * 24));
    if (daysSince > 7) return 'urgent';
    if (daysSince > 3) return 'moderate';
    return 'recent';
}

// Mock mosques data
export const mockMosques: Mosque[] = [
    {
        id: '1',
        name: 'مسجد السلطان قابوس الأكبر',
        location: 'مسقط، بوشر',
        lastDonation: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000), // 10 days ago
        totalDonations: 245,
        urgencyLevel: 'urgent',
        gallonsNeeded: 50,
    },
    {
        id: '2',
        name: 'مسجد الزلفى',
        location: 'مسقط، الخوير',
        lastDonation: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000), // 5 days ago
        totalDonations: 89,
        urgencyLevel: 'moderate',
        gallonsNeeded: 20,
    },
    {
        id: '3',
        name: 'مسجد الإمام الشافعي',
        location: 'مسقط، روي',
        lastDonation: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000), // 2 days ago
        totalDonations: 156,
        urgencyLevel: 'recent',
        gallonsNeeded: 10,
    },
    {
        id: '4',
        name: 'مسجد الأنوار',
        location: 'مسقط، القرم',
        lastDonation: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000), // 8 days ago
        totalDonations: 67,
        urgencyLevel: 'urgent',
        gallonsNeeded: 30,
    },
    {
        id: '5',
        name: 'مسجد التوبة',
        location: 'مسقط، الموالح',
        lastDonation: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000), // 4 days ago
        totalDonations: 112,
        urgencyLevel: 'moderate',
        gallonsNeeded: 15,
    },
];

// Mock user donations history
export const mockUserDonations: UserDonation[] = [
    {
        id: '1',
        mosqueId: '1',
        mosqueName: 'مسجد السلطان قابوس الأكبر',
        gallons: 5,
        date: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000), // 14 days ago
    },
    {
        id: '2',
        mosqueId: '3',
        mosqueName: 'مسجد الإمام الشافعي',
        gallons: 3,
        date: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000), // 7 days ago
    },
];

// Helper function to format relative time in Arabic
export function getRelativeTime(date: Date): string {
    const daysSince = Math.floor((Date.now() - date.getTime()) / (1000 * 60 * 60 * 24));

    if (daysSince === 0) return 'اليوم';
    if (daysSince === 1) return 'أمس';
    if (daysSince < 7) return `منذ ${daysSince} أيام`;
    if (daysSince < 30) {
        const weeks = Math.floor(daysSince / 7);
        return weeks === 1 ? 'منذ أسبوع' : `منذ ${weeks} أسابيع`;
    }
    const months = Math.floor(daysSince / 30);
    return months === 1 ? 'منذ شهر' : `منذ ${months} أشهر`;
}

// Get urgency color
export function getUrgencyColor(level: 'urgent' | 'moderate' | 'recent'): string {
    switch (level) {
        case 'urgent': return '#E53935'; // Red
        case 'moderate': return '#FB8C00'; // Orange
        case 'recent': return '#43A047'; // Green
    }
}

// Get urgency label in Arabic
export function getUrgencyLabel(level: 'urgent' | 'moderate' | 'recent'): string {
    switch (level) {
        case 'urgent': return 'عاجل';
        case 'moderate': return 'متوسط';
        case 'recent': return 'حديث';
    }
}

// Total impact stats
export const impactStats = {
    totalGallonsDonated: 1250,
    mosquesHelped: 42,
    userTotalDonations: 8,
};
