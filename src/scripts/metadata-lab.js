const lab=document.querySelector('#metadata-lab');
if(lab){
 const records=[
 ['Peter','1592187804331222','A.csv','08:00'],
 ['Zebi','1592200952155132','A.csv','08:00'],
 ['John','1592201000000000','B.csv','09:00'],
 ['David','1592201100000000','B.csv','09:00']
 ];
 const file=lab.querySelector('[data-meta="file"]');
 const time=lab.querySelector('[data-meta="time"]');
 const filter=lab.querySelector('[data-meta-filter]');
 function row(values,tag){const tr=document.createElement('tr');for(const v of values){const cell=document.createElement(tag);cell.textContent=v;tr.append(cell)}return tr}
 function render(){
  const headers=['users','unix_ts'];
  if(file.checked)headers.push('source_file');
  if(time.checked)headers.push('source_modified_at');
  lab.querySelector('[data-meta-head]').replaceChildren(row(headers,'th'));
  const chosen=records.filter(r=>filter.value==='all'||r[2]===filter.value);
  lab.querySelector('[data-meta-body]').replaceChildren(...chosen.map(r=>row([r[0],r[1],...(file.checked?[r[2]]:[]),...(time.checked?[r[3]]:[])],'td')));
  const cols=['*'];
  if(file.checked)cols.push('_metadata.file_name AS source_file');
  if(time.checked)cols.push('_metadata.file_modification_time AS source_modified_at');
  lab.querySelector('[data-meta-sql]').textContent='SELECT '+cols.join(',\n       ')+"\nFROM read_files('/Volumes/workspace/default/raw/',\n                format => 'csv', header => true);";
  lab.querySelector('[data-meta-status]').textContent=chosen.length+' bản ghi · '+headers.length+' cột. '+(file.checked?'Tên file được giữ trong bảng.':'Tên file không được lưu thành cột.');
 }
 [file,time,filter].forEach(el=>el.addEventListener('change',render));render();
}
