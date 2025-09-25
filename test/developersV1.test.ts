import "reflect-metadata";

import { request } from "./setup/shortcuts";

describe("Developers V1 API", () => {
  it("returns developers list", async () => {
    const result = await request.get('/api/v1/developers');

    expect(result.status).toBe(200);
    expect(result.body?.length).toBeGreaterThan(0);

    for (const developer of result.body) {
      expect(developer).toHaveProperty("id");
      expect(developer).toHaveProperty("firstName");
      expect(developer).toHaveProperty("lastName");
      expect(developer).toHaveProperty("email");

      expect(developer).not.toHaveProperty("revenue");
    }
  });

  it("returns developers", async () => {
  
    const result = await request.get('/api/v1/developers/65de346c255f31cb84bd10e9');

    expect(result.status).toBe(200);

    const developer = result.body;
    expect(developer).toHaveProperty("id");
    expect(developer).toHaveProperty("firstName");
    expect(developer).toHaveProperty("lastName");
    expect(developer).toHaveProperty("email");

    expect(developer).not.toHaveProperty("revenue");
  });
});
