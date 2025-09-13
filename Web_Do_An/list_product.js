// Lấy menu và các phần tử li
const menu = document.querySelector('.menu_list');
const menuItems = menu.querySelectorAll('.list_item-link');

// Lấy trạng thái lưu trữ trước đó hoặc mặc định
// const savedState = localStorage.getItem('activeMenuItem') || 'link1';
// const activeMenuItem = menu.querySelector(`#${savedState}`);

// Kích hoạt menu item được lưu trữ
if (activeMenuItem) {
    activeMenuItem.classList.add('active');
}

// Xử lý sự kiện click
menuItems.forEach(item => {
    item.addEventListener('click', function(event) {
        event.preventDefault(); // Ngăn chặn hành động mặc định của thẻ a

        // Loại bỏ lớp 'active' từ tất cả các phần tử
        menuItems.forEach(function(menuItem) {
            menuItem.classList.remove('active');
        });

        // Thêm lớp 'active' vào phần tử được click
        this.classList.add('active');

        // Lưu trạng thái vào localStorage
        const id = this.getAttribute('id');
        localStorage.setItem('activeMenuItem', id);
    });
});


// ---------BỘ LỌC SẢN PHẨM-----------
function toggleVisibility(id) {
    var filterOptions = document.querySelectorAll('.filter-options');
    filterOptions.forEach(function(option) {
        if (option.id !== id) {
            option.style.display = 'none';
        }
    });
    
    var element = document.getElementById(id);
    if (element.style.display === "none" || element.style.display === "") {
        element.style.display = "block";
    } else {
        element.style.display = "none";
    }
}










// 
// --------------------------------------------
// // Lấy menu và các phần tử li
// const menu = document.querySelector('.menu_list');
// const menuItems = menu.querySelectorAll('.list_item-link');

// // Lấy trạng thái lưu trữ trước đó hoặc mặc định
// const savedState = localStorage.getItem('activeMenuItem') || 'link1';
// const activeMenuItem = menu.querySelector(`#${savedState}`);

// // Kích hoạt menu item được lưu trữ
// if (activeMenuItem) {
//     activeMenuItem.classList.add('active');
// }

// // Xử lý sự kiện click
// menuItems.forEach(item => {
//     item.addEventListener('click', function(event) {
//         event.preventDefault(); // Ngăn chặn hành động mặc định của thẻ a

//         // Loại bỏ lớp 'active' từ tất cả các phần tử
//         menuItems.forEach(function(menuItem) {
//             menuItem.classList.remove('active');
//         });

//         // Thêm lớp 'active' vào phần tử được click
//         this.classList.add('active');

//         // Lưu trạng thái vào localStorage
//         const id = this.getAttribute('id');
//         localStorage.setItem('activeMenuItem', id);
//     });
// });
// --------------------------------------------


// // Lấy danh sách tất cả các phần tử có class là 'list_item-link'
// const links = document.querySelectorAll('.list_item-link');

// // Lắng nghe sự kiện click trên mỗi phần tử
// links.forEach(function(link) {
//     link.addEventListener('click', function(event) {
//         event.preventDefault(); // Ngăn chặn hành động mặc định của thẻ <a>
        
//         // Loại bỏ lớp 'highlight' từ tất cả các phần tử
//         links.forEach(function(item) {
//             item.parentElement.classList.remove('highlight');
//             item.style.color = ''; // Đặt màu chữ về mặc định
//         });

//         // Thêm lớp 'highlight' vào phần tử cha của phần tử được click
//         this.parentElement.classList.add('highlight');
//         this.style.color = 'white'; // Đặt màu chữ thành màu trắng
//     });
// });

// Lấy tất cả các slide










const slides = document.querySelectorAll('.left_main-slide-item');
let currentSlide = 0;

// Hiển thị slide đầu tiên khi trang được tải
slides[currentSlide].style.display = 'block';

