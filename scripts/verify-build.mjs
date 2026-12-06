import { readFile } from 'node:fs/promises';
import assert from 'node:assert/strict';
const checks = [
 ['dist/index.html', ['Data Engineering', '01-data-engineering', '02-cloud-storage-ingestion', '03-appending-metadata-columns']],
 ['dist/lessons/01-data-engineering/index.html', ['Lakeflow', 'Medallion', 'class="quiz"']],
 ['dist/lessons/02-cloud-storage-ingestion/index.html', ['CTAS', 'COPY INTO', 'Auto Loader', 'id="sim"', 'class="quiz"']],
 ['dist/lessons/03-appending-metadata-columns/index.html', ['_metadata.file_name', '_metadata.file_modification_time', 'id="metadata-lab"', 'class="quiz"']],
];
for (const [path, markers] of checks) {
 const html = await readFile(path, 'utf8');
 for (const marker of markers) assert.ok(html.includes(marker), path + ' missing ' + marker);
 console.log('OK', path);
}
