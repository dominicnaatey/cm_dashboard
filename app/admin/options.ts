import { NextAdminOptions } from "@premieroctet/next-admin";
import { User, Post } from "@prisma/client";

export const options: NextAdminOptions = {
  title: "My Admin",
  model: {
    User: {
      toString: (user: User) => `${user.name || user.email}`,
      title: "Users",
      list: {
        display: ["id", "email", "name", "role", "posts"],
        search: ["email", "name"],
      },
    },
    Post: {
      toString: (post: Post) => post.title,
      title: "Blog Posts",
      list: {
        display: ["id", "title", "published", "author", "createdAt"],
        search: ["title", "content"],
      },
    },
  },
};
