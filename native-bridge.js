import { Filesystem, Directory } from '@capacitor/filesystem';
import { Share } from '@capacitor/share';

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

window.NativeBackup = {
  async save(payload, fileName, mimeType) {
    return saveDocument(payload, fileName, mimeType);
  }
};