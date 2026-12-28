import type { CheckinProfile } from "@/lib/domain/resident-checkin";
import { DEMO_ACCOUNT } from "@/lib/config/demo";

/**
 * The resident pets: two sample profiles (a cat and a dog) with public pages.
 * Their daily check-ins are GENERATED from the calendar date by a cron
 * (lib/domain/resident-checkin.ts), not measured on an animal. Unlike the demo
 * account (wiped every two hours), their history accumulates: charts lengthen
 * and vaccination due-dates approach on the true calendar.
 *
 * Because the data is generated, every public page that shows one of them
 * says "sample profile" (isSamplePetOwner below), and neither bio may call
 * the pet or its history real (resident-pet.test.ts).
 *
 * The accounts are passwordless: machine-only, nobody can log into or lock
 * out the residents.
 */

const CAT_NOTES = [
  "Spent the whole morning in the kitchen sunbeam. Purring at industrial volume.",
  "Chased the red dot for ten minutes, then pretended it never happened.",
  "Vacuum day. We are not amused.",
  "Brought a toy mouse to breakfast. Very proud.",
  "Long nap on the warm laptop. Productivity (mine) at zero.",
  "Extra zoomies at 6am. The hallway survived.",
  "Sat by the window chattering at pigeons for an hour.",
  "New cardboard box arrived. It is home now.",
  "Ate slowly today, then demanded seconds an hour later.",
  "Groomed to perfection. Ignored me elegantly all afternoon.",
];

const DOG_NOTES = [
  "Two laps around the park and still asked for more. Tail never stopped.",
  "Found the muddiest puddle in the canton. Bath followed. Betrayal noted.",
  "Practiced 'stay' for a full ninety seconds. We're calling it a record.",
  "Carried her favorite stick home like a trophy.",
  "Met three dogs at the lake, befriended all of them plus one confused swan.",
  "Slept through the entire thunderclap replay on TV. Progress?",
  "Snuck onto the sofa at dawn. Acted innocent. Was not.",
  "New squeaky toy lasted four minutes. A personal best.",
  "Sat perfectly for the vet-visit photo, then ate a fly.",
  "Long evening walk along the river. Came home, sighed happily, flopped.",
];

export interface ResidentPetDef {
  account: { email: string; name: string };
  pet: {
    name: string;
    species: "cat" | "dog";
    breed: string;
    sex: "male" | "female";
    birthDate: string;
    handle: string;
    bio: string;
  };
  checkin: CheckinProfile;
  /** Days relative to bootstrap (negative = past). */
  vaccinations: {
    name: string;
    administeredDaysAgo: number;
    nextDueInDays: number;
    vetName: string;
  }[];
  firstRecord: { daysAgo: number; title: string; notes: string };
}

export const RESIDENT_PETS: ResidentPetDef[] = [
  {
    account: { email: "milo@petvity.com", name: "Milo's Human" },
    pet: {
      name: "Milo",
      species: "cat",
      breed: "European Shorthair",
      sex: "male",
      birthDate: "2023-09-03",
      handle: "milo",
      bio: "Window-sill philosopher and professional sunbeam locator. A sample profile: Petvity generates a check-in for him every morning, to show how a health history builds up.",
    },
    checkin: {
      seedSalt: 0, // original series — keeps Milo's existing history continuous
      baseWeightGrams: 4300,
      seasonalAmplitudeGrams: 120,
      weightJitterGrams: 50,
      tempMinCentidegrees: 3840,
      tempSpanCentidegrees: 50,
      heartRateMin: 150,
      heartRateSpan: 35,
      anxiousEveryNDays: 11,
      anxiousNote: CAT_NOTES[2],
      notes: CAT_NOTES,
    },
    vaccinations: [
      {
        name: "Rabies",
        administeredDaysAgo: 100,
        nextDueInDays: 265,
        vetName: "Sample vet practice",
      },
      {
        name: "FVRCP booster",
        administeredDaysAgo: 330,
        nextDueInDays: 35,
        vetName: "Sample vet practice",
      },
    ],
    firstRecord: {
      daysAgo: 100,
      title: "Annual check-up and rabies shot",
      notes:
        "Healthy, well-muscled. Teeth in great shape. Slightly dramatic about the thermometer.",
    },
  },
  {
    account: { email: "rosie@petvity.com", name: "Rosie's Human" },
    pet: {
      name: "Rosie",
      species: "dog",
      breed: "Beagle",
      sex: "female",
      birthDate: "2022-11-20",
      handle: "rosie",
      bio: "Beagle of boundless optimism. Every walk is the best walk that has ever happened. A sample profile: Petvity generates her daily check-ins.",
    },
    checkin: {
      seedSalt: 0x9e3779b9,
      baseWeightGrams: 11200,
      seasonalAmplitudeGrams: 250,
      weightJitterGrams: 80,
      tempMinCentidegrees: 3820,
      tempSpanCentidegrees: 60,
      heartRateMin: 75,
      heartRateSpan: 35,
      anxiousEveryNDays: 13, // thunderstorm days
      anxiousNote: "Thunderstorm. Spent the afternoon as a trembling loaf under the desk.",
      notes: DOG_NOTES,
    },
    vaccinations: [
      {
        name: "Rabies",
        administeredDaysAgo: 200,
        nextDueInDays: 165,
        vetName: "Sample vet practice",
      },
      {
        name: "DHPP booster",
        administeredDaysAgo: 320,
        nextDueInDays: 45,
        vetName: "Sample vet practice",
      },
      {
        name: "Leptospirosis",
        administeredDaysAgo: 320,
        nextDueInDays: 45,
        vetName: "Sample vet practice",
      },
    ],
    firstRecord: {
      daysAgo: 60,
      title: "Ear check after lake season",
      notes:
        "Mild wax buildup, cleaned in-clinic. Ears otherwise healthy. Advised drying ears after swims.",
    },
  },
];

const RESIDENT_EMAILS = new Set(RESIDENT_PETS.map((r) => r.account.email));

/**
 * True when a pet belongs to an account whose data Petvity writes itself: a
 * resident (generated daily) or the shared demo account (reseeded every two
 * hours). Public pages label such a pet as a sample profile.
 */
export function isSamplePetOwner(owner: { id: string; email: string | null } | undefined): boolean {
  if (!owner) return false;
  return owner.id === DEMO_ACCOUNT.id || (owner.email !== null && RESIDENT_EMAILS.has(owner.email));
}
