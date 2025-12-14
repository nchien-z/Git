document.addEventListener('DOMContentLoaded', function() {
    // 1. CODE NAVIGATION
    const navLinks = document.querySelectorAll('.nav-link');
    const pages = document.querySelectorAll('.page');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Remove active class từ tất cả links và pages
            navLinks.forEach(l => l.classList.remove('active'));
            pages.forEach(page => page.classList.remove('active'));
            
            // Add active class cho link được click và page tương ứng
            this.classList.add('active');
            const pageId = this.getAttribute('data-page');
            
            // Xử lý trường hợp link có thể là thẻ <a> không phải nav link trên header (như btn-primary)
            if (pageId && document.getElementById(pageId)) {
                document.getElementById(pageId).classList.add('active');
            } else {
                // Nếu không có data-page, tìm id từ href (chỉ áp dụng cho các link không phải nav links chính)
                const targetId = this.getAttribute('href').substring(1);
                if (document.getElementById(targetId)) {
                     document.getElementById(targetId).classList.add('active');
                     document.querySelector(`[data-page="${targetId}"]`).classList.add('active');
                }
            }
            
            // Scroll lên đầu trang khi chuyển section
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    });

    // 2. DEBUG ẢNH VÀ TẢI ẢNH THAY THẾ
    const images = document.querySelectorAll('img');
    
    images.forEach(img => {
        // Kiểm tra khi ảnh tải thành công
        img.addEventListener('load', function() {
            console.log(`✅ Ảnh tải thành công: ${this.src}`);
            
            // Nếu là ảnh thành viên, thêm hiệu ứng
            if (this.classList.contains('member-image-img')) {
                this.style.opacity = '1';
                this.style.transform = 'scale(1)';
            }
        });
        
        // Xử lý khi ảnh lỗi
        img.addEventListener('error', function() {
            console.log(`❌ Lỗi tải ảnh: ${this.src}`);
            
            // Đánh dấu ảnh lỗi
            this.style.border = '2px solid #ff4444';
            this.style.opacity = '0.7';
            
            // Hiển thị placeholder cho ảnh quan trọng
            const parent = this.parentElement;
            
            // Ảnh logo
            if (this.classList.contains('logo-image')) {
                this.alt = 'Lỗi tải logo CLB';
                parent.innerHTML = '<div class="logo-placeholder">CLB<br>DSC</div>';
            }
            
            // Ảnh nhóm
            else if (this.classList.contains('team-image')) {
                this.alt = 'Lỗi tải ảnh nhóm';
                parent.innerHTML = '<div class="team-placeholder">BugBusters Team</div>';
            }
            
            // Ảnh thành viên (Dùng class mới 'member-image-img' trên thẻ <img>)
            else if (this.classList.contains('member-image-img')) {
                const memberName = this.alt;
                const initials = memberName.split(' ').map(n => n[0]).join(''); // Lấy chữ cái đầu
                this.alt = `Lỗi tải ảnh thành viên: ${memberName}`;
                
                // Thay thế thẻ <img> bằng placeholder, giữ lại element cha (.member-image)
                const memberImageContainer = this.parentElement;
                memberImageContainer.innerHTML = `<div class="member-placeholder">${initials}</div>`;
                memberImageContainer.style.border = '4px solid #ff4444'; // Đánh dấu lỗi
                memberImageContainer.style.boxShadow = '0 0 0 5px rgba(255, 68, 68, 0.1)';
            }
        });
        
        // Thêm hiệu ứng hover cho ảnh thành viên
        if (img.classList.contains('member-image-img')) {
            img.style.transition = 'transform 0.3s ease, opacity 0.3s ease';
            img.style.opacity = '0.9';
            
            img.addEventListener('mouseenter', function() {
                this.style.transform = 'scale(1.05)';
                this.style.opacity = '1';
            });
            
            img.addEventListener('mouseleave', function() {
                this.style.transform = 'scale(1)';
                this.style.opacity = '0.9';
            });
        }
    });

    // 3. KIỂM TRA ĐƯỜNG DẪN ẢNH KHI KHỞI ĐỘNG
    console.log(' === KIỂM TRA ĐƯỜNG DẪN ẢNH ===');
    
    // Kiểm tra ảnh logo
    const logoImg = document.querySelector('.logo-image');
    if (logoImg) {
        console.log(`Logo path: ${logoImg.src}`);
        console.log(`Logo alt: ${logoImg.alt}`);
    } else {
        console.log('Không tìm thấy ảnh logo');
    }
    
    // Kiểm tra ảnh nhóm
    const teamImg = document.querySelector('.team-image');
    if (teamImg) {
        console.log(`Team image path: ${teamImg.src}`);
        console.log(`Team image alt: ${teamImg.alt}`);
    } else {
        console.log('⚠️ Không tìm thấy ảnh nhóm');
    }
    
    // Kiểm tra ảnh thành viên
    const memberImgs = document.querySelectorAll('.member-image-img');
    console.log(` Tổng số ảnh thành viên: ${memberImgs.length}`);
    memberImgs.forEach((img, index) => {
        console.log(`Thành viên ${index + 1}: ${img.alt} - ${img.src}`);
    });

    // 4. TẠO PLACEHOLDER STYLE NẾU ẢNH LỖI (Sử dụng style hiện đại hơn)
    const style = document.createElement('style');
    style.textContent = `
        .logo-placeholder {
            width: 40px;
            height: 40px;
            background: #4285f4; /* Blue */
            color: white;
            border-radius: 6px;
            display: flex;
            align-items: center;
            justify-content: center;
            font-weight: bold;
            font-size: 10px;
            text-align: center;
            line-height: 1.2;
            padding: 2px;
        }
        
        .team-placeholder {
            width: 100%;
            height: 100%;
            background: linear-gradient(135deg, #4285f4, #34a853);
            color: white;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 1.8rem;
            font-weight: bold;
            text-shadow: 1px 1px 4px rgba(0,0,0,0.4);
            padding: 20px;
        }
        
        .member-placeholder {
            width: 100%;
            height: 100%;
            background: linear-gradient(135deg, #fbbc05, #ff4444); /* Yellow/Red for error */
            color: white;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 2.2rem;
            font-weight: bold;
            box-shadow: 0 4px 8px rgba(0,0,0,0.1);
        }
    `;
    document.head.appendChild(style);

    // 5. TÍNH NĂNG THÊM: LOADING ANIMATION CHO ẢNH
    const addLoadingAnimation = () => {
        images.forEach(img => {
            if (!img.complete) {
                img.style.opacity = '0';
                img.style.transition = 'opacity 0.5s ease';
                
                const handleLoad = () => {
                    img.style.opacity = '1';
                    img.removeEventListener('load', handleLoad); // Chỉ chạy một lần
                };
                
                img.addEventListener('load', handleLoad);
            }
        });
    };
    
    addLoadingAnimation();

    // 6. LOG THÔNG TIN TRANG
    console.log(' ✨ Trang đã được khởi chạy thành công!');
    console.log(` Tổng số sections: ${pages.length}`);
    console.log(` Tổng số navigation links: ${navLinks.length}`);
    console.log(` Tổng số ảnh: ${images.length}`);
});