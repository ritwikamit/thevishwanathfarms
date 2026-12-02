export type PhotoCategory = "front-architecture" | "ambience" | "decoration" | "guests";

export interface EstatePhoto {
  id: string;
  src: string;
  originalSrc: string;
  category: PhotoCategory;
  title: string;
  caption: string;
  width: number;
  height: number;
  guestName?: string | null;
}

export const SHOWCASE_MEDIA = {
  frontPortico: "/photos/showcase/front-portico.jpg",
  frontGlassHall: "/photos/showcase/front-glass-hall.jpg",
  frontSuites: "/photos/showcase/front-suites.jpg",
  islandBridge: "/photos/showcase/island-bridge.jpg",
  oasisNightWalk: "/photos/ambience/l2.jpg",
  oasisTrees: "/photos/showcase/oasis-trees.jpg",
  oasisPavilions: "/photos/showcase/oasis-pavilions.jpg",
  canopyGazebo: "/photos/ambience/l5.jpg",
  stoneFountain: "/photos/ambience/l6.jpg",
  cottagesTwilight: "/photos/showcase/cottages-twilight.jpg",
  goldenSunsetLake: "/photos/ambience/l8.jpg",
  gazeboNight: "/photos/showcase/gazebo-night.jpg",
  decorVarmala: "/photos/showcase/decor-waterside-varmala.jpg",
  decorGoldenArches: "/photos/showcase/decor-golden-arches.jpg",
} as const;

export const CELEB_GUESTS = [
  {
    name: "Akshara Singh",
    role: "Indian Film Actress & Playback Singer",
    visitNote: "Hosted for an evening celebration shoot amidst Rajnigandha florals and lakeside lights.",
    photos: [
      {
        src: "/photos/guests/akshara-singh/imageye-imgi-46-617870167-18067434968207467-2907106145881665471-n.jpg",
        caption: "Akshara Singh by candlelit floral frames at twilight",
      },
      {
        src: "/photos/guests/akshara-singh/imageye-imgi-12-618697647-18055808279354311-5166824951306152193-n.jpg",
        caption: "Akshara Singh enjoying the illuminated evening estate grounds",
      },
    ],
  },
  {
    name: "Karishma Sharma",
    role: "Indian Television & Film Actress",
    visitNote: "Welcomed on the lush Island lawns, shaded gazebo veranda, and morning tree-lined gardens.",
    photos: [
      {
        src: "/photos/guests/karishma-sharma/imageye-imgi-59-649773801-18099020782764007-1647885062302482401-n.jpg",
        caption: "Karishma Sharma on the heritage garden bench beside the gazebo",
      },
      {
        src: "/photos/guests/karishma-sharma/imageye-imgi-58-661625997-18386244190084935-6874256103466976522-n.jpg",
        caption: "Karishma Sharma among tall green shade trees on the resort lawns",
      },
    ],
  },
] as const;

