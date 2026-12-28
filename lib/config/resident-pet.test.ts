import { describe, it, expect } from "vitest";
import { RESIDENT_PETS, isSamplePetOwner } from "./resident-pet";
import { DEMO_ACCOUNT } from "./demo";

describe("resident pets are sample profiles and say so", () => {
  for (const r of RESIDENT_PETS) {
    it(`${r.pet.handle}: the bio says sample profile and never calls the pet or its data real`, () => {
      expect(r.pet.bio).toMatch(/sample profile/i);
      expect(r.pet.bio).not.toMatch(/\breal\b/i);
    });
  }

  it("names no vet practice that could be a real one", () => {
    for (const r of RESIDENT_PETS) {
      for (const v of r.vaccinations) expect(v.vetName).toBe("Sample vet practice");
    }
  });
});

describe("isSamplePetOwner", () => {
  it("is true for every resident account and for the demo account", () => {
    for (const r of RESIDENT_PETS) {
      expect(isSamplePetOwner({ id: "any", email: r.account.email })).toBe(true);
    }
    expect(isSamplePetOwner({ id: DEMO_ACCOUNT.id, email: DEMO_ACCOUNT.email })).toBe(true);
  });

  it("is false for anyone else, and for a missing owner", () => {
    expect(isSamplePetOwner({ id: "someone", email: "owner@example.invalid" })).toBe(false);
    expect(isSamplePetOwner({ id: "someone", email: null })).toBe(false);
    expect(isSamplePetOwner(undefined)).toBe(false);
  });
});
