import { z } from 'zod';
import { BrowserforcePlugin } from '../../plugin.js';
import { DocumentGenerationSettingsPage } from './page.js';

export const documentGenerationSettingsSchema = z
  .object({
    designDocumentTemplates: z.boolean().meta({ title: 'Design Document Templates in Salesforce' }).optional(),
  })
  .meta({ id: 'documentGenerationSettings', title: 'Document Generation Settings' })
  .describe(
    'Document Generation > General Settings. Enabling Design Document Templates in Salesforce also creates the Docgen Document Template Library.',
  );

export type DocumentGenerationSettingsConfig = z.infer<typeof documentGenerationSettingsSchema>;

export class DocumentGenerationSettings extends BrowserforcePlugin {
  public async retrieve(): Promise<DocumentGenerationSettingsConfig> {
    await using page = await this.browserforce.openPage(DocumentGenerationSettingsPage.getUrl());
    const documentGenerationSettings = new DocumentGenerationSettingsPage(page);
    return { designDocumentTemplates: await documentGenerationSettings.getDesignDocumentTemplates() };
  }

  public async apply(config: DocumentGenerationSettingsConfig): Promise<void> {
    if (config.designDocumentTemplates === undefined) {
      return;
    }
    await using page = await this.browserforce.openPage(DocumentGenerationSettingsPage.getUrl());
    const documentGenerationSettings = new DocumentGenerationSettingsPage(page);
    await documentGenerationSettings.setDesignDocumentTemplates(config.designDocumentTemplates);
  }
}
