var tabBtns = document.querySelectorAll('.tab-btn');
var tabContents = document.querySelectorAll('.tab-content');

function showTab(tabId) {
    tabContents.forEach(function(section) {
        section.classList.remove('active');
    });  
    tabBtns.forEach(function(btn) {
        btn.classList.remove('active');
    }); 

    var target = document.getElementById(tabId);
    if (target) {
        target.classList.add('active');
    }

    tabBtns.forEach(function(btn) {
        if (btn.getAttribute('data-tab') === tabId) {
            btn.classList.add('active');
        }
    });

    if (tabId === 'languages') {
        animateLangBars();
    }
}

tabBtns.forEach(function(btn) {
    btn.addEventListener('click', function() {
        var tab = btn.getAttribute('data-tab');
        showTab(tab);
    });
});

function animateLangBars() {
    var fills = document.querySelectorAll('.lang-fill');
    fills.forEach(function(fill) {
        fill.style.width = '0';
    });
    setTimeout(function() {
        fills.forEach(function(fill) {
            var target = fill.getAttribute('data-width');
            fill.style.width = target + '%';
        });
    }, 80);
}