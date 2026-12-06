import Platform from '../lessons/01-data-engineering.astro';
import Ingestion from '../lessons/02-cloud-storage-ingestion.astro';
import Metadata from '../lessons/03-appending-metadata-columns.astro';

export const lessons = [
  { id: '01', slug: '01-data-engineering', title: 'Data Engineering in Databricks', short: 'Platform overview', summary: 'Lakeflow, Spark, Unity Catalog, Delta Lake và Medallion Architecture.', component: Platform },
  { id: '02', slug: '02-cloud-storage-ingestion', title: 'Data Ingestion from Cloud Storage', short: 'Cloud ingestion', summary: 'CTAS, COPY INTO, Auto Loader, metadata và rescued data.', component: Ingestion },
  { id: '03', slug: '03-appending-metadata-columns', title: 'Appending Metadata Columns on Ingest', short: 'File metadata', summary: 'Bảo toàn nguồn gốc bản ghi với _metadata, file_name và file_modification_time.', component: Metadata },
];
