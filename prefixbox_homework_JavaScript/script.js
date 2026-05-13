document.addEventListener('DOMContentLoaded', () => {
    const saleCheckbox = document.querySelector('.sale');
    const orderSelect = document.querySelector('.order');
    const productsContainer = document.querySelector('.products');
    const products = Array.from(document.querySelectorAll('.product'));

    const getPrice = (product) => {
        const priceText = product.querySelector('.product-price').textContent;
        return parseInt(priceText.replace(/[^0-9]/g, ''), 10);
    };

    const getName = (product) => {
        return product.querySelector('.product-name').textContent.trim();
    };

    const sortProducts = () => {
        const sortType = orderSelect.value;

        products.sort((a, b) => {
            if (sortType === "0") {
                return getPrice(a) - getPrice(b);
            } else if (sortType === "1") {
                return getPrice(b) - getPrice(a);
            } else if (sortType === "2") {
                return getName(a).localeCompare(getName(b));
            } else if (sortType === "3") {
                return getName(b).localeCompare(getName(a));
            }
        });

        products.forEach(product => productsContainer.appendChild(product));
    };

    sortProducts();

    orderSelect.addEventListener('change', sortProducts);

    saleCheckbox.addEventListener('change', (e) => {
        const showOnlySale = e.target.checked;

        products.forEach(product => {
            const hasOldPrice = product.querySelector('.product-old-price') !== null;

            if (showOnlySale && !hasOldPrice) {
                product.style.display = 'none';
            } else {
                product.style.display = '';
            }
        });
    });
});
