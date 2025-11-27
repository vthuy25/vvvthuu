// Lấy tham chiếu đến phần tử div có id="image"
const previewDiv = document.getElementById('image');

/**
 * Hàm upDate: Phản hồi khi chuột di chuyển qua hình ảnh nhỏ (mouseover).
 * @param {HTMLImageElement} previewPic - Phần tử hình ảnh nhỏ (this) được truyền vào.
 */
function upDate(previewPic) {
    // console.log("Sự kiện upDate được kích hoạt!"); // Bước 1: Kiểm tra sự kiện
    
    // Lấy thông tin alt và source
    const altText = previewPic.alt;
    const imgSrc = previewPic.src;
    
    // console.log("Alt Text: ", altText); // Bước 2: In ra alt
    // console.log("Image Source: ", imgSrc); // Bước 2: In ra source
    
    // 1. Cập nhật văn bản của phần tử #image (text content)
    // Sử dụng altText làm mô tả mới
    previewDiv.textContent = altText; 
    
    // 2. Cập nhật hình nền của phần tử #image (background-image)
    previewDiv.style.backgroundImage = `url('${imgSrc}')`;
    
    // 3. Đảm bảo văn bản mới nổi bật trên hình nền
    previewDiv.style.color = 'white'; 
    previewDiv.style.lineHeight = '300px'; 
}

/**
 * Hàm unDo: Phản hồi khi chuột rời khỏi hình ảnh nhỏ (mouseout).
 */
function unDo() {
    // console.log("Sự kiện unDo được kích hoạt!");
    
    // 1. Cập nhật url cho hình ảnh nền trở lại giá trị ban đầu (url('')).
    previewDiv.style.backgroundImage = "url('')";
    
    // 2. Cập nhật văn bản của div #image trở lại văn bản gốc.
    previewDiv.textContent = "Di chuột qua hình ảnh bên dưới để hiển thị tại đây";
    
    // 3. Khôi phục kiểu dáng văn bản
    previewDiv.style.color = '#555';
}