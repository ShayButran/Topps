import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { verifyAdminToken } from "@/lib/auth";
import { serializeProduct } from "@/lib/serialize";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const category = searchParams.get("category");
  const featured = searchParams.get("featured");
  const page = Math.max(1, parseInt(searchParams.get("page") ?? "1") || 1);
  const limit = Math.min(50, parseInt(searchParams.get("limit") ?? "20") || 20);
  const skip = (page - 1) * limit;

  const where = {
    isActive: true,
    ...(category && category !== "all" ? { category: { slug: category } } : {}),
    ...(featured === "true" ? { featured: true } : {}),
  };

  const [products, total] = await prisma.$transaction([
    prisma.product.findMany({
      where,
      include: { category: true },
      orderBy: [{ featured: "desc" }, { createdAt: "desc" }],
      skip,
      take: limit,
    }),
    prisma.product.count({ where }),
  ]);

  return NextResponse.json({
    products: products.map(serializeProduct),
    total,
    page,
    pageSize: limit,
    hasMore: skip + products.length < total,
  });
}

export async function POST(req: NextRequest) {
  const isAdmin = await verifyAdminToken();
  if (!isAdmin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json();
  const { name, description, price, images, stock, categoryId, featured, tags, isActive } = body;

  if (!name || !description || price == null) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
  }

  const parsedPrice = parseFloat(price);
  const parsedStock = parseInt(stock ?? "0");
  if (!isFinite(parsedPrice) || parsedPrice <= 0) {
    return NextResponse.json({ error: "Price must be a positive number" }, { status: 400 });
  }
  if (!isFinite(parsedStock) || parsedStock < 0) {
    return NextResponse.json({ error: "Stock must be a non-negative integer" }, { status: 400 });
  }

  const imageList = Array.isArray(images) ? images.filter(Boolean) : [images].filter(Boolean);
  if (imageList.length === 0) {
    return NextResponse.json({ error: "At least one image URL is required" }, { status: 400 });
  }

  const product = await prisma.product.create({
    data: {
      name: String(name).trim(),
      description: String(description).trim(),
      price: parsedPrice,
      images: JSON.stringify(imageList),
      stock: parsedStock,
      featured: Boolean(featured),
      isActive: isActive !== false,
      tags: JSON.stringify(Array.isArray(tags) ? tags : []),
      ...(categoryId ? { categoryId } : {}),
    },
    include: { category: true },
  });

  return NextResponse.json(serializeProduct(product), { status: 201 });
}
