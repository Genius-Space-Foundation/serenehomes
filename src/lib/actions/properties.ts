"use server";

import prisma from "@/lib/db";
import { mockProperties } from "@/lib/mock-data";
import { propertySchema, type PropertyInput } from "@/lib/validations/property";
import { Property, PropertyCategory, PropertyStatus } from "@/types";
import { revalidatePath } from "next/cache";

// In-memory fallback properties
let dynamicProperties: Property[] = [...mockProperties];

export async function getAdminProperties(): Promise<Property[]> {
  try {
    if (process.env.DATABASE_URL) {
      const dbProps = await prisma.property.findMany({
        orderBy: { createdAt: "desc" },
        include: {
          images: { orderBy: { order: "asc" } },
          agent: true,
        },
      });

      if (dbProps.length > 0) {
        return dbProps.map((p) => ({
          id: p.id,
          slug: p.slug,
          title: p.title,
          description: p.description,
          status: p.status as PropertyStatus,
          category: p.category as PropertyCategory,
          price: p.price,
          currency: p.currency,
          beds: p.beds,
          baths: p.baths,
          areaSqft: p.areaSqft,
          city: p.city,
          country: p.country,
          address: p.address,
          featured: p.featured,
          agentId: p.agentId || undefined,
          createdAt: p.createdAt.toISOString(),
          images: p.images.map((img) => ({
            id: img.id,
            url: img.url,
            alt: img.alt,
            order: img.order,
          })),
        }));
      }
    }
  } catch (error) {
    console.warn("Database unavailable for properties, returning dynamic mock list:", error);
  }

  return dynamicProperties;
}

export async function createProperty(
  input: PropertyInput
): Promise<{ success: boolean; message: string; property?: Property }> {
  const result = propertySchema.safeParse(input);
  if (!result.success) {
    return {
      success: false,
      message: result.error.issues[0]?.message || "Validation failed",
    };
  }

  const data = result.data;
  const slug = data.title
    .toLowerCase()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_-]+/g, "-")
    .replace(/^-+|-+$/g, "");

  const newPropId = `prop-${Date.now()}`;
  const defaultImage =
    data.imageUrl ||
    "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80";

  try {
    if (process.env.DATABASE_URL) {
      const created = await prisma.property.create({
        data: {
          slug,
          title: data.title,
          description: data.description,
          status: data.status,
          category: data.category,
          price: data.price,
          currency: data.currency || "USD",
          beds: data.beds,
          baths: data.baths,
          areaSqft: data.areaSqft,
          city: data.city,
          country: data.country || "Ghana",
          address: data.address,
          featured: data.featured,
          agentId: data.agentId || null,
          images: {
            create: [
              {
                url: defaultImage,
                alt: data.title,
                order: 1,
              },
            ],
          },
        },
      });

      revalidatePath("/properties");
      revalidatePath("/admin");
      revalidatePath("/admin/properties");

      return {
        success: true,
        message: "Property created successfully in database.",
        property: {
          ...created,
          createdAt: created.createdAt.toISOString(),
          status: created.status as PropertyStatus,
          category: created.category as PropertyCategory,
          agentId: created.agentId || undefined,
          images: [{ id: "img-new", url: defaultImage, alt: data.title, order: 1 }],
        },
      };
    }
  } catch (error) {
    console.warn("Database unavailable, adding to dynamic properties store:", error);
  }

  const newProperty: Property = {
    id: newPropId,
    slug,
    title: data.title,
    description: data.description,
    status: data.status as PropertyStatus,
    category: data.category as PropertyCategory,
    price: data.price,
    currency: data.currency || "USD",
    beds: data.beds,
    baths: data.baths,
    areaSqft: data.areaSqft,
    city: data.city,
    country: data.country || "Ghana",
    address: data.address,
    featured: data.featured,
    createdAt: new Date().toISOString(),
    images: [
      {
        id: `img-${Date.now()}`,
        url: defaultImage,
        alt: data.title,
        order: 1,
      },
    ],
  };

  dynamicProperties = [newProperty, ...dynamicProperties];
  revalidatePath("/properties");
  revalidatePath("/admin");
  revalidatePath("/admin/properties");

  return {
    success: true,
    message: "Property created successfully.",
    property: newProperty,
  };
}

export async function togglePropertyFeatured(
  id: string
): Promise<{ success: boolean; message: string }> {
  try {
    if (process.env.DATABASE_URL) {
      const current = await prisma.property.findUnique({ where: { id } });
      if (current) {
        await prisma.property.update({
          where: { id },
          data: { featured: !current.featured },
        });
        revalidatePath("/properties");
        revalidatePath("/admin/properties");
        return { success: true, message: "Property featured status toggled." };
      }
    }
  } catch (error) {
    console.warn("Database unavailable, toggling in dynamic mock store:", error);
  }

  dynamicProperties = dynamicProperties.map((p) =>
    p.id === id ? { ...p, featured: !p.featured } : p
  );
  revalidatePath("/properties");
  revalidatePath("/admin/properties");
  return { success: true, message: "Property featured status toggled." };
}

export async function deleteProperty(
  id: string
): Promise<{ success: boolean; message: string }> {
  try {
    if (process.env.DATABASE_URL) {
      await prisma.property.delete({ where: { id } });
      revalidatePath("/properties");
      revalidatePath("/admin/properties");
      return { success: true, message: "Property deleted from database." };
    }
  } catch (error) {
    console.warn("Database unavailable, deleting from dynamic mock store:", error);
  }

  dynamicProperties = dynamicProperties.filter((p) => p.id !== id);
  revalidatePath("/properties");
  revalidatePath("/admin/properties");
  return { success: true, message: "Property removed successfully." };
}
