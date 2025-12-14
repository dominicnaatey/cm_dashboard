import { NextAdmin } from "@premieroctet/next-admin/adapters/next";
import { getNextAdminProps } from "@premieroctet/next-admin/appRouter";
import { prisma } from "@/lib/prisma";
import { options } from "../options";

export default async function AdminPage(props: {
  params: Promise<{ nextadmin: string[] }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const params = await props.params;
  const searchParams = await props.searchParams;

  const adminProps = await getNextAdminProps({
    params: params.nextadmin,
    searchParams,
    options,
    prisma,
    basePath: "/admin",
    apiBasePath: "/api/admin",
  });

  return <NextAdmin {...adminProps} />;
}
