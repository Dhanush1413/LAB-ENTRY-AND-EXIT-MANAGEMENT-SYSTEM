import { LightningElement, api } from 'lwc';

/**
 * Lab Entry Home
 * - Displays header and embeds an existing Screen Flow
 * - Guest-safe: uses base components only
 * - Follow SLDS for clean responsive layout
 */
export default class LabEntryHome extends LightningElement {
  /**
   * Flow API Name to render in lightning-flow.
   * Default assumes API name 'LEES_Student_Flow'. Update in Builder if different.
   */
  @api flowApiName = 'LEES_Student_Flow';
}
