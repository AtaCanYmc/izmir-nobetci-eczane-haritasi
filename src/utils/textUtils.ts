// "ÇİĞLİ" ile "çiğli", "YENI FILIZ" ile "yeni filiz" eşleşsin diye noktalı/noktasız i ayrımını kaldırır.
export const normalizeForSearch = (text: string): string =>
    text.toLocaleLowerCase('tr-TR').replace(/ı/g, 'i');

// 02324337033 -> 0232 433 70 33. Beklenen 11 haneli biçimin dışındaki değerler olduğu gibi döner.
export const formatPhone = (phone: string): string =>
    phone.trim().replace(/^(0\d{3})(\d{3})(\d{2})(\d{2})$/, '$1 $2 $3 $4');