// Chuyển slide tiếp theo
function nextSlide() {
    slides[currentSlide].style.display = 'none';
    currentSlide = (currentSlide + 1) % slides.length;
    slides[currentSlide].style.display = 'block';
}

// Chuyển slide trước đó
function prevSlide() {
    slides[currentSlide].style.display = 'none';
    currentSlide = (currentSlide - 1 + slides.length) % slides.length;
    slides[currentSlide].style.display = 'block';
}

// Lắng nghe sự kiện click trên nút prev và next
document.querySelector('.prev').addEventListener('click', prevSlide);
document.querySelector('.next').addEventListener('click', nextSlide);

// Tự động chuyển slide sau mỗi giây
setInterval(nextSlide, 2000);

// --------------------------------product sale


// document.addEventListener('DOMContentLoaded', () => {
//     const sliderWrapper = document.querySelector('.slider-wrapper');
//     const sliderItems = document.querySelectorAll('.slider-item');
//     const nextBtn = document.querySelector('.next-btn');
//     const prevBtn = document.querySelector('.prev-btn');
//     let currentIndex = 0;

//     const updateSliderPosition = () => {
//         sliderWrapper.style.transform = `translateX(-${currentIndex * 251}px)`;
//     };

//     const nextSlide = () => {
//         if (currentIndex < sliderItems.length - 1) {
//             currentIndex++;
//         } else {
//             currentIndex = 0; // Loop back to the start
//         }
//         updateSliderPosition();
//     };

//     const prevSlide = () => {
//         if (currentIndex > 0) {
//             currentIndex--;
//         } else {
//             currentIndex = sliderItems.length - 1; // Loop back to the end
//         }
//         updateSliderPosition();
//     };

//     nextBtn.addEventListener('click', nextSlide);
//     prevBtn.addEventListener('click', prevSlide);

//     // Automatically move to the next slide every 5 seconds
//     setInterval(nextSlide, 5000);
// });


// --------------------------------------------------------------------------------------------------------------------------------

let slideIndex = 0;
const slideright = document.getElementsByClassName("rightmain_slideshow-item");

showSlides();

function showSlides() {
  let i;
  for (i = 0; i < slideright.length; i++) {
    slideright[i].style.display = "none";
  }
  slideIndex++;
  if (slideIndex > slideright.length) {slideIndex = 1}
  slideright[slideIndex - 1].style.display = "block";
  setTimeout(showSlides, 3000); // Chuyển slide tự động sau 2 giây
}

function plusSlides(n) {
  slideIndex += n;
  if (slideIndex > slideright.length) {slideIndex = 1}
  else if (slideIndex < 1) {slideIndex = slideright.length}
  for (let i = 0; i < slideright.length; i++) {
    slideright[i].style.display = "none";
  }
  slideright[slideIndex - 1].style.display = "block";
}


// dropdown-----------------------------------------------------
function myFunction() {
  document.getElementById("myDropdown").classList.toggle("show");
}

// Close the dropdown menu if the user clicks outside of it
window.onclick = function(event) {
  if (!event.target.matches('.dropbtn')) {
      var dropdowns = document.getElementsByClassName("dropdown-content");
      for (var i = 0; i < dropdowns.length; i++) {
          var openDropdown = dropdowns[i];
          if (openDropdown.classList.contains('show')) {
              openDropdown.classList.remove('show');
          }
      }
  }
}


function myFunction1() {
    document.getElementById("myDropdown1").classList.toggle("show");
  }
  
  // Close the dropdown menu if the user clicks outside of it
  window.onclick = function(event) {
    if (!event.target.matches('.dropbtn')) {
        var dropdowns = document.getElementsByClassName("dropdown-content");
        for (var i = 0; i < dropdowns.length; i++) {
            var openDropdown = dropdowns[i];
            if (openDropdown.classList.contains('show')) {
                openDropdown.classList.remove('show');
            }
        }
    }
  }


  function myFunction2() {
    document.getElementById("myDropdown2").classList.toggle("show");
  }
  
  // Close the dropdown menu if the user clicks outside of it
  window.onclick = function(event) {
    if (!event.target.matches('.dropbtn')) {
        var dropdowns = document.getElementsByClassName("dropdown-content");
        for (var i = 0; i < dropdowns.length; i++) {
            var openDropdown = dropdowns[i];
            if (openDropdown.classList.contains('show')) {
                openDropdown.classList.remove('show');
            }
        }
    }
  }




