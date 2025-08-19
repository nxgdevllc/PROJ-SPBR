import { Client } from "@notionhq/client"
import type { 
  UnitType, 
  Unit, 
  Booking, 
  Transaction, 
  UnitStatus 
} from "@prisma/client"

export interface NotionConfig {
  token: string
  databases: {
    units: string
    guestServices: string
    policies: string
    staffTraining: string
    feedback: string
  }
}

export class NotionService {
  private notion: Client
  private config: NotionConfig

  constructor(config: NotionConfig) {
    this.config = config
    this.notion = new Client({
      auth: config.token,
    })
  }

  // =====================
  // UNIT MANAGEMENT
  // =====================

  /**
   * Sync unit information from Prisma to Notion
   */
  async syncUnitToNotion(unit: Unit & { unitType: UnitType }) {
    try {
      const response = await this.notion.pages.create({
        parent: { database_id: this.config.databases.units },
        properties: {
          "Unit Name": {
            title: [{ text: { content: unit.name } }]
          },
          "Unit Number": {
            rich_text: [{ text: { content: unit.number } }]
          },
          "Type": {
            select: { name: unit.unitType.name }
          },
          "Category": {
            select: { name: unit.unitType.category }
          },
          "Capacity": {
            number: unit.unitType.capacity
          },
          "Base Rate": {
            number: parseFloat(unit.unitType.baseRate.toString())
          },
          "Status": {
            select: { name: unit.status }
          },
          "Last Updated": {
            date: { start: new Date().toISOString() }
          }
        },
        children: [
          {
            object: "block",
            type: "heading_2",
            heading_2: {
              rich_text: [{ text: { content: "Unit Details" } }]
            }
          },
          {
            object: "block",
            type: "paragraph",
            paragraph: {
              rich_text: [
                { text: { content: `Description: ${unit.unitType.description || "No description available"}` } }
              ]
            }
          },
          {
            object: "block",
            type: "bulleted_list_item",
            bulleted_list_item: {
              rich_text: [
                { text: { content: `Amenities: ${unit.unitType.amenities.join(", ")}` } }
              ]
            }
          }
        ]
      })

      return response.id
    } catch (error) {
      console.error("Error syncing unit to Notion:", error)
      throw error
    }
  }

  /**
   * Update unit status in Notion when changed in booking system
   */
  async updateUnitStatus(notionPageId: string, status: UnitStatus, notes?: string) {
    try {
      await this.notion.pages.update({
        page_id: notionPageId,
        properties: {
          "Status": {
            select: { name: status }
          },
          "Last Updated": {
            date: { start: new Date().toISOString() }
          },
          ...(notes && {
            "Notes": {
              rich_text: [{ text: { content: notes } }]
            }
          })
        }
      })
    } catch (error) {
      console.error("Error updating unit status in Notion:", error)
      throw error
    }
  }

  // =====================
  // GUEST SERVICES
  // =====================

  /**
   * Fetch guest services from Notion for display in booking system
   */
  async getGuestServices() {
    try {
      const response = await this.notion.databases.query({
        database_id: this.config.databases.guestServices,
        filter: {
          property: "Active",
          checkbox: { equals: true }
        },
        sorts: [
          {
            property: "Category",
            direction: "ascending"
          },
          {
            property: "Name",
            direction: "ascending"
          }
        ]
      })

      return response.results.map((page: any) => ({
        id: page.id,
        name: page.properties.Name?.title?.[0]?.text?.content || "",
        category: page.properties.Category?.select?.name || "",
        description: page.properties.Description?.rich_text?.[0]?.text?.content || "",
        price: page.properties.Price?.number || 0,
        duration: page.properties.Duration?.rich_text?.[0]?.text?.content || "",
        contactInfo: page.properties["Contact Info"]?.rich_text?.[0]?.text?.content || ""
      }))
    } catch (error) {
      console.error("Error fetching guest services from Notion:", error)
      return []
    }
  }

  // =====================
  // FEEDBACK & REVIEWS
  // =====================

  /**
   * Store guest feedback in Notion
   */
  async createGuestFeedback(bookingId: string, feedback: {
    guestName: string
    rating: number
    comments: string
    checkoutDate: Date
    unitName: string
  }) {
    try {
      const response = await this.notion.pages.create({
        parent: { database_id: this.config.databases.feedback },
        properties: {
          "Guest Name": {
            title: [{ text: { content: feedback.guestName } }]
          },
          "Booking ID": {
            rich_text: [{ text: { content: bookingId } }]
          },
          "Unit": {
            rich_text: [{ text: { content: feedback.unitName } }]
          },
          "Rating": {
            number: feedback.rating
          },
          "Checkout Date": {
            date: { start: feedback.checkoutDate.toISOString().split('T')[0] }
          },
          "Submitted": {
            date: { start: new Date().toISOString() }
          }
        },
        children: [
          {
            object: "block",
            type: "heading_3",
            heading_3: {
              rich_text: [{ text: { content: "Guest Comments" } }]
            }
          },
          {
            object: "block",
            type: "paragraph",
            paragraph: {
              rich_text: [{ text: { content: feedback.comments } }]
            }
          }
        ]
      })

      return response.id
    } catch (error) {
      console.error("Error creating guest feedback in Notion:", error)
      throw error
    }
  }

  // =====================
  // STAFF TRAINING
  // =====================

  /**
   * Get training materials for staff based on their role
   */
  async getTrainingMaterials(userRole: "ADMIN" | "MANAGER" | "STAFF" | "ACCOUNTANT") {
    try {
      const response = await this.notion.databases.query({
        database_id: this.config.databases.staffTraining,
        filter: {
          and: [
            {
              property: "Active",
              checkbox: { equals: true }
            },
            {
              or: [
                {
                  property: "Target Roles",
                  multi_select: { contains: userRole }
                },
                {
                  property: "Target Roles",
                  multi_select: { contains: "ALL" }
                }
              ]
            }
          ]
        },
        sorts: [
          {
            property: "Priority",
            direction: "ascending"
          }
        ]
      })

      return response.results.map((page: any) => ({
        id: page.id,
        title: page.properties.Title?.title?.[0]?.text?.content || "",
        category: page.properties.Category?.select?.name || "",
        priority: page.properties.Priority?.number || 5,
        estimatedTime: page.properties["Estimated Time"]?.rich_text?.[0]?.text?.content || "",
        url: page.url
      }))
    } catch (error) {
      console.error("Error fetching training materials from Notion:", error)
      return []
    }
  }

  // =====================
  // POLICIES & PROCEDURES
  // =====================

  /**
   * Get resort policies for display in booking system
   */
  async getResortPolicies() {
    try {
      const response = await this.notion.databases.query({
        database_id: this.config.databases.policies,
        filter: {
          property: "Published",
          checkbox: { equals: true }
        },
        sorts: [
          {
            property: "Order",
            direction: "ascending"
          }
        ]
      })

      return response.results.map((page: any) => ({
        id: page.id,
        title: page.properties.Title?.title?.[0]?.text?.content || "",
        category: page.properties.Category?.select?.name || "",
        summary: page.properties.Summary?.rich_text?.[0]?.text?.content || "",
        url: page.url,
        lastUpdated: page.properties["Last Updated"]?.date?.start
      }))
    } catch (error) {
      console.error("Error fetching policies from Notion:", error)
      return []
    }
  }
}

// =====================
// UTILITY FUNCTIONS
// =====================

/**
 * Initialize Notion service with environment variables
 */
export function createNotionService(): NotionService | null {
  const token = process.env.NOTION_TOKEN
  const unitsDb = process.env.NOTION_UNITS_DB
  const servicesDb = process.env.NOTION_SERVICES_DB
  const policiesDb = process.env.NOTION_POLICIES_DB
  const trainingDb = process.env.NOTION_TRAINING_DB
  const feedbackDb = process.env.NOTION_FEEDBACK_DB

  if (!token || !unitsDb || !servicesDb || !policiesDb || !trainingDb || !feedbackDb) {
    console.warn("Notion configuration incomplete. Notion features will be disabled.")
    return null
  }

  return new NotionService({
    token,
    databases: {
      units: unitsDb,
      guestServices: servicesDb,
      policies: policiesDb,
      staffTraining: trainingDb,
      feedback: feedbackDb
    }
  })
}