export const ESTATE_PHOTOS: EstatePhoto[] = [
  {
    "id": "vf-01",
    "src": "/photos/ambience/imageye-imgi-26-625023609-18200770570324123-6530075737913740324-n.jpg",
    "originalSrc": "/photos/ambience/imageye-imgi-26-625023609-18200770570324123-6530075737913740324-n.jpg",
    "category": "ambience",
    "title": "Resort Grounds & Water Ambience #1",
    "caption": "Calm greenery, open pathways, and quiet natural resort vistas across The Vishwanath Farms.",
    "width": 1080,
    "height": 718,
    "guestName": null
  },
  {
    "id": "vf-02",
    "src": "/photos/ambience/imageye-imgi-30-632335935-18445322965129549-4037921854164185520-n.jpg",
    "originalSrc": "/photos/ambience/imageye-imgi-30-632335935-18445322965129549-4037921854164185520-n.jpg",
    "category": "ambience",
    "title": "Resort Grounds & Water Ambience #2",
    "caption": "Calm greenery, open pathways, and quiet natural resort vistas across The Vishwanath Farms.",
    "width": 1080,
    "height": 1080,
    "guestName": null
  },
  {
    "id": "vf-03",
    "src": "/photos/ambience/imageye-imgi-32-529853928-1054459753441155-3337619088932326520-n.jpg",
    "originalSrc": "/photos/ambience/imageye-imgi-32-529853928-1054459753441155-3337619088932326520-n.jpg",
    "category": "ambience",
    "title": "Resort Grounds & Water Ambience #3",
    "caption": "Calm greenery, open pathways, and quiet natural resort vistas across The Vishwanath Farms.",
    "width": 720,
    "height": 406,
    "guestName": null
  },
  {
    "id": "vf-04",
    "src": "/photos/ambience/imageye-imgi-33-658016435-18315386476257076-1037815691509941244-n.jpg",
    "originalSrc": "/photos/ambience/imageye-imgi-33-658016435-18315386476257076-1037815691509941244-n.jpg",
    "category": "ambience",
    "title": "Resort Grounds & Water Ambience #4",
    "caption": "Calm greenery, open pathways, and quiet natural resort vistas across The Vishwanath Farms.",
    "width": 1080,
    "height": 1079,
    "guestName": null
  },
  {
    "id": "vf-05",
    "src": "/photos/ambience/imageye-imgi-34-629005281-18426131665185635-2802461483011630493-n.jpg",
    "originalSrc": "/photos/ambience/imageye-imgi-34-629005281-18426131665185635-2802461483011630493-n.jpg",
    "category": "ambience",
    "title": "Resort Grounds & Water Ambience #5",
    "caption": "Calm greenery, open pathways, and quiet natural resort vistas across The Vishwanath Farms.",
    "width": 1080,
    "height": 1350,
    "guestName": null
  },
  {
    "id": "vf-06",
    "src": "/photos/ambience/imageye-imgi-35-622408993-18202302442323814-4964959336336471902-n.jpg",
    "originalSrc": "/photos/ambience/imageye-imgi-35-622408993-18202302442323814-4964959336336471902-n.jpg",
    "category": "ambience",
    "title": "Resort Grounds & Water Ambience #6",
    "caption": "Calm greenery, open pathways, and quiet natural resort vistas across The Vishwanath Farms.",
    "width": 1080,
    "height": 720,
    "guestName": null
  },
  {
    "id": "vf-07",
    "src": "/photos/ambience/imageye-imgi-50-622204582-18164772430402028-8392482424704556393-n.jpg",
    "originalSrc": "/photos/ambience/imageye-imgi-50-622204582-18164772430402028-8392482424704556393-n.jpg",
    "category": "ambience",
    "title": "Resort Grounds & Water Ambience #7",
    "caption": "Calm greenery, open pathways, and quiet natural resort vistas across The Vishwanath Farms.",
    "width": 1080,
    "height": 1080,
    "guestName": null
  },
  {
    "id": "vf-08",
    "src": "/photos/showcase/gazebo-night.jpg",
    "originalSrc": "/photos/ambience/imageye-imgi-9-624996592-18111398911641027-2582506793248887343-n.jpg",
    "category": "ambience",
    "title": "Gazebo & Orchard Night Illumination",
    "caption": "Warm architectural uplighting across tall woodland canopies and stone gazebos.",
    "width": 1080,
    "height": 1080,
    "guestName": null
  },
  {
    "id": "vf-09",
    "src": "/photos/showcase/island-bridge.jpg",
    "originalSrc": "/photos/ambience/l1.jpg",
    "category": "ambience",
    "title": "Aerial Island Bridge Over The Oasis",
    "caption": "Top-down aerial view of guests crossing the private bridge over calm emerald water onto The Island.",
    "width": 640,
    "height": 1138,
    "guestName": null
  },
  {
    "id": "vf-10",
    "src": "/photos/ambience/l2.jpg",
    "originalSrc": "/photos/ambience/l2.jpg",
    "category": "ambience",
    "title": "Illuminated Waterfront At Dusk",
    "caption": "Warm architectural lighting reflecting across the 50,000 sq ft tranquil lake along the lakeside promenade.",
    "width": 1080,
    "height": 720,
    "guestName": null
  },
  {
    "id": "vf-11",
    "src": "/photos/showcase/oasis-trees.jpg",
    "originalSrc": "/photos/ambience/l3.jpg",
    "category": "ambience",
    "title": "Forested Waterfront Shoreline",
    "caption": "Tall estate trees and serene cottages reflected along the calm waters of The Oasis.",
    "width": 1139,
    "height": 1137,
    "guestName": null
  },
  {
    "id": "vf-12",
    "src": "/photos/showcase/oasis-pavilions.jpg",
    "originalSrc": "/photos/ambience/l4.jpg",
    "category": "ambience",
    "title": "Geodesic Domes & Oasis Mirror",
    "caption": "White architectural pavilions glowing softly behind stillness on the waterfront oasis.",
    "width": 1142,
    "height": 1160,
    "guestName": null
  },
  {
    "id": "vf-13",
    "src": "/photos/ambience/l5.jpg",
    "originalSrc": "/photos/ambience/l5.jpg",
    "category": "ambience",
    "title": "Canopy Gazebo & Swing Lawn",
    "caption": "Shaded stone-pillar gazebo and garden swing set beneath towering mature estate trees.",
    "width": 1080,
    "height": 1350,
    "guestName": null
  },
  {
    "id": "vf-14",
    "src": "/photos/ambience/l6.jpg",
    "originalSrc": "/photos/ambience/l6.jpg",
    "category": "ambience",
    "title": "Tiered Stone Fountain Courtyard",
    "caption": "Classical marble-style tiered fountain centered before sunlit stone veranda suites.",
    "width": 1080,
    "height": 1350,
    "guestName": null
  },
  {
    "id": "vf-15",
    "src": "/photos/showcase/cottages-twilight.jpg",
    "originalSrc": "/photos/ambience/l7.jpg",
    "category": "ambience",
    "title": "Veranda Suites Under Twilight Sky",
    "caption": "Stepping-stone garden pathways leading to warm-lit veranda guest rooms after dusk.",
    "width": 1080,
    "height": 1080,
    "guestName": null
  },
  {
    "id": "vf-16",
    "src": "/photos/ambience/l8.jpg",
    "originalSrc": "/photos/ambience/l8.jpg",
    "category": "ambience",
    "title": "Golden Hour Over The Oasis",
    "caption": "Plumeria blossoms framing warm sunset reflections across the estate water body.",
    "width": 1199,
    "height": 1499,
    "guestName": null
  },
  {
    "id": "vf-17",
    "src": "/photos/ambience/l9.jpg",
    "originalSrc": "/photos/ambience/l9.jpg",
    "category": "ambience",
    "title": "IslandSwing & Bougainvillea View",
    "caption": "Lakeside frame overlooking pink bougainvillea and the peaceful water embankment.",
    "width": 720,
    "height": 1280,
    "guestName": null
  },
  {
    "id": "vf-18",
    "src": "/photos/decoration/imageye-imgi-10-624110753-18121187251599109-1042141819594435346-n.jpg",
    "originalSrc": "/photos/decoration/imageye-imgi-10-624110753-18121187251599109-1042141819594435346-n.jpg",
    "category": "decoration",
    "title": "Curated Celebration Decor #1",
    "caption": "Bespoke floral installations, draped walkways, and open-air celebration styling on the estate.",
    "width": 1349,
    "height": 1029,
    "guestName": null
  },
  {
    "id": "vf-19",
    "src": "/photos/decoration/imageye-imgi-11-621461124-18099927499891151-5614766642142041690-n.jpg",
    "originalSrc": "/photos/decoration/imageye-imgi-11-621461124-18099927499891151-5614766642142041690-n.jpg",
    "category": "decoration",
    "title": "Curated Celebration Decor #2",
    "caption": "Bespoke floral installations, draped walkways, and open-air celebration styling on the estate.",
    "width": 1349,
    "height": 986,
    "guestName": null
  },
  {
    "id": "vf-20",
    "src": "/photos/decoration/imageye-imgi-12-498267227-1890685088365833-7123403871211626986-n.jpg",
    "originalSrc": "/photos/decoration/imageye-imgi-12-498267227-1890685088365833-7123403871211626986-n.jpg",
    "category": "decoration",
    "title": "Curated Celebration Decor #3",
    "caption": "Bespoke floral installations, draped walkways, and open-air celebration styling on the estate.",
    "width": 1080,
    "height": 1920,
    "guestName": null
  },
  {
    "id": "vf-21",
    "src": "/photos/decoration/imageye-imgi-13-624615244-18170099296388757-8557278277154204750-n.jpg",
    "originalSrc": "/photos/decoration/imageye-imgi-13-624615244-18170099296388757-8557278277154204750-n.jpg",
    "category": "decoration",
    "title": "Curated Celebration Decor #4",
    "caption": "Bespoke floral installations, draped walkways, and open-air celebration styling on the estate.",
    "width": 1440,
    "height": 960,
    "guestName": null
  },
  {
    "id": "vf-22",
    "src": "/photos/decoration/imageye-imgi-14-626297206-18115409698720562-5873686946454710912-n.jpg",
    "originalSrc": "/photos/decoration/imageye-imgi-14-626297206-18115409698720562-5873686946454710912-n.jpg",
    "category": "decoration",
    "title": "Curated Celebration Decor #5",
    "caption": "Bespoke floral installations, draped walkways, and open-air celebration styling on the estate.",
    "width": 1440,
    "height": 960,
    "guestName": null
  },
  {
    "id": "vf-23",
    "src": "/photos/decoration/imageye-imgi-15-619599752-18002314139850020-3470920043151215461-n.jpg",
    "originalSrc": "/photos/decoration/imageye-imgi-15-619599752-18002314139850020-3470920043151215461-n.jpg",
    "category": "decoration",
    "title": "Curated Celebration Decor #6",
    "caption": "Bespoke floral installations, draped walkways, and open-air celebration styling on the estate.",
    "width": 1440,
    "height": 902,
    "guestName": null
  },
  {
    "id": "vf-24",
    "src": "/photos/decoration/imageye-imgi-16-498638067-1050918886954769-4367759762462636101-n.jpg",
    "originalSrc": "/photos/decoration/imageye-imgi-16-498638067-1050918886954769-4367759762462636101-n.jpg",
    "category": "decoration",
    "title": "Curated Celebration Decor #7",
    "caption": "Bespoke floral installations, draped walkways, and open-air celebration styling on the estate.",
    "width": 964,
    "height": 1712,
    "guestName": null
  },
  {
    "id": "vf-25",
    "src": "/photos/decoration/imageye-imgi-17-497854746-3893319400981037-4230288920304722799-n.jpg",
    "originalSrc": "/photos/decoration/imageye-imgi-17-497854746-3893319400981037-4230288920304722799-n.jpg",
    "category": "decoration",
    "title": "Curated Celebration Decor #8",
    "caption": "Bespoke floral installations, draped walkways, and open-air celebration styling on the estate.",
    "width": 1068,
    "height": 1894,
    "guestName": null
  },
  {
    "id": "vf-26",
    "src": "/photos/decoration/imageye-imgi-18-621464750-18088375082173354-4367587604135643083-n.jpg",
    "originalSrc": "/photos/decoration/imageye-imgi-18-621464750-18088375082173354-4367587604135643083-n.jpg",
    "category": "decoration",
    "title": "Curated Celebration Decor #9",
    "caption": "Bespoke floral installations, draped walkways, and open-air celebration styling on the estate.",
    "width": 1440,
    "height": 960,
    "guestName": null
  },
  {
    "id": "vf-27",
    "src": "/photos/decoration/imageye-imgi-19-624717245-18062492165649526-8488944627567106214-n.jpg",
    "originalSrc": "/photos/decoration/imageye-imgi-19-624717245-18062492165649526-8488944627567106214-n.jpg",
    "category": "decoration",
    "title": "Curated Celebration Decor #10",
    "caption": "Bespoke floral installations, draped walkways, and open-air celebration styling on the estate.",
    "width": 1283,
    "height": 848,
    "guestName": null
  },
  {
    "id": "vf-28",
    "src": "/photos/decoration/imageye-imgi-20-624417005-18090257252082654-7459207659372588154-n.jpg",
    "originalSrc": "/photos/decoration/imageye-imgi-20-624417005-18090257252082654-7459207659372588154-n.jpg",
    "category": "decoration",
    "title": "Curated Celebration Decor #11",
    "caption": "Bespoke floral installations, draped walkways, and open-air celebration styling on the estate.",
    "width": 1283,
    "height": 841,
    "guestName": null
  },
  {
    "id": "vf-29",
    "src": "/photos/decoration/imageye-imgi-21-499831926-1375566740394463-4399212019720405363-n.jpg",
    "originalSrc": "/photos/decoration/imageye-imgi-21-499831926-1375566740394463-4399212019720405363-n.jpg",
    "category": "decoration",
    "title": "Curated Celebration Decor #12",
    "caption": "Bespoke floral installations, draped walkways, and open-air celebration styling on the estate.",
    "width": 608,
    "height": 1080,
    "guestName": null
  },
  {
    "id": "vf-30",
    "src": "/photos/decoration/imageye-imgi-24-624683595-18081917653972451-2387138505241781678-n.jpg",
    "originalSrc": "/photos/decoration/imageye-imgi-24-624683595-18081917653972451-2387138505241781678-n.jpg",
    "category": "decoration",
    "title": "Curated Celebration Decor #13",
    "caption": "Bespoke floral installations, draped walkways, and open-air celebration styling on the estate.",
    "width": 1080,
    "height": 1080,
    "guestName": null
  },
  {
    "id": "vf-31",
    "src": "/photos/decoration/imageye-imgi-26-500885383-1203357864914685-8427382165705453389-n.jpg",
    "originalSrc": "/photos/decoration/imageye-imgi-26-500885383-1203357864914685-8427382165705453389-n.jpg",
    "category": "decoration",
    "title": "Curated Celebration Decor #14",
    "caption": "Bespoke floral installations, draped walkways, and open-air celebration styling on the estate.",
    "width": 1080,
    "height": 1920,
    "guestName": null
  },
  {
    "id": "vf-32",
    "src": "/photos/decoration/imageye-imgi-27-625048787-18093147694956233-6479585536867631959-n.jpg",
    "originalSrc": "/photos/decoration/imageye-imgi-27-625048787-18093147694956233-6479585536867631959-n.jpg",
    "category": "decoration",
    "title": "Curated Celebration Decor #15",
    "caption": "Bespoke floral installations, draped walkways, and open-air celebration styling on the estate.",
    "width": 1080,
    "height": 1080,
    "guestName": null
  },
  {
    "id": "vf-33",
    "src": "/photos/showcase/decor-waterside-varmala.jpg",
    "originalSrc": "/photos/decoration/imageye-imgi-33-620804758-18092345977949955-3959610424568140010-n.jpg",
    "category": "decoration",
    "title": "Waterside Twilight Varmala Stage",
    "caption": "Candlelit lakeside steps and shimmering canopy strings framing an intimate evening varmala.",
    "width": 1080,
    "height": 1080,
    "guestName": null
  },
  {
    "id": "vf-34",
    "src": "/photos/decoration/imageye-imgi-34-622779325-18076396307069155-1646060502353574332-n.jpg",
    "originalSrc": "/photos/decoration/imageye-imgi-34-622779325-18076396307069155-1646060502353574332-n.jpg",
    "category": "decoration",
    "title": "Curated Celebration Decor #17",
    "caption": "Bespoke floral installations, draped walkways, and open-air celebration styling on the estate.",
    "width": 1080,
    "height": 1080,
    "guestName": null
  },
  {
    "id": "vf-35",
    "src": "/photos/decoration/imageye-imgi-35-629990702-18330691060170607-38569079735804102-n.jpg",
    "originalSrc": "/photos/decoration/imageye-imgi-35-629990702-18330691060170607-38569079735804102-n.jpg",
    "category": "decoration",
    "title": "Curated Celebration Decor #18",
    "caption": "Bespoke floral installations, draped walkways, and open-air celebration styling on the estate.",
    "width": 1080,
    "height": 1080,
    "guestName": null
  },
  {
    "id": "vf-36",
    "src": "/photos/showcase/decor-golden-arches.jpg",
    "originalSrc": "/photos/decoration/imageye-imgi-36-637708432-18453740062100833-5866773527055878524-n.jpg",
    "category": "decoration",
    "title": "Golden Bulb Walkway & Sangeet Lawn",
    "caption": "Luminous circular arches and marigold-draped umbrellas welcoming evening guests.",
    "width": 1080,
    "height": 1080,
    "guestName": null
  },
  {
    "id": "vf-37",
    "src": "/photos/decoration/imageye-imgi-37-619913867-18088587479053246-4705952451410315751-n.jpg",
    "originalSrc": "/photos/decoration/imageye-imgi-37-619913867-18088587479053246-4705952451410315751-n.jpg",
    "category": "decoration",
    "title": "Curated Celebration Decor #20",
    "caption": "Bespoke floral installations, draped walkways, and open-air celebration styling on the estate.",
    "width": 1080,
    "height": 1080,
    "guestName": null
  },
  {
    "id": "vf-38",
    "src": "/photos/decoration/imageye-imgi-40-623163657-18066389663220735-4574898189224497783-n.jpg",
    "originalSrc": "/photos/decoration/imageye-imgi-40-623163657-18066389663220735-4574898189224497783-n.jpg",
    "category": "decoration",
    "title": "Curated Celebration Decor #21",
    "caption": "Bespoke floral installations, draped walkways, and open-air celebration styling on the estate.",
    "width": 1080,
    "height": 1080,
    "guestName": null
  },
  {
    "id": "vf-39",
    "src": "/photos/decoration/imageye-imgi-41-618937892-18092133437314394-2327391581084224123-n.jpg",
    "originalSrc": "/photos/decoration/imageye-imgi-41-618937892-18092133437314394-2327391581084224123-n.jpg",
    "category": "decoration",
    "title": "Curated Celebration Decor #22",
    "caption": "Bespoke floral installations, draped walkways, and open-air celebration styling on the estate.",
    "width": 1080,
    "height": 1080,
    "guestName": null
  },
  {
    "id": "vf-40",
    "src": "/photos/decoration/imageye-imgi-42-628941245-18410194390126999-4842996936216393184-n.jpg",
    "originalSrc": "/photos/decoration/imageye-imgi-42-628941245-18410194390126999-4842996936216393184-n.jpg",
    "category": "decoration",
    "title": "Curated Celebration Decor #23",
    "caption": "Bespoke floral installations, draped walkways, and open-air celebration styling on the estate.",
    "width": 1080,
    "height": 1080,
    "guestName": null
  },
  {
    "id": "vf-41",
    "src": "/photos/decoration/imageye-imgi-43-618469925-18070138730386674-2265467144379090297-n.jpg",
    "originalSrc": "/photos/decoration/imageye-imgi-43-618469925-18070138730386674-2265467144379090297-n.jpg",
    "category": "decoration",
    "title": "Curated Celebration Decor #24",
    "caption": "Bespoke floral installations, draped walkways, and open-air celebration styling on the estate.",
    "width": 1080,
    "height": 1080,
    "guestName": null
  },
  {
    "id": "vf-42",
    "src": "/photos/decoration/imageye-imgi-44-619897773-18079969076192855-2896604222201964298-n.jpg",
    "originalSrc": "/photos/decoration/imageye-imgi-44-619897773-18079969076192855-2896604222201964298-n.jpg",
    "category": "decoration",
    "title": "Curated Celebration Decor #25",
    "caption": "Bespoke floral installations, draped walkways, and open-air celebration styling on the estate.",
    "width": 1080,
    "height": 1080,
    "guestName": null
  },
  {
    "id": "vf-43",
    "src": "/photos/decoration/imageye-imgi-45-627818952-18426907906138835-6493714674265120334-n.jpg",
    "originalSrc": "/photos/decoration/imageye-imgi-45-627818952-18426907906138835-6493714674265120334-n.jpg",
    "category": "decoration",
    "title": "Curated Celebration Decor #26",
    "caption": "Bespoke floral installations, draped walkways, and open-air celebration styling on the estate.",
    "width": 1080,
    "height": 1080,
    "guestName": null
  },
  {
    "id": "vf-44",
    "src": "/photos/decoration/imageye-imgi-54-619281623-18091578991991696-1249523758222799785-n.jpg",
    "originalSrc": "/photos/decoration/imageye-imgi-54-619281623-18091578991991696-1249523758222799785-n.jpg",
    "category": "decoration",
    "title": "Curated Celebration Decor #27",
    "caption": "Bespoke floral installations, draped walkways, and open-air celebration styling on the estate.",
    "width": 1080,
    "height": 1080,
    "guestName": null
  },
  {
    "id": "vf-45",
    "src": "/photos/showcase/front-portico.jpg",
    "originalSrc": "/photos/front-architecture/front1.jpg",
    "category": "front-architecture",
    "title": "Grand Portico & Heritage Arrival",
    "caption": "The columned entrance porte-coch\u00e8re framed by vintage car arrival and amber-tinted glass.",
    "width": 1080,
    "height": 1080,
    "guestName": null
  },
  {
    "id": "vf-46",
    "src": "/photos/showcase/front-glass-hall.jpg",
    "originalSrc": "/photos/front-architecture/front2.jpg",
    "category": "front-architecture",
    "title": "16-Foot Architectural Glass Hall",
    "caption": "Expansive double-height amber glass walls reflecting sunset warmth beside classical courtyard statues.",
    "width": 608,
    "height": 1080,
    "guestName": null
  },
  {
    "id": "vf-47",
    "src": "/photos/showcase/front-suites.jpg",
    "originalSrc": "/photos/front-architecture/front3.jpg",
    "category": "front-architecture",
    "title": "Luxury Green-Lawn Suite Wing",
    "caption": "Two-storey private suites with glass balconies opening directly onto lush manicured resort lawns.",
    "width": 1135,
    "height": 1130,
    "guestName": null
  },
  {
    "id": "vf-48",
    "src": "/photos/guests/akshara-singh/imageye-imgi-12-618697647-18055808279354311-5166824951306152193-n.jpg",
    "originalSrc": "/photos/guests/akshara-singh/imageye-imgi-12-618697647-18055808279354311-5166824951306152193-n.jpg",
    "category": "guests",
    "title": "Akshara Singh \u2014 Evening Shoot",
    "caption": "Actor & singer Akshara Singh during an evening celebration portrait beside warm bokeh lights.",
    "width": 1080,
    "height": 720,
    "guestName": "Akshara Singh"
  },
  {
    "id": "vf-49",
    "src": "/photos/guests/akshara-singh/imageye-imgi-46-617870167-18067434968207467-2907106145881665471-n.jpg",
    "originalSrc": "/photos/guests/akshara-singh/imageye-imgi-46-617870167-18067434968207467-2907106145881665471-n.jpg",
    "category": "guests",
    "title": "Akshara Singh \u2014 Floral Candle Frame",
    "caption": "Akshara Singh framed by fresh Rajnigandha garlands and glowing glass votive candles.",
    "width": 890,
    "height": 890,
    "guestName": "Akshara Singh"
  },
  {
    "id": "vf-50",
    "src": "/photos/guests/karishma-sharma/imageye-imgi-58-661625997-18386244190084935-6874256103466976522-n.jpg",
    "originalSrc": "/photos/guests/karishma-sharma/imageye-imgi-58-661625997-18386244190084935-6874256103466976522-n.jpg",
    "category": "guests",
    "title": "Karishma Sharma \u2014 Morning Orchard",
    "caption": "Actor Karishma Sharma amid the serene green estate trees enjoying peaceful morning tea.",
    "width": 1348,
    "height": 1347,
    "guestName": "Karishma Sharma"
  },
  {
    "id": "vf-51",
    "src": "/photos/guests/karishma-sharma/imageye-imgi-59-649773801-18099020782764007-1647885062302482401-n.jpg",
    "originalSrc": "/photos/guests/karishma-sharma/imageye-imgi-59-649773801-18099020782764007-1647885062302482401-n.jpg",
    "category": "guests",
    "title": "Karishma Sharma \u2014 Island Lawn Gazebo",
    "caption": "Karishma Sharma on the heritage wrought-iron bench in front of the shaded resort gazebo.",
    "width": 1350,
    "height": 1350,
    "guestName": "Karishma Sharma"
  }
];