// đổi màu button ở phần product sale
document.addEventListener("DOMContentLoaded", function() {
  const menuLinks = document.querySelectorAll('.menu-link');
  
  // Mặc định: Đổi màu nền và màu chữ của liên kết đầu tiên
  menuLinks[0].style.backgroundColor = 'red';
  menuLinks[0].style.color = 'white';

  // Thêm sự kiện cho các liên kết
  menuLinks.forEach(link => {
      link.addEventListener('click', function(event) {
          event.preventDefault(); // Ngăn chặn hành vi mặc định của liên kết
          resetColors(); // Đặt lại màu nền và màu chữ của tất cả các liên kết
          link.style.backgroundColor = 'red'; // Đổi màu nền của liên kết đã chọn
          link.style.color = 'white'; // Đổi màu chữ của liên kết đã chọn
          link.style.border = '1px solid red';
      });
  });

  // Hàm để đặt lại màu nền và màu chữ của tất cả các liên kết
  function resetColors()
   {
      menuLinks.forEach(link => {
          link.style.backgroundColor = 'initial';
          link.style.color = 'black';
          link.style.border = '1px solid gainsboro';
      });
  }
});

// hover

document.addEventListener("DOMContentLoaded", function() {
  const menuLinks = document.querySelectorAll('.menu-link');

    // Mặc định: Đổi màu nền và màu chữ của liên kết đầu tiên


  // Thêm sự kiện cho các liên kết
  menuLinks.forEach(link => {
      link.addEventListener('click', function(event) {
          event.preventDefault(); // Ngăn chặn hành vi mặc định của liên kết
          resetActiveLinks(); // Đặt lại tất cả các liên kết về trạng thái không được chọn
          link.classList.add('selected'); // Đánh dấu liên kết đã chọn
      });

      // Thêm sự kiện hover vào các liên kết
      link.addEventListener('mouseenter', function() {
          if (!link.classList.contains('selected')) {
              link.style.border = '1px solid red'; // Màu border khi hover
              link.style.color = 'red';
             
          }
      });

    //123  


    //   thêm sự kiện hoover vào button ban đầu không xảy ra sự kiện hoover

      // Thêm sự kiện hover ra khỏi các liên kết
      link.addEventListener('mouseleave', function() {
          if (!link.classList.contains('selected')) {
              link.style.border = '1px solid gainsboro'; // Màu border mặc định
              link.style.color = 'black';
          }
      });
  });

  // Hàm để đặt lại tất cả các liên kết về trạng thái không được chọn
  function resetActiveLinks() {
      menuLinks.forEach(link => {
          link.classList.remove('selected'); // Gỡ bỏ đánh dấu của tất cả các liên kết
      });
  }
});






// //hoover
// document.addEventListener("DOMContentLoaded", function() {
//   const menuLinks = document.querySelectorAll('.menu-link');
  
//   // Mặc định: Đổi màu nền và màu chữ của liên kết đầu tiên
//   let selectedLink = menuLinks[0];
//   selectedLink.style.backgroundColor = 'red';
//   selectedLink.style.color = 'white';
//   selectedLink.style.border = '1px solid red';

//   // Thêm sự kiện cho các liên kết
//   menuLinks.forEach(link => {
//       link.addEventListener('click', function(event) {
//           event.preventDefault(); // Ngăn chặn hành vi mặc định của liên kết
//           resetColors(); // Đặt lại màu nền và màu chữ của tất cả các liên kết
//           link.style.backgroundColor = 'red'; // Đổi màu nền của liên kết đã chọn
//           link.style.color = 'white'; // Đổi màu chữ của liên kết đã chọn
//           link.style.border = '1px solid red';
//           selectedLink = link; // Cập nhật liên kết đang được chọn
//       });
//   });

