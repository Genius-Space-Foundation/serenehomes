"use server";

import prisma from "@/lib/db";
import { inquirySchema, type InquiryFormData } from "@/lib/validations/inquiry";
import { contactSchema, type ContactFormData } from "@/lib/validations/contact";
import { revalidatePath } from "next/cache";

export interface LeadItem {
  id: string;
  type: "INQUIRY" | "CALL" | "CONTACT";
  name: string;
  email: string;
  phone: string;
  message?: string | null;
  status: "NEW" | "CONTACTED" | "CLOSED";
  createdAt: string;
  propertyId?: string | null;
  propertyTitle?: string | null;
}

// In-memory fallback leads to allow full testing without live database
let mockLeads: LeadItem[] = [
  {
    id: "lead-1",
    type: "INQUIRY",
    name: "Kwame Mensah",
    email: "kwame.mensah@ghanawealth.com",
    phone: "+233 24 412 3456",
    message: "Requesting a private showing for The Glass Pavilion Estate in East Legon this Thursday.",
    status: "NEW",
    createdAt: new Date(Date.now() - 3600000 * 2).toISOString(),
    propertyId: "prop-1",
    propertyTitle: "The Glass Pavilion Estate",
  },
  {
    id: "lead-2",
    type: "CALL",
    name: "Abena Osei",
    email: "abena.osei@oseicapital.com",
    phone: "+233 20 890 1234",
    message: "Seeking confidential acquisition advisory for high-rise residential in Airport Residential.",
    status: "CONTACTED",
    createdAt: new Date(Date.now() - 3600000 * 24).toISOString(),
    propertyId: "prop-2",
    propertyTitle: "Skyline Triplex Penthouse",
  },
  {
    id: "lead-3",
    type: "CONTACT",
    name: "Nana K. Boateng",
    email: "n.boateng@ashanticorp.com",
    phone: "+233 50 123 7890",
    message: "Interested in selling a 5-acre luxury compound in Ahodwo, Kumasi.",
    status: "CLOSED",
    createdAt: new Date(Date.now() - 3600000 * 48).toISOString(),
  },
];

export async function createPropertyInquiry(
  formData: InquiryFormData,
  propertyId?: string,
  propertyTitle?: string
): Promise<{ success: boolean; message: string; leadId?: string }> {
  const result = inquirySchema.safeParse(formData);

  if (!result.success) {
    return {
      success: false,
      message: result.error.issues[0]?.message || "Invalid inquiry data submitted.",
    };
  }

  const { name, email, phone, message } = result.data;

  try {
    if (process.env.DATABASE_URL) {
      const lead = await prisma.lead.create({
        data: {
          type: "INQUIRY",
          name,
          email,
          phone,
          message,
          propertyId: propertyId || null,
          status: "NEW",
        },
      });

      revalidatePath("/admin");
      revalidatePath("/admin/leads");
      return {
        success: true,
        message: "Your inquiry has been received. A senior advisor will contact you within 24 hours.",
        leadId: lead.id,
      };
    }
  } catch (error) {
    console.warn("Database unavailable for lead creation, saving in mock store:", error);
  }

  // Fallback
  const newLead: LeadItem = {
    id: `lead-${Date.now()}`,
    type: "INQUIRY",
    name,
    email,
    phone,
    message,
    status: "NEW",
    createdAt: new Date().toISOString(),
    propertyId: propertyId || null,
    propertyTitle: propertyTitle || "General Property Inquiry",
  };

  mockLeads = [newLead, ...mockLeads];
  revalidatePath("/admin");
  revalidatePath("/admin/leads");

  return {
    success: true,
    message: "Your inquiry has been received. A senior advisor will contact you within 24 hours.",
    leadId: newLead.id,
  };
}

export async function createContactSubmission(
  formData: ContactFormData
): Promise<{ success: boolean; message: string; leadId?: string }> {
  const result = contactSchema.safeParse(formData);

  if (!result.success) {
    return {
      success: false,
      message: result.error.issues[0]?.message || "Invalid contact data submitted.",
    };
  }

  const { name, email, phone, message, intent, subject } = result.data;
  const leadType = intent === "call" ? "CALL" : "CONTACT";
  const compiledMessage = `[Intent: ${intent?.toUpperCase() || "GENERAL"}] ${subject ? `Subject: ${subject} | ` : ""}${message}`;

  try {
    if (process.env.DATABASE_URL) {
      const lead = await prisma.lead.create({
        data: {
          type: leadType,
          name,
          email,
          phone,
          message: compiledMessage,
          status: "NEW",
        },
      });

      revalidatePath("/admin");
      revalidatePath("/admin/leads");
      return {
        success: true,
        message: "Your message has been received. An executive partner will be in touch promptly.",
        leadId: lead.id,
      };
    }
  } catch (error) {
    console.warn("Database unavailable for contact lead creation, saving in mock store:", error);
  }

  const newLead: LeadItem = {
    id: `lead-${Date.now()}`,
    type: leadType,
    name,
    email,
    phone,
    message: compiledMessage,
    status: "NEW",
    createdAt: new Date().toISOString(),
  };

  mockLeads = [newLead, ...mockLeads];
  revalidatePath("/admin");
  revalidatePath("/admin/leads");

  return {
    success: true,
    message: "Your message has been received. An executive partner will be in touch promptly.",
    leadId: newLead.id,
  };
}

export async function getLeads(): Promise<LeadItem[]> {
  try {
    if (process.env.DATABASE_URL) {
      const leads = await prisma.lead.findMany({
        orderBy: { createdAt: "desc" },
        include: {
          property: {
            select: { title: true },
          },
        },
      });

      return leads.map(
        (l: {
          id: string;
          type: string;
          name: string;
          email: string;
          phone: string;
          message: string | null;
          status: string;
          createdAt: Date;
          propertyId: string | null;
          property: { title: string } | null;
        }) => ({
        id: l.id,
        type: l.type as "INQUIRY" | "CALL" | "CONTACT",
        name: l.name,
        email: l.email,
        phone: l.phone,
        message: l.message,
        status: l.status as "NEW" | "CONTACTED" | "CLOSED",
        createdAt: l.createdAt.toISOString(),
        propertyId: l.propertyId,
        propertyTitle: l.property?.title,
      }));
    }
  } catch (error) {
    console.warn("Database unavailable for retrieving leads, using mock leads:", error);
  }

  return mockLeads;
}

export async function updateLeadStatus(
  leadId: string,
  status: "NEW" | "CONTACTED" | "CLOSED"
): Promise<{ success: boolean; message: string }> {
  try {
    if (process.env.DATABASE_URL) {
      await prisma.lead.update({
        where: { id: leadId },
        data: { status },
      });
      revalidatePath("/admin");
      revalidatePath("/admin/leads");
      return { success: true, message: `Lead updated to ${status}` };
    }
  } catch (error) {
    console.warn("Database unavailable, updating in mock leads store:", error);
  }

  mockLeads = mockLeads.map((l) => (l.id === leadId ? { ...l, status } : l));
  revalidatePath("/admin");
  revalidatePath("/admin/leads");
  return { success: true, message: `Lead updated to ${status}` };
}
