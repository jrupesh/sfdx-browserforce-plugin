import type { Page } from 'playwright';
import { type SalesforceUrlPath } from '../../browserforce.js';
import { waitForPageErrors } from '../../page-errors.js';

const DESIGN_DOCUMENT_TEMPLATES =
  'setup_industries_docgen-preference-toggle lightning-input[data-name="DesignDocumentTemplatePreference"]';
const TOGGLE = `${DESIGN_DOCUMENT_TEMPLATES} lightning-primitive-input-toggle`;
const TOGGLE_INPUT = `${DESIGN_DOCUMENT_TEMPLATES} input[type="checkbox"]`;

// The preference is saved asynchronously by the LWC, so persistence is confirmed by reloading the page.
const PERSIST_POLL_INTERVAL_MS = 3_000;
const PERSIST_MAX_ATTEMPTS = 10;

export class DocumentGenerationSettingsPage {
  private page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  public static getUrl(): SalesforceUrlPath {
    return '/lightning/setup/GeneralSettings/home';
  }

  public async getDesignDocumentTemplates(): Promise<boolean> {
    return this.page.locator(TOGGLE_INPUT).isChecked();
  }

  public async setDesignDocumentTemplates(enable: boolean): Promise<void> {
    if ((await this.getDesignDocumentTemplates()) === enable) {
      return;
    }

    await this.page.locator(TOGGLE).click();
    await this.throwIfPageErrorsPresent();

    for (let attempt = 0; attempt < PERSIST_MAX_ATTEMPTS; attempt++) {
      await this.page.waitForTimeout(PERSIST_POLL_INTERVAL_MS);
      await this.page.reload();
      if ((await this.getDesignDocumentTemplates()) === enable) {
        return;
      }
    }
    throw new Error(`"Design Document Templates in Salesforce" did not persist as ${enable ? 'enabled' : 'disabled'}`);
  }

  private async throwIfPageErrorsPresent(): Promise<void> {
    try {
      await waitForPageErrors(this.page, 2_000);
    } catch (e) {
      if (e instanceof Error && e.name === 'TimeoutError') {
        return;
      }
      throw e;
    }
  }
}
