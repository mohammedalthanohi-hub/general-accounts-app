import { Filesystem, Directory } from '@capacitor/filesystem';
import { Share } from '@capacitor/share';
window.NativeBackup = {
  async save(payload, fileName) {
    const encoded = btoa(unescape(encodeURIComponent(payload)));
    const result = await Filesystem.writeFile({
      path: fileName,
      data: encoded,
      directory: Directory.Documents,
      recursive: true
    });
    await Share.share({
      title: 'نسخة الحسابات العامة',
      text: 'ملف النسخة الاحتياطية',
      url: result.uri,
      dialogTitle: 'حفظ النسخة الاحتياطية'
    });
    return result;
  }
};