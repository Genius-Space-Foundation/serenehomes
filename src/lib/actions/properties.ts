"use server";

import { mockProperties } from "@/lib/mock-data";
import { propertySchema, type PropertyInput } from "@/lib/validations/property";
import { Property, PropertyCategory, PropertyStatus } from "@/types";
import { revalidatePath } from "next/cache";

// In-memory fallback properties
let dynamicProperties: Property[] = [...mockProperties];

export async function getAdminProperties(): Promise<Property[]> {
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
  dynamicProperties = dynamicProperties.filter((p) => p.id !== id);
  revalidatePath("/properties");
  revalidatePath("/admin/properties");
  return { success: true, message: "Property removed successfully." };
}
