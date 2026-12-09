'use strict';
// Ekstensi yang boleh diupload + MIME-nya
const MIME = {
  jpg: 'image/jpeg', jpeg: 'image/jpeg', png: 'image/png', gif: 'image/gif', webp: 'image/webp',
  avif: 'image/avif', bmp: 'image/bmp', ico: 'image/x-icon', svg: 'image/svg+xml',
  mp4: 'video/mp4', webm: 'video/webm', mov: 'video/quicktime', mkv: 'video/x-matroska', m4v: 'video/x-m4v',
  mp3: 'audio/mpeg', wav: 'audio/wav', ogg: 'audio/ogg', m4a: 'audio/mp4', flac: 'audio/flac',
  pdf: 'application/pdf', doc: 'application/msword',
  docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  xls: 'application/vnd.ms-excel',
  xlsx: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  ppt: 'application/vnd.ms-powerpoint',
  pptx: 'application/vnd.openxmlformats-officedocument.presentationml.presentation',
  txt: 'text/plain; charset=utf-8', md: 'text/plain; charset=utf-8', csv: 'text/csv; charset=utf-8',
  json: 'application/json; charset=utf-8',
  zip: 'application/zip', rar: 'application/vnd.rar', '7z': 'application/x-7z-compressed',
  tar: 'application/x-tar', gz: 'application/gzip'
};
const INLINE = new Set(['jpg','jpeg','png','gif','webp','avif','bmp','ico','svg','mp4','webm','mov','m4v','mp3','wav','ogg','m4a','flac','pdf','txt','md','csv','json']);
const NAME_RE = /^[a-z0-9]{6,10}-[a-f0-9]{6}-[A-Za-z0-9._-]{1,80}$/;
const CHUNK = 3 * 1024 * 1024;        // ukuran potongan upload (batas body Vercel ~4.5MB)
const MAX_TOTAL = 100 * 1024 * 1024;  // maksimal total file

function extOf(name) {
  const m = /\.([A-Za-z0-9]+)$/.exec(name || '');
  return m ? m[1].toLowerCase() : '';
}
module.exports = { MIME, INLINE, NAME_RE, CHUNK, MAX_TOTAL, extOf };
