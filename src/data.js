// ============================================================
// data.js — Mock data for the Railway Operations Dashboard
// ============================================================

const TRAINS = [
  { id: 'TN001', number: '12301', name: 'Howrah Rajdhani', type: 'Rajdhani', from: 'New Delhi', to: 'Howrah', dep: '16:55', eta: '09:55', status: 'on-time', delay: 0, speed: 130, progress: 68, platform: 3 },
  { id: 'TN002', number: '12951', name: 'Mumbai Rajdhani', type: 'Rajdhani', from: 'New Delhi', to: 'Mumbai Central', dep: '16:00', eta: '08:15', status: 'on-time', delay: 0, speed: 125, progress: 45, platform: 1 },
  { id: 'TN003', number: '22691', name: 'Rajdhani Express', type: 'Rajdhani', from: 'New Delhi', to: 'Bengaluru', dep: '20:30', eta: '05:30', status: 'delayed', delay: 24, speed: 95, progress: 22, platform: 7 },
  { id: 'TN004', number: '12002', name: 'Shatabdi Express', type: 'Shatabdi', from: 'New Delhi', to: 'Bhopal', dep: '06:00', eta: '13:25', status: 'on-time', delay: 0, speed: 140, progress: 91, platform: 5 },
  { id: 'TN005', number: '12259', name: 'Duronto Express', type: 'Duronto', from: 'Sealdah', to: 'New Delhi', dep: '20:05', eta: '10:05', status: 'delayed', delay: 45, speed: 80, progress: 55, platform: 9 },
  { id: 'TN006', number: '12909', name: 'Garib Rath', type: 'Express', from: 'Mumbai', to: 'New Delhi', dep: '15:45', eta: '07:10', status: 'on-time', delay: 0, speed: 110, progress: 73, platform: 2 },
  { id: 'TN007', number: '14003', name: 'Madhur Express', type: 'Mail', from: 'New Delhi', to: 'Lucknow', dep: '22:10', eta: '07:45', status: 'on-time', delay: 0, speed: 90, progress: 30, platform: 11 },
  { id: 'TN008', number: '11077', name: 'Jhelum Express', type: 'Express', from: 'Jammu', to: 'Pune', dep: '07:30', eta: '10:50', status: 'delayed', delay: 15, speed: 85, progress: 62, platform: 4 },
  { id: 'TN009', number: '12243', name: 'Coimbatore Express', type: 'Express', from: 'Chennai', to: 'Coimbatore', dep: '23:00', eta: '08:30', status: 'on-time', delay: 0, speed: 100, progress: 15, platform: 6 },
  { id: 'TN010', number: '16381', name: 'GS Express', type: 'Passenger', from: 'Mumbai', to: 'Kanniyakumari', dep: '11:40', eta: '21:30', status: 'maintenance', delay: 0, speed: 0, progress: 0, platform: 8 },
  { id: 'TN011', number: '12071', name: 'Janshatabdi', type: 'Shatabdi', from: 'Dadar', to: 'Madgaon', dep: '05:20', eta: '11:20', status: 'on-time', delay: 0, speed: 105, progress: 88, platform: 2 },
  { id: 'TN012', number: '12028', name: 'Chennai Shatabdi', type: 'Shatabdi', from: 'New Delhi', to: 'Bhopal', dep: '06:15', eta: '14:00', status: 'cancelled', delay: 0, speed: 0, progress: 0, platform: 10 },
];

const STATIONS = [
  { code: 'NDLS', name: 'New Delhi Railway Station', city: 'New Delhi', zone: 'Northern', platforms: 16, dailyTrains: 400, dailyPassengers: 350000, rating: 4.2 },
  { code: 'CSTM', name: 'Chhatrapati Shivaji Terminus', city: 'Mumbai', zone: 'Central', platforms: 18, dailyTrains: 320, dailyPassengers: 280000, rating: 4.5 },
  { code: 'HWH', name: 'Howrah Junction', city: 'Kolkata', zone: 'Eastern', platforms: 23, dailyTrains: 350, dailyPassengers: 300000, rating: 4.0 },
  { code: 'MAS', name: 'Chennai Central', city: 'Chennai', zone: 'Southern', platforms: 17, dailyTrains: 220, dailyPassengers: 180000, rating: 4.1 },
  { code: 'SC', name: 'Secunderabad Junction', city: 'Hyderabad', zone: 'South Central', platforms: 10, dailyTrains: 160, dailyPassengers: 130000, rating: 3.9 },
  { code: 'BCT', name: 'Mumbai Central', city: 'Mumbai', zone: 'Western', platforms: 8, dailyTrains: 140, dailyPassengers: 90000, rating: 4.3 },
  { code: 'LKO', name: 'Lucknow Charbagh', city: 'Lucknow', zone: 'Northern', platforms: 9, dailyTrains: 90, dailyPassengers: 75000, rating: 3.8 },
  { code: 'BRC', name: 'Vadodara Junction', city: 'Vadodara', zone: 'Western', platforms: 7, dailyTrains: 110, dailyPassengers: 85000, rating: 4.0 },
  { code: 'JP', name: 'Jaipur Junction', city: 'Jaipur', zone: 'North Western', platforms: 6, dailyTrains: 80, dailyPassengers: 60000, rating: 4.2 },
  { code: 'BPL', name: 'Bhopal Junction', city: 'Bhopal', zone: 'West Central', platforms: 5, dailyTrains: 70, dailyPassengers: 55000, rating: 3.9 },
  { code: 'ADI', name: 'Ahmedabad Junction', city: 'Ahmedabad', zone: 'Western', platforms: 12, dailyTrains: 150, dailyPassengers: 120000, rating: 4.1 },
  { code: 'PNBE', name: 'Patna Junction', city: 'Patna', zone: 'Eastern', platforms: 10, dailyTrains: 100, dailyPassengers: 80000, rating: 3.7 },
];

const DEPARTURES = [
  { time: '10:05', destination: 'Mumbai Central', trainNum: '12951', platform: 1, status: 'on-time' },
  { time: '10:30', destination: 'Howrah', trainNum: '12305', platform: 5, status: 'on-time' },
  { time: '10:55', destination: 'Chennai Central', trainNum: '12621', platform: 3, status: 'delayed', delay: 15 },
  { time: '11:20', destination: 'Bengaluru', trainNum: '12691', platform: 7, status: 'on-time' },
  { time: '11:45', destination: 'Lucknow', trainNum: '14001', platform: 11, status: 'on-time' },
  { time: '12:00', destination: 'Ahmedabad', trainNum: '12009', platform: 2, status: 'on-time' },
];

const ALERTS = [
  {
    type: 'critical',
    icon: 'warning',
    title: 'Signal Failure — Nagpur Section',
    desc: 'Signal equipment failure detected on track NG-47 between Nagpur and Wardha. Emergency crew dispatched. Estimated repair time: 90 minutes.',
    time: '09:42',
    train: '#12287 Duronto',
    age: '4 min ago'
  },
  {
    type: 'warning',
    icon: 'delay',
    title: 'Train #22691 Rajdhani Delayed 24 min',
    desc: 'New Delhi–Bengaluru Rajdhani running 24 minutes behind schedule due to unscheduled halt at Bhusawal due to livestock on track.',
    time: '09:18',
    train: '#22691 Rajdhani',
    age: '28 min ago'
  },
  {
    type: 'warning',
    icon: 'delay',
    title: 'Train #12259 Duronto Delayed 45 min',
    desc: 'Sealdah–New Delhi Duronto Express delayed 45 minutes due to fog operations near Kanpur. ATC speed restrictions in effect.',
    time: '08:55',
    train: '#12259 Duronto',
    age: '51 min ago'
  },
  {
    type: 'info',
    icon: 'info',
    title: 'Platform 10 Maintenance — New Delhi',
    desc: 'Platform 10 at New Delhi station undergoing routine maintenance checks. All trains rerouted to platforms 9 and 11.',
    time: '08:30',
    train: 'NDLS',
    age: '1h 16m ago'
  },
  {
    type: 'success',
    icon: 'check',
    title: 'Track Upgrade Completed — Mumbai–Pune',
    desc: 'High-speed track upgrade between Lonavala and Pune Junction successfully completed. Speed limit increased to 160 km/h.',
    time: '07:15',
    train: 'MR Section',
    age: '2h 31m ago'
  },
];

const HOURLY_THROUGHPUT = {
  today:  [1200, 3400, 5800, 9200, 12400, 15600, 18200, 16800, 14200, 12600, 10800, 8200],
  avg:    [1000, 2800, 5200, 8600, 11800, 14200, 16800, 15200, 13000, 11400, 9600,  7400],
  labels: ['06', '07', '08', '09', '10', '11', '12', '13', '14', '15', '16', '17'],
};

const FLEET_STATUS = [
  { label: 'Operational', count: 46, pct: 96, color: '#22d3a0' },
  { label: 'Delayed', count: 2, pct: 4, color: '#fb923c' },
];

const DELAY_DISTRIBUTION = [
  { label: 'Signal/Track Issues', pct: 38, color: '#4d8fff' },
  { label: 'Weather', pct: 26, color: '#fb923c' },
  { label: 'Technical', pct: 20, color: '#a78bfa' },
  { label: 'Other', pct: 16, color: '#22d3a0' },
];

const MONTHLY_REVENUE = [182, 195, 210, 198, 220, 235, 228, 242, 255, 248, 267, 284];
const PUNCTUALITY_TREND = [88, 90, 86, 89, 91, 93, 92, 94, 91, 95, 94, 96, 94, 93, 95, 97, 95, 94, 96, 94, 93, 94, 95, 93, 94, 95, 97, 96, 94, 94];

const ROUTES_PERFORMANCE = [
  { name: 'New Delhi → Mumbai', punctuality: 96, load: 94 },
  { name: 'New Delhi → Howrah', punctuality: 93, load: 89 },
  { name: 'Mumbai → Chennai', punctuality: 89, load: 82 },
  { name: 'Chennai → Bengaluru', punctuality: 85, load: 91 },
  { name: 'Delhi → Jaipur', punctuality: 98, load: 76 },
  { name: 'Mumbai → Ahmedabad', punctuality: 92, load: 88 },
];

const SCHEDULE_DATA = [
  // day: 0=Mon, 6=Sun
  { day: 0, trainNum: '12301', name: 'Howrah Rajdhani', time: '16:55', type: 'express' },
  { day: 0, trainNum: '12002', name: 'Shatabdi Exp', time: '06:00', type: 'mail' },
  { day: 0, trainNum: '14003', name: 'Madhur Exp', time: '22:10', type: 'passenger' },
  { day: 1, trainNum: '12951', name: 'Mumbai Rajdhani', time: '16:00', type: 'express' },
  { day: 1, trainNum: '12028', name: 'Chennai Shatabdi', time: '06:15', type: 'mail' },
  { day: 1, trainNum: '11077', name: 'Jhelum Express', time: '07:30', type: 'passenger' },
  { day: 2, trainNum: '22691', name: 'Rajdhani Exp', time: '20:30', type: 'express' },
  { day: 2, trainNum: '12071', name: 'Janshatabdi', time: '05:20', type: 'mail' },
  { day: 2, trainNum: '12909', name: 'Garib Rath', time: '15:45', type: 'passenger' },
  { day: 3, trainNum: '12301', name: 'Howrah Rajdhani', time: '16:55', type: 'express' },
  { day: 3, trainNum: '12002', name: 'Shatabdi Exp', time: '06:00', type: 'mail' },
  { day: 3, trainNum: '16381', name: 'GS Express', time: '11:40', type: 'passenger' },
  { day: 4, trainNum: '12259', name: 'Duronto Exp', time: '20:05', type: 'express' },
  { day: 4, trainNum: '12243', name: 'Coimbatore Exp', time: '23:00', type: 'mail' },
  { day: 4, trainNum: '14003', name: 'Madhur Express', time: '22:10', type: 'passenger' },
  { day: 5, trainNum: '12951', name: 'Mumbai Rajdhani', time: '16:00', type: 'express' },
  { day: 5, trainNum: '12028', name: 'Chennai Shatabdi', time: '06:15', type: 'mail' },
  { day: 5, trainNum: '12909', name: 'Garib Rath', time: '15:45', type: 'passenger' },
  { day: 6, trainNum: '22691', name: 'Rajdhani Exp', time: '20:30', type: 'express' },
  { day: 6, trainNum: '12071', name: 'Janshatabdi', time: '05:20', type: 'mail' },
  { day: 6, trainNum: '11077', name: 'Jhelum Exp', time: '07:30', type: 'passenger' },
];

const TIMELINE_TRAINS = [
  { number: '12301', name: 'Howrah Rajdhani', events: [{ start: 5, end: 9.5, status: 'on-time', route: 'NDLS→HWH', stops: 'ALD, MGS, DHN' }] },
  { number: '12951', name: 'Mumbai Rajdhani', events: [{ start: 3, end: 7.5, status: 'on-time', route: 'NDLS→BCT', stops: 'RTM, BRC' }] },
  { number: '22691', name: 'Rajdhani Exp', events: [{ start: 0, end: 4, status: 'delayed', route: 'NDLS→SBC', stops: 'BPL, BSB, SC' }] },
  { number: '12002', name: 'Shatabdi Exp', events: [{ start: 6, end: 9, status: 'on-time', route: 'NDLS→BPL', stops: 'AGC, JHS' }] },
  { number: '12259', name: 'Duronto Exp', events: [{ start: 2, end: 6.5, status: 'delayed', route: 'SDAH→NDLS', stops: 'Non-stop' }] },
  { number: '12909', name: 'Garib Rath', events: [{ start: 4.5, end: 8, status: 'on-time', route: 'MMCT→NDLS', stops: 'BRC, RTM' }] },
  { number: '14003', name: 'Madhur Exp', events: [{ start: 1, end: 4, status: 'on-time', route: 'NDLS→LKO', stops: 'MB, HRI' }, { start: 7, end: 9.5, status: 'maintenance', route: 'Depot', stops: '—' }] },
  { number: '11077', name: 'Jhelum Exp', events: [{ start: 3.5, end: 5, status: 'on-time', route: 'JAT→PUNE', stops: 'UMB, ASR' }, { start: 5, end: 8.5, status: 'on-time', route: '→PUNE cont.', stops: 'NDL, KNW' }] },
  { number: '12243', name: 'Coimbatore Exp', events: [{ start: 0.5, end: 3.5, status: 'cancelled', route: 'MAS→CBE', stops: 'GUV, SA' }] },
  { number: '12028', name: 'Shatabdi Exp', events: [{ start: 6, end: 9.5, status: 'on-time', route: 'NDLS→BPL', stops: 'AGC, JHS' }] },
];
