import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import path from "path";

const MIME_TYPES: Record<string, string> = {
  ".xlsx": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  ".xls": "application/vnd.ms-excel",
  ".csv": "text/csv; charset=utf-8",
  ".doc": "application/msword",
  ".docx": "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
};

export async function GET(
  _request: NextRequest,
  props: { params: Promise<{ filename: string }> }
) {
  try {
    const { filename: rawFilename } = await props.params;
    if (!rawFilename) {
      return new NextResponse("Filename is required", { status: 400 });
    }

    // Sanitize filename to prevent path traversal
    const safeFilename = path.basename(decodeURIComponent(rawFilename));
    const filePath = path.join(process.cwd(), "public", "templates", safeFilename);

    if (!fs.existsSync(filePath)) {
      return new NextResponse(`Template "${safeFilename}" not found`, { status: 404 });
    }

    const ext = path.extname(safeFilename).toLowerCase();
    const contentType = MIME_TYPES[ext] || "application/octet-stream";
    const fileBuffer = fs.readFileSync(filePath);

    return new NextResponse(fileBuffer, {
      status: 200,
      headers: {
        "Content-Type": contentType,
        "Content-Disposition": `attachment; filename="${safeFilename}"; filename*=UTF-8''${encodeURIComponent(safeFilename)}`,
        "Content-Length": fileBuffer.length.toString(),
        "Cache-Control": "public, max-age=3600, must-revalidate",
      },
    });
  } catch (error: any) {
    console.error("Template download error:", error);
    return new NextResponse("Internal Server Error", { status: 500 });
  }
}
