import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { verifyAdminToken } from "@/lib/auth";
import { serializeProduct } from "@/lib/serialize";

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const product = await prisma.product.findFirst({
    where: { id, isActive: true },
    include: { category: true },
  });

  if (!product) {
    return NextResponse.json({ error: "Product not found" }, { status: 404 });
  }

  return NextResponse.json(serializeProduct(product));
}

export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const isAdmin = await verifyAdminToken();
  if (!isAdmin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;
  const body = await req.json();
  const { name, description, price, images, stock, categoryId, featured, tags, isActive } = body;

  const data: Record<string, unknown> = {};
  if (name !== undefined) data.name = String(name).trim();
  if (description !== undefined) data.description = String(description).trim();
  if (price !== undefined) {
    const p = parseFloat(price);
    if (!isFinite(p) || p <= 0) {
      return NextResponse.json({ error: "Price must be a positive number" }, { status: 400 });
    }
    data.price = p;
  }
  if (stock !== undefined) {
    const s = parseInt(stock);
    if (!isFinite(s) || s < 0) {
      return NextResponse.json({ error: "Stock must be a non-negative integer" }, { status: 400 });
    }
    data.stock = s;
  }
  if (images !== undefined) {
    const list = Array.isArray(images) ? images.filter(Boolean) : [images].filter(Boolean);
    data.images = JSON.stringify(list);
  }
  if (featured !== undefined) data.featured = Boolean(featured);
  if (isActive !== undefined) data.isActive = Boolean(isActive);
  if (tags !== undefined) data.tags = JSON.stringify(Array.isArray(tags) ? tags : []);
  if (categoryId !== undefined) data.categoryId = categoryId || null;

  try {
    const updated = await prisma.product.update({
      where: { id },
      data,
      include: { category: true },
    });
    return NextResponse.json(serializeProduct(updated));
  } catch (err: unknown) {
    const code = (err as { code?: string }).code;
    if (code === "P2025") {
      return NextResponse.json({ error: "Product not found" }, { status: 404 });
    }
    throw err;
  }
}

export async function DELETE(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const isAdmin = await verifyAdminToken();
  if (!isAdmin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;

  try {
    await prisma.product.update({
      where: { id },
      data: { isActive: false },
    });
    return NextResponse.json({ ok: true });
  } catch (err: unknown) {
    const code = (err as { code?: string }).code;
    if (code === "P2025") {
      return NextResponse.json({ error: "Product not found" }, { status: 404 });
    }
    throw err;
  }
}
