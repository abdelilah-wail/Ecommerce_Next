// app/api/orders/[id]/route.ts
import { NextResponse } from "next/server";
import { backendClient as client } from "@/sanity/lib/backendClient";

export async function DELETE(
  req: Request,
  { params }: { params: Promise<{ id: string }> } // <-- Note: Promise<{ id: string }>
) {
  // ✅ Await the params
  const { id } = await params;

  if (!id) {
    return NextResponse.json(
      { success: false, message: "No order ID provided" },
      { status: 400 }
    );
  }

  try {
    await client.delete(id);
    return NextResponse.json(
      { success: true, message: "Order deleted successfully" },
      { status: 200 }
    );
  } catch (err: any) {
    console.error("Error deleting order:", err);
    return NextResponse.json(
      { success: false, message: err.message || "Failed to delete order" },
      { status: 500 }
    );
  }
}