//   // Hàm để đặt lại màu nền và màu chữ của tất cả các liên kết
//   function resetColors() {
//       menuLinks.forEach(link => {
//           link.style.backgroundColor = 'initial';
//           link.style.color = 'black';
//           link.style.border = '1px solid gainsboro';
//       });
//   }
// });



 // Function to toggle the search form
 



document.addEventListener('DOMContentLoaded', function() {
    const wrapper = document.querySelector('.slider-wrapper');
    const items = document.querySelectorAll('.slider-item');
    const nextBtn = document.querySelector('.next-btn');
    const prevBtn = document.querySelector('.prev-btn');
    const itemWidth = 252.25; // Chiều rộng của một item
    let currentTransform = 0;
    
    function moveSlider() {
        wrapper.style.transform = `translateX(${currentTransform}px)`;
    }

    nextBtn.addEventListener('click', function() {
        if (currentTransform - itemWidth >= -((items.length) * itemWidth)) {
            currentTransform -= itemWidth;
        } else {
            currentTransform = 0;
        }
        moveSlider();
    });

    prevBtn.addEventListener('click', function() {
        if (currentTransform + itemWidth <= 0) {
            currentTransform += itemWidth;
        } else {
            currentTransform = -(items.length - 1) * itemWidth;
        }
        moveSlider();
    });
});





// document.addEventListener('DOMContentLoaded', function() {
//     const registerButton = document.getElementById('registerButton');

//     registerButton.addEventListener('click', function() {
//         const email = document.getElementById('email').value;
//         const password = document.getElementById('password').value;
//         const confirmPassword = document.getElementById('confirmPassword').value;

//         if (password !== confirmPassword) {
//             alert('Mật khẩu nhập lại không khớp!');
//             return;
//         }

//         const userData = {
//             email: email,
//             password: password
//         };

//         fetch('user.txt', {
//             method: 'POST',
//             headers: {
//                 'Content-Type': 'application/json'
//             },
//             body: JSON.stringify(userData)
//         })
//         .then(response => response.json())
//         .then(data => {
//             if (data.success) {
//                 alert('Đăng ký thành công!');
//                 // Chuyển hướng hoặc xử lý sau khi đăng ký thành công
//             } else {
//                 alert('Đăng ký thất bại: ' + data.message);
//             }
//         })
//         .catch(error => {
//             console.error('Error:', error);
//             alert('Đã xảy ra lỗi. Vui lòng thử lại sau.');
//         });
//     });
// });


// var isDateSupported = function () {
//     var input = document.createElement('input');
//     var value = 'a';
//     input.setAttribute('type', 'date');
//     input.setAttribute('value', value);
//     return (input.value !== value);
// };

// if (isDateSupported()) {
//     document.documentElement.className += ' supports-date';
// }




//đăng ký/đăng nhập
// document.getElementById('auth_form-icon').onclick = function()
// {
//     var hiddenElement = document.getElementById('auth_form-container');
//             if (hiddenElement.style.display === 'none') {
//                 hiddenElement.style.display = 'block';
//             } else {
//                 hiddenElement.style.display = 'none';
//             }
        
// }

var modal = document.getElementById('auth_form-container');

window.onclick = function(event) {
    if (event.target == modal) {
        modal.style.display = "none";
    }
}





// search form
var modal = document.getElementById('search_form-container');

window.onclick = function(event) {
    if (event.target == modal) {
        modal.style.display = "none";
    }
}



   
window.addEventListener('scroll', function() {
    var leftMain = document.getElementById('leftMain');
    var headerHeight = document.querySelector('.header').offsetHeight;
    if (window.scrollY >= headerHeight) {
        leftMain.classList.add('fixed');
    } else {
        leftMain.classList.remove('fixed');
    }
});




















