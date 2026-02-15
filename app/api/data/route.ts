export const runtime = "nodejs";

import { notion } from "@/lib/notion";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const response = await notion.databases.query({
      database_id: process.env.DATABASE_ID!,
      filter: {
        property: "状態",
        select: {
          does_not_equal: "importOK",
        },
      },
    });

    const formatted = response.results.map((page: any) => ({
      id: page.id,
      theme:
        page.properties["テーマ"]?.title?.[0]?.plain_text ?? "",
      subject:
        page.properties["教科"]?.rich_text?.[0]?.plain_text ?? "",
      severity:
        page.properties["深刻度"]?.number ?? 0,
      status:
        page.properties["状態"]?.select?.name ?? "",
    }));

    return NextResponse.json(formatted);
  } catch (error: any) {
    console.error(error);
    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    );
  }
}
