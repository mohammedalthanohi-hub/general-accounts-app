import { Filesystem, Directory } from '@capacitor/filesystem';
import { Share } from '@capacitor/share';
import * as XLSX from 'xlsx';

async function saveDocument(payload, fileName, mimeType = 'application/json') {
  const encoded = btoa(unescape(encodeURIComponent(payload)));
  const result = await Filesystem.writeFile({
    path: fileName,
    data: encoded,
    directory: Directory.Documents,
    recursive: true
  });
  await Share.share({
    title: fileName,
    text: 'تم إنشاء الملف. اختر حفظ في الملفات أو مشاركته.',
    url: result.uri,
    dialogTitle: 'حفظ الملف'
  });
  return result;
}

async function saveExcel(rows, fileName) {
  const worksheet = XLSX.utils.aoa_to_sheet(rows);
  worksheet['!cols'] = [
    { wch: 7 }, { wch: 14 }, { wch: 18 }, { wch: 20 }, { wch: 20 },
    { wch: 30 }, { wch: 14 }, { wch: 14 }, { wch: 16 }, { wch: 16 }, { wch: 16 }
  ];
  worksheet['!views'] = [{ rightToLeft: true, state: 'frozen', ySplit: 1 }];
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, 'تقرير الحسابات');
  const base64 = XLSX.write(workbook, { bookType: 'xlsx', type: 'base64', compression: true });
  const result = await Filesystem.writeFile({
    path: fileName,
    data: base64,
    directory: Directory.Documents,
    recursive: true
  });
  await Share.share({
    title: fileName,
    text: 'تم إنشاء تقرير Excel. اختر حفظ في الملفات أو مشاركته.',
    url: result.uri,
    dialogTitle: 'حفظ تقرير Excel'
  });
  return result;
}

window.NativeBackup = {
  async save(payload, fileName, mimeType) {
    return saveDocument(payload, fileName, mimeType);
  },
  async exportExcel(rows, fileName) {
    return saveExcel(rows, fileName);
  }
};
