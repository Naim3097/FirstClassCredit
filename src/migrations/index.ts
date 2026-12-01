import * as migration_20260803_072956_initial from './20260803_072956_initial';
import * as migration_20260810_075025_add_enquiries from './20260810_075025_add_enquiries';
import * as migration_20260818_025106_add_smartphone_lineup from './20260818_025106_add_smartphone_lineup';
import * as migration_20260818_030402_drop_lineup_column_defaults from './20260818_030402_drop_lineup_column_defaults';
import * as migration_20260818_031531_add_page_seo from './20260818_031531_add_page_seo';
import * as migration_20260818_054314_add_doc_seo_fields from './20260818_054314_add_doc_seo_fields';
import * as migration_20260928_061711_add_pds_documents from './20260928_061711_add_pds_documents';
import * as migration_20261130_092727_nov_2026_client_edits from './20261130_092727_nov_2026_client_edits';

export const migrations = [
  {
    up: migration_20260803_072956_initial.up,
    down: migration_20260803_072956_initial.down,
    name: '20260803_072956_initial',
  },
  {
    up: migration_20260810_075025_add_enquiries.up,
    down: migration_20260810_075025_add_enquiries.down,
    name: '20260810_075025_add_enquiries',
  },
  {
    up: migration_20260818_025106_add_smartphone_lineup.up,
    down: migration_20260818_025106_add_smartphone_lineup.down,
    name: '20260818_025106_add_smartphone_lineup',
  },
  {
    up: migration_20260818_030402_drop_lineup_column_defaults.up,
    down: migration_20260818_030402_drop_lineup_column_defaults.down,
    name: '20260818_030402_drop_lineup_column_defaults',
  },
  {
    up: migration_20260818_031531_add_page_seo.up,
    down: migration_20260818_031531_add_page_seo.down,
    name: '20260818_031531_add_page_seo',
  },
  {
    up: migration_20260818_054314_add_doc_seo_fields.up,
    down: migration_20260818_054314_add_doc_seo_fields.down,
    name: '20260818_054314_add_doc_seo_fields',
  },
  {
    up: migration_20260928_061711_add_pds_documents.up,
    down: migration_20260928_061711_add_pds_documents.down,
    name: '20260928_061711_add_pds_documents',
  },
  {
    up: migration_20261130_092727_nov_2026_client_edits.up,
    down: migration_20261130_092727_nov_2026_client_edits.down,
    name: '20261130_092727_nov_2026_client_edits'
  },
];
