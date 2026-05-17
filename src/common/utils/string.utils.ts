/**
 * Chuyển đổi chuỗi tiếng Việt có dấu thành chuỗi không dấu, cách nhau bằng gạch ngang
 * @param str Chuỗi cần slugify
 * @returns slug string
 */
export function slugify(str: string): string {
  str = str.toLowerCase();
  str = str.replace(/à|á|ạ|ả|ã|â|ầ|ấ|ậ|ẩ|ẫ|ă|ằ|ắ|ặ|ẳ|ẵ/g, 'a');
  str = str.replace(/è|é|ẹ|ẻ|ẽ|ê|ề|ế|ệ|ể|ễ/g, 'e');
  str = str.replace(/ì|í|ị|ỉ|ĩ/g, 'i');
  str = str.replace(/ò|ó|ọ|ỏ|õ|ô|ồ|ố|ộ|ổ|ỗ|ơ|ờ|ớ|ợ|ở|ỡ/g, 'o');
  str = str.replace(/ù|ú|ụ|ủ|ũ|ư|ừ|ứ|ự|ử|ữ/g, 'u');
  str = str.replace(/ỳ|ý|ỵ|ỷ|ỹ/g, 'y');
  str = str.replace(/đ/g, 'd');
  str = str.replace(/[^a-z0-9 -]/g, ''); // Xóa các ký tự đặc biệt
  str = str.replace(/\s+/g, '-'); // Thay khoảng trắng bằng gạch ngang
  str = str.replace(/-+/g, '-'); // Xóa nhiều gạch ngang liên tiếp
  return str.trim();
}
