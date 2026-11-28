import { StudioCategory } from "../modules/studio/studio.types";
import { ImagePool } from "./seed.images";

export const SEED_HOSTS = [
    { name: "Nusrat Jahan", email: "nusrat.jahan@studiospace.demo" },
    { name: "Tanvir Ahmed", email: "tanvir.ahmed@studiospace.demo" },
    { name: "Farhana Rahman", email: "farhana.rahman@studiospace.demo" },
    { name: "Imran Hossain", email: "imran.hossain@studiospace.demo" },
    { name: "Sadia Karim", email: "sadia.karim@studiospace.demo" },
];

type SeedReview = [reviewer: string, rating: number, comment: string, date: string];

export interface SeedStudio {
    host: number;
    pool: ImagePool;
    imageStart: number;
    title: string;
    category: StudioCategory;
    hourlyRate: number;
    securityDeposit: number;
    maxCapacity: number;
    location: string;
    amenities: string[];
    description: string;
    reviews: SeedReview[];
}

export const SEED_STUDIOS: SeedStudio[] = [
    // ---------- Photo Studios ----------
    {
        host: 0,
        pool: "photo",
        imageStart: 0,
        title: "Gulshan Cyc Wall Studio",
        category: "Photo Studio",
        hourlyRate: 45,
        securityDeposit: 100,
        maxCapacity: 10,
        location: "Gulshan 2, Dhaka",
        amenities: ["Cyc wall", "Softbox lighting kit", "Backdrop rolls", "Makeup station", "Free Wi-Fi"],
        description:
            "A 700 sq ft white cyclorama studio with large north-facing windows, a full strobe and continuous lighting kit, and a private makeup room. Popular for fashion lookbooks, product shoots and portrait sessions.",
        reviews: [
            ["Maliha Chowdhury", 5, "The cyc wall was spotless and the lighting kit saved us from renting extra gear. Our lookbook shoot wrapped an hour early.", "2026-10-04"],
            ["Arif Hasan", 4, "Great natural light and easy loading access. The makeup room could use another mirror, but the host sorted it quickly.", "2026-09-18"],
        ],
    },
    {
        host: 0,
        pool: "photo",
        imageStart: 2,
        title: "Banani Daylight Loft",
        category: "Photo Studio",
        hourlyRate: 38,
        securityDeposit: 80,
        maxCapacity: 8,
        location: "Banani Road 11, Dhaka",
        amenities: ["Floor-to-ceiling windows", "Reflectors", "Seamless paper backdrops", "Props wardrobe", "Air conditioning"],
        description:
            "A bright 500 sq ft loft studio with floor-to-ceiling windows, a rolling rack of props and six colors of seamless paper. Ideal for lifestyle portraits, flat lays and small brand campaigns.",
        reviews: [
            ["Tasnim Akter", 5, "Soft daylight all afternoon and the props wardrobe was a pleasant surprise. Perfect for our cafe brand shoot.", "2026-10-12"],
            ["Shahriar Kabir", 5, "Clean, quiet and easy to find. Nusrat was flexible when we needed to extend by an hour.", "2026-08-29"],
        ],
    },
    {
        host: 0,
        pool: "photo",
        imageStart: 4,
        title: "Lalmatia Portrait Room",
        category: "Photo Studio",
        hourlyRate: 28,
        securityDeposit: 60,
        maxCapacity: 5,
        location: "Lalmatia Block D, Dhaka",
        amenities: ["Beauty dish lighting", "Grey and white backdrops", "Posing stools", "Tethering station", "Changing room"],
        description:
            "A compact portrait studio built for headshots and family sessions, with a beauty dish setup, grey and white backdrops and a tethering station for instant client review.",
        reviews: [
            ["Lamia Sultana", 4, "Ideal size for headshots, and the tethering station made client approvals fast. Parking nearby is limited.", "2026-09-22"],
            ["Mahir Faisal", 5, "Consistent lighting and a very helpful host. We booked it again for our team photos the following week.", "2026-10-19"],
        ],
    },

    // ---------- Film Stages ----------
    {
        host: 1,
        pool: "film",
        imageStart: 0,
        title: "Uttara Green Screen Stage",
        category: "Film Stage",
        hourlyRate: 120,
        securityDeposit: 400,
        maxCapacity: 30,
        location: "Uttara Sector 7, Dhaka",
        amenities: ["Green screen cyc", "Overhead lighting grid", "Backup generator", "Green room", "Loading bay"],
        description:
            "A 1,800 sq ft stage with a seamless green cyclorama, an overhead lighting grid and a backup generator for uninterrupted takes. Includes a green room and a wide loading bay for sets and equipment.",
        reviews: [
            ["Nabila Haque", 5, "Even green screen lighting and plenty of power. The generator kicked in during a load-shedding and we lost no time.", "2026-10-08"],
            ["Sabbir Rahman", 4, "Spacious stage with an easy load-in for our set pieces. Bring your own extension reels for the far corners.", "2026-09-05"],
        ],
    },
    {
        host: 1,
        pool: "film",
        imageStart: 2,
        title: "Tejgaon Soundproof Stage A",
        category: "Film Stage",
        hourlyRate: 150,
        securityDeposit: 500,
        maxCapacity: 40,
        location: "Tejgaon Industrial Area, Dhaka",
        amenities: ["Acoustic treatment", "Three-phase power", "Dimmable LED grid", "Production office", "Parking for 10 vehicles"],
        description:
            "A fully acoustically treated 2,400 sq ft stage with three-phase power, a dimmable LED grid and a production office. Built for commercials, music videos and dialogue-heavy shoots.",
        reviews: [
            ["Ishrat Jahan", 5, "Truly quiet, even with traffic on the main road. The production office was handy for our client reviews.", "2026-10-15"],
            ["Zubair Alam", 5, "The LED grid gave us full control without heat. Best sound stage we have used in Dhaka.", "2026-09-27"],
        ],
    },
    {
        host: 1,
        pool: "film",
        imageStart: 4,
        title: "Bashundhara Cinema Set House",
        category: "Film Stage",
        hourlyRate: 95,
        securityDeposit: 300,
        maxCapacity: 25,
        location: "Bashundhara R/A Block C, Dhaka",
        amenities: ["Three ready-built set rooms", "Practical lighting", "Wardrobe room", "Craft services area"],
        description:
            "Three ready-built set rooms, a living room, an office and a clinic, with practical lighting and a wardrobe room. Perfect for web series, drama shoots and brand films that need believable interiors.",
        reviews: [
            ["Priya Das", 5, "Saved us days of art department work. The living room set looked genuinely lived in.", "2026-10-02"],
            ["Rakib Hasan", 4, "Great variety of sets under one roof. Scheduling the clinic set around another crew needed some coordination.", "2026-08-21"],
        ],
    },

    // ---------- Podcast Lounges ----------
    {
        host: 2,
        pool: "podcast",
        imageStart: 0,
        title: "Dhanmondi Voice Lounge",
        category: "Podcast Lounge",
        hourlyRate: 22,
        securityDeposit: 40,
        maxCapacity: 4,
        location: "Dhanmondi Road 27, Dhaka",
        amenities: ["4 dynamic microphones", "Acoustic panels", "Mixing desk", "Video recording", "Complimentary tea and water"],
        description:
            "A cosy soundproofed lounge with four dynamic microphones, a mixing desk and acoustic panels on every wall. Suited to interview podcasts and small panels, with video recording available on request.",
        reviews: [
            ["Mim Akter", 5, "Our voices sounded warm and clean straight out of the room. The tea was a nice touch.", "2026-10-10"],
            ["Fahim Reza", 5, "Easy to set up and the host showed us the mixing desk in five minutes. We record every Friday here now.", "2026-09-30"],
        ],
    },
    {
        host: 2,
        pool: "podcast",
        imageStart: 2,
        title: "Mohakhali Podcast Pod",
        category: "Podcast Lounge",
        hourlyRate: 30,
        securityDeposit: 60,
        maxCapacity: 3,
        location: "Mohakhali DOHS, Dhaka",
        amenities: ["Dual 4K cameras", "Live-stream encoder", "Soft key lighting", "3 broadcast microphones"],
        description:
            "A modern three-seat podcast pod with dual 4K cameras, a live-stream encoder and soft key lighting. Record, stream and walk away with synced audio and video files.",
        reviews: [
            ["Anika Tabassum", 4, "The video setup is excellent and the live stream was stable. The room feels tight with three guests.", "2026-10-17"],
            ["Rafiq Islam", 5, "Plug and play. We published our first episode the same evening.", "2026-09-12"],
        ],
    },
    {
        host: 2,
        pool: "podcast",
        imageStart: 4,
        title: "Gulshan Echo Room",
        category: "Podcast Lounge",
        hourlyRate: 35,
        securityDeposit: 70,
        maxCapacity: 6,
        location: "Gulshan 1, Dhaka",
        amenities: ["Round table for 6", "Individual headphone mixes", "Treated walls", "Video lighting", "Guest lounge"],
        description:
            "A spacious round-table studio for up to six speakers, with treated walls, individual headphone mixes and warm video lighting. Includes a guest lounge for pre-recording chats.",
        reviews: [
            ["Maliha Chowdhury", 5, "Six people, six clean mics and no echo. The headphone mixes made the conversation flow naturally.", "2026-10-21"],
            ["Arif Hasan", 4, "Lovely room and attentive host. Booking opens early, so reserve a week ahead.", "2026-09-09"],
        ],
    },

    // ---------- Music Suites ----------
    {
        host: 3,
        pool: "music",
        imageStart: 0,
        title: "Banani Beat Lab",
        category: "Music Suite",
        hourlyRate: 48,
        securityDeposit: 120,
        maxCapacity: 6,
        location: "Banani Road 27, Dhaka",
        amenities: ["Vocal booth", "Studio monitors", "MIDI keyboards", "Audio interface", "In-house engineer on request"],
        description:
            "A producer-friendly suite with a vocal booth, near-field studio monitors, MIDI keyboards and a quality audio interface. An in-house engineer can be added for sessions.",
        reviews: [
            ["Tasnim Akter", 5, "The vocal booth sounds dead in the best way. We tracked three vocals in one afternoon.", "2026-10-06"],
            ["Shahriar Kabir", 5, "Great monitors for the price and the keyboards were already mapped to the DAW.", "2026-09-15"],
        ],
    },
    {
        host: 3,
        pool: "music",
        imageStart: 2,
        title: "Mirpur Live Room Studio",
        category: "Music Suite",
        hourlyRate: 65,
        securityDeposit: 200,
        maxCapacity: 10,
        location: "Mirpur DOHS, Dhaka",
        amenities: ["Drum kit", "Guitar and bass amps", "Isolation booth", "24-channel console", "Control room"],
        description:
            "A live-tracking studio with a drum kit, guitar and bass amps, an isolation booth and a 24-channel console. A separate control room lets bands record together with clean separation.",
        reviews: [
            ["Lamia Sultana", 5, "We tracked our whole EP live. The drum sound in this room is huge.", "2026-10-14"],
            ["Mahir Faisal", 4, "Excellent gear and a patient engineer. Soundproofing between rooms is good but not absolute for loud kicks.", "2026-08-30"],
        ],
    },
    {
        host: 3,
        pool: "music",
        imageStart: 4,
        title: "Baridhara Mix & Master Suite",
        category: "Music Suite",
        hourlyRate: 70,
        securityDeposit: 180,
        maxCapacity: 4,
        location: "Baridhara DOHS, Dhaka",
        amenities: ["Treated mixing room", "Near-field monitors", "Analog outboard gear", "Subwoofer", "Reference headphones"],
        description:
            "A treated mixing room with near-field monitors, a subwoofer and selected analog outboard gear. A calm, accurate listening space for final mixes and mastering.",
        reviews: [
            ["Nabila Haque", 5, "Accurate monitoring made translation to other speakers painless. I finished a mix in half the usual time.", "2026-10-09"],
            ["Sabbir Rahman", 5, "Quiet, comfortable and well treated. The reference headphones were a thoughtful extra.", "2026-09-24"],
        ],
    },

    // ---------- Workshops ----------
    {
        host: 4,
        pool: "workshop",
        imageStart: 0,
        title: "Mohammadpur Clay & Kiln Workshop",
        category: "Workshop",
        hourlyRate: 18,
        securityDeposit: 40,
        maxCapacity: 12,
        location: "Mohammadpur Town Hall, Dhaka",
        amenities: ["6 potter's wheels", "Electric kiln", "Glaze bar", "Aprons provided", "Sink and drying racks"],
        description:
            "A hands-on ceramics workshop with six potter's wheels, an electric kiln and a glaze bar. Ideal for beginner classes, team activities and small-batch makers.",
        reviews: [
            ["Ishrat Jahan", 5, "Our group of ten threw their first bowls and everyone left with something to glaze. Aprons and clean-up were all included.", "2026-10-03"],
            ["Zubair Alam", 4, "Friendly space with plenty of wheels. Kiln firing takes a few days, so plan pickups accordingly.", "2026-09-19"],
        ],
    },
    {
        host: 4,
        pool: "workshop",
        imageStart: 1,
        title: "Dhanmondi Open Canvas Atelier",
        category: "Workshop",
        hourlyRate: 20,
        securityDeposit: 50,
        maxCapacity: 15,
        location: "Dhanmondi Road 8, Dhaka",
        amenities: ["12 easels", "North-facing windows", "Canvas storage racks", "Adjustable spotlights", "Water station"],
        description:
            "A light-filled painting atelier with twelve easels, storage racks and adjustable spotlights. Works for drawing classes, live-model sessions and private painting days.",
        reviews: [
            ["Priya Das", 5, "North-facing light all morning and enough easels for our whole class. The storage racks are a great idea.", "2026-10-11"],
            ["Rakib Hasan", 5, "Clean, peaceful and well organised. We hold our monthly sketch meetup here now.", "2026-09-02"],
        ],
    },
    {
        host: 4,
        pool: "workshop",
        imageStart: 2,
        title: "Uttara Print & Craft Studio",
        category: "Workshop",
        hourlyRate: 24,
        securityDeposit: 60,
        maxCapacity: 10,
        location: "Uttara Sector 4, Dhaka",
        amenities: ["Screen-printing frames", "Exposure unit", "Large work tables", "Paper cutter", "Ventilation"],
        description:
            "A ventilated craft studio with screen-printing frames, an exposure unit, a paper cutter and large work tables. Suited to poster printing, tote-bag runs and small design workshops.",
        reviews: [
            ["Mim Akter", 4, "Everything we needed for a tote-bag run was on site. Ventilation is good, but bring your own aprons.", "2026-10-16"],
            ["Fahim Reza", 5, "The exposure unit gave crisp prints on the first try. Host was great at troubleshooting.", "2026-09-08"],
        ],
    },
];