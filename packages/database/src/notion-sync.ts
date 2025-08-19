/**
 * Automatic sync utilities for keeping Notion in sync with Prisma database
 */

import { prisma, createNotionService } from './index'
import type { Unit, UnitType, Booking, UnitStatus } from '@prisma/client'

export class NotionSync {
  private static instance: NotionSync
  private notionService: ReturnType<typeof createNotionService>

  private constructor() {
    this.notionService = createNotionService()
  }

  public static getInstance(): NotionSync {
    if (!NotionSync.instance) {
      NotionSync.instance = new NotionSync()
    }
    return NotionSync.instance
  }

  /**
   * Sync all units to Notion (one-time setup or bulk sync)
   */
  async syncAllUnits() {
    if (!this.notionService) {
      console.log('Notion service not configured, skipping unit sync')
      return
    }

    try {
      const units = await prisma.unit.findMany({
        include: {
          unitType: true
        }
      })

      console.log(`Syncing ${units.length} units to Notion...`)

      for (const unit of units) {
        try {
          await this.notionService.syncUnitToNotion(unit)
          console.log(`✅ Synced unit ${unit.name}`)
        } catch (error) {
          console.error(`❌ Failed to sync unit ${unit.name}:`, error)
        }
      }

      console.log('✅ Unit sync complete')
    } catch (error) {
      console.error('❌ Failed to sync units:', error)
    }
  }

  /**
   * Sync unit status when it changes in the booking system
   */
  async syncUnitStatus(unitId: string, status: UnitStatus, notes?: string) {
    if (!this.notionService) return

    try {
      // In a real implementation, you'd store the Notion page ID 
      // in your Prisma database or use a mapping service
      const notionPageId = await this.getNotionPageIdForUnit(unitId)
      
      if (notionPageId) {
        await this.notionService.updateUnitStatus(notionPageId, status, notes)
        console.log(`✅ Updated unit ${unitId} status in Notion`)
      }
    } catch (error) {
      console.error(`❌ Failed to update unit status in Notion:`, error)
    }
  }

  /**
   * Auto-create feedback entry when guest checks out
   */
  async createCheckoutFeedbackPrompt(booking: Booking & { unit: Unit }) {
    if (!this.notionService) return

    // This would typically be called from your checkout workflow
    // to automatically create a feedback opportunity in Notion
    try {
      const feedbackData = {
        guestName: booking.guestName,
        rating: 0, // Placeholder - guest will fill this
        comments: "Checkout completed - awaiting guest feedback",
        checkoutDate: new Date(),
        unitName: booking.unit.name
      }

      await this.notionService.createGuestFeedback(booking.id, feedbackData)
      console.log(`✅ Created feedback prompt for booking ${booking.id}`)
    } catch (error) {
      console.error(`❌ Failed to create feedback prompt:`, error)
    }
  }

  /**
   * Helper method to get Notion page ID for a unit
   * In a real implementation, you might store this in your database
   */
  private async getNotionPageIdForUnit(unitId: string): Promise<string | null> {
    // This is where you'd implement your mapping strategy
    // Options:
    // 1. Store notion_page_id in your Unit model
    // 2. Use a separate mapping table
    // 3. Query Notion to find the page by unit properties
    
    // For now, return null - you'd implement your preferred approach
    return null
  }
}

/**
 * Convenience function to get the singleton instance
 */
export const getNotionSync = () => NotionSync.getInstance()
