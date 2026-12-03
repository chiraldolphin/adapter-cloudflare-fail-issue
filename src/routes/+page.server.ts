import { fail } from "@sveltejs/kit";

export const actions = {
  default: async () => fail(400, { error: "test" }),
};
