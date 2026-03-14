
let searchInput = document.getElementById('searchInput');
let searchClear = document.getElementById('searchClear');
let filterBtns = document.querySelectorAll('.filter-btn');
let productCards = document.querySelectorAll('.container-card');
let resultCount = document.getElementById('resultCount');


let filterProducts = () => {

    let searchTerm = searchInput.value.toLowerCase();

    let activeFilter = "all";

    filterBtns.forEach((btn) => {

        if (btn.getAttribute("class") === "filter-btn active") {
            activeFilter = btn.getAttribute("data-filter");
        }
    });

    let visibleCount = 0;

    productCards.forEach((card) => {

        let productName = card.querySelector('.product-name').textContent.toLowerCase();
        let productCategory = card.querySelector('.product-category').textContent.toLowerCase();

        let matchesSearch = productName.includes(searchTerm);

        let matchesFilter = false;

        if (activeFilter === 'all') {
            matchesFilter = true;
        } else if (activeFilter === 'tshirt' && productCategory === 't-shirt') {

            matchesFilter = true;
        } else if (productCategory === activeFilter) {

            matchesFilter = true;
        }

        if (matchesSearch && matchesFilter) {
            card.style.display = 'block';

            visibleCount = visibleCount + 1;
        } else {

            card.style.display = 'none';
        }
    });

    resultCount.innerHTML = `Showing <strong>${visibleCount}</strong> products`;
}

searchInput.addEventListener('input', () => {

    if (searchInput.value !== "") {
        searchClear.style.display = 'block';
    } else {
        searchClear.style.display = 'none';
    }

    filterProducts();
});

searchClear.addEventListener('click', () => {
    searchInput.value = '';
    searchClear.style.display = 'none';
    filterProducts();
});

filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {

        filterBtns.forEach((b) => {
            b.setAttribute('class', 'filter-btn');
        });

        btn.setAttribute('class', 'filter-btn active');

        filterProducts();
    });
});

filterProducts();