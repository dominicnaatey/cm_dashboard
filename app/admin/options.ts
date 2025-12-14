import { NextAdminOptions } from "@premieroctet/next-admin";

export const options: NextAdminOptions = {
  title: "My Admin",
  model: {
    User: {
      toString: (user) => `${user.name || user.email}`,
      title: "Users",
      list: {
        display: ["id", "email", "name", "role"],
        search: ["email", "name"],
      },
    },
  },
};
