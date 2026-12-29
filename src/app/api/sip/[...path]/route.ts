import { getServerSession } from "next-auth";
import { NextRequest, NextResponse } from "next/server";
import { PUBLIC_API_URL } from "@/src/constants/route";
import { authoption } from "../../auth/[...nextauth]/authOption";

async function proxySipRequest(
  request: NextRequest,
  context: { params: Promise<{ path: string[] }> }
) {
  try {
    const session = await getServerSession(authoption);
    const token = session?.accessToken as string | undefined;
    const { path } = await context.params;
    const subPath = path.join("/");
    const queryString = request.nextUrl.searchParams.toString();
    const targetUrl = `${PUBLIC_API_URL}/sip/${subPath}${queryString ? `?${queryString}` : ""}`;

    const workspaceId = request.headers.get("x-workspace-id");
    const contentType = request.headers.get("content-type") || "";
    const isMultipart = contentType.includes("multipart/form-data");
    const hasBody = !["GET", "HEAD"].includes(request.method);

    const headers: Record<string, string> = {
      ...(isMultipart ? {} : { "Content-Type": "application/json" }),
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(workspaceId ? { "x-workspace-id": workspaceId } : {}),
    };

    const body = hasBody
      ? isMultipart
        ? await request.formData()
        : await request.text()
      : undefined;

    const response = await fetch(targetUrl, {
      method: request.method,
      headers,
      ...(hasBody && body ? { body } : {}),
    });

    const data = await response.json();
    return NextResponse.json(data, { status: response.status });
  } catch (error) {
    console.error("[SIP Proxy] Error:", error);
    return NextResponse.json(
      { success: false, message: "SIP proxy request failed" },
      { status: 500 }
    );
  }
}

export const GET = proxySipRequest;
export const POST = proxySipRequest;
export const PUT = proxySipRequest;
export const DELETE = proxySipRequest;
