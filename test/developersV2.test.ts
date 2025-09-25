import "reflect-metadata";

import { request } from "./setup/shortcuts";

describe("Developers V2 API", () => {
  it("returns list of developers with calculated revenue", async () => {
    const result = await request.get('/api/v2/developers');

    expect(result.status).toBe(200);
    expect(result.body?.length).toBeGreaterThan(0);

    for (const developer of result.body) {
      expect(developer).toHaveProperty("id");
      expect(developer).toHaveProperty("firstName");
      expect(developer).toHaveProperty("lastName");
      expect(developer).toHaveProperty("email");
      expect(developer).toHaveProperty("revenue");
    }
  });

  it("returns developer with calculated revenue", async () => {
    const result = await request.get('/api/v2/developers/65de346c255f31cb84bd10e9');

    expect(result.status).toBe(200);

    const developer = result.body;
    expect(developer).toHaveProperty("id");
    expect(developer).toHaveProperty("firstName");
    expect(developer).toHaveProperty("lastName");
    expect(developer).toHaveProperty("email");

    expect(developer).toHaveProperty("revenue");
    expect(developer.revenue).toEqual(12000)
  });

  it("returns developer with revenue equals 0", async () => {
    const result = await request.get('/api/v2/developers/65de3467255f31cb84bd07c2');

    expect(result.status).toBe(200);

    const developer = result.body;
    expect(developer).toHaveProperty("id");
    expect(developer).toHaveProperty("firstName");
    expect(developer).toHaveProperty("lastName");
    expect(developer).toHaveProperty("email");

    expect(developer).toHaveProperty("revenue");
    expect(developer.revenue).toEqual(0)
  });
});
