import assert from 'assert';
import { DocumentGenerationSettings, type DocumentGenerationSettingsConfig } from './index.js';

describe(DocumentGenerationSettings.name, function () {
  let plugin: DocumentGenerationSettings;
  before(() => {
    plugin = new DocumentGenerationSettings(global.browserforce);
  });

  const configEnabled: DocumentGenerationSettingsConfig = {
    designDocumentTemplates: true,
  };
  const configDisabled: DocumentGenerationSettingsConfig = {
    designDocumentTemplates: false,
  };

  it('should enable', async () => {
    await plugin.run(configEnabled);
  });
  it('should already be enabled', async () => {
    const res = await plugin.run(configEnabled);
    assert.deepStrictEqual(res, { message: 'no action necessary' });
  });
  it('should disable', async () => {
    await plugin.run(configDisabled);
  });
  it('should already be disabled', async () => {
    const res = await plugin.run(configDisabled);
    assert.deepStrictEqual(res, { message: 'no action necessary' });
  });
});
