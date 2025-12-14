import { createHandler } from "@premieroctet/next-admin/appHandler";
import { prisma } from "@/lib/prisma";
import { options } from "@/app/admin/options";
import { NextRequest } from "next/server";

const { run } = createHandler({
  apiBasePath: "/api/admin",
  options,
  prisma,
});

export const GET = async (
  req: NextRequest,
  { params }: { params: Promise<{ nextadmin?: string[] }> }
) => {
  const { nextadmin } = await params;
  return run(req, {
    params: Promise.resolve({ nextadmin: nextadmin || [] }),
  });
};

export const POST = async (
  req: NextRequest,
  { params }: { params: Promise<{ nextadmin?: string[] }> }
) => {
  const { nextadmin } = await params;
  return run(req, {
    params: Promise.resolve({ nextadmin: nextadmin || [] }),
  });
};

export const DELETE = async (
  req: NextRequest,
  { params }: { params: Promise<{ nextadmin?: string[] }> }
) => {
  const { nextadmin } = await params;
  return run(req, {
    params: Promise.resolve({ nextadmin: nextadmin || [] }),
  });
};
