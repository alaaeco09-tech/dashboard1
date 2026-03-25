let sidebar = document.getElementById("sidebar");
let content = document.querySelector("#content");
let toggle_sidebar = document.querySelector("#sidebar-toggle");

toggle_sidebar.addEventListener("click", () => {
    let sidebarRight = window.getComputedStyle(sidebar).right;

    if (window.innerWidth > 767) {
        if (sidebarRight == "0px") {
            sidebar.style.right = "-250px";
            content.style.marginRight = "0";
        } else {
            sidebar.style.right = "0";
            content.style.marginRight = "250px";
        }
    } else {
        if (sidebarRight == "0px") {
            sidebar.style.right = "-250px";
        } else {
            sidebar.style.right = "0px";
        }
    }
});

// toggle_sidebar.addEventListener("click", () => {
//     // الحصول على العرض الفعلي للشريط الجانبي
    
//     let sidebarWidth = window.getComputedStyle(sidebar).width;
//     if (sidebarWidth === "250px") {
//         sidebar.style.width = "0";
        
//         content.style.marginRight = "0"; // تم تصحيح marginright إلى marginRight
//     } else {
//         sidebar.style.width = "250px";
//         content.style.marginRight = "250px"; // تم تصحيح marginright إلى marginRight
//     }
// });

let messagesarea = document.getElementById('messages-area')
let messagescontainer = document.getElementById('messages-container')

messagescontainer.addEventListener("click" , function(){
    messagesarea.style.display = messagesarea.style.display === "block" ? "none" : "block";
});


const commentToggle = document.getElementById('comment-toggle');
const commentsMenu = document.getElementById('comments-menu');

commentToggle.addEventListener('click', function(e) {
    e.stopPropagation(); // منع إغلاق القائمة فور الضغط عليها
    
    // تبديل الظهور (Toggle)
    const isVisible = commentsMenu.style.display === 'block';
    commentsMenu.style.display = isVisible ? 'none' : 'block';
    
    // إغلاق قائمة الرسائل إذا كانت مفتوحة لضمان التنسيق
    if(document.getElementById('messages-area')) {
        document.getElementById('messages-area').style.display = 'none';
    }
});

// إغلاق القائمة عند الضغط في أي مكان خارجها
document.addEventListener('click', function() {
    commentsMenu.style.display = 'none';
});


const bellBtn = document.getElementById('bell-btn');
const bellDropdown = document.getElementById('bell-dropdown');

// عند الضغط على الجرس
bellBtn.addEventListener('click', function(e) {
    e.stopPropagation(); // لمنع إغلاق القائمة فوراً
    bellDropdown.classList.toggle('show-bell');
});

// إغلاق القائمة عند الضغط خارجها
document.addEventListener('click', function(e) {
    if (!bellDropdown.contains(e.target) && !bellBtn.contains(e.target)) {
        bellDropdown.classList.remove('show-bell');
    }
});


// new DataTable('#example');

new DataTable('#example', {
    responsive: true,
    
    buttons: [
        {
            extend:'copy',
            text: 'نسخ'
        },{
            extend:'excel',
            text: 'اكسل'
        },{
            extend:'pdf',
            text: 'ملف'
        },{
            extend:'print',
            text: 'طباعة'
        } 
       
    ],
    layout: {
        topStart: 'buttons'
    }
});

