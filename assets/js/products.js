const defaultProducts = [
    {
        id: 1,
        name: "Lavender - Oải Hương Pháp",
        category: "ĐƠN HƯƠNG",
        description: "Giúp thư giãn sâu và cải thiện giấc ngủ.",
        price: "285.000đ",
        image: "assets/images/img_f345bb43.png",
        benefits: ["Ngủ ngon", "Giảm stress"],
        scent_group: "Hoa"
    },
    {
        id: 2,
        name: "Deep Sleep - Ngủ Ngon",
        category: "HỖN HỢP",
        description: "Hỗn hợp Lavender, Cedarwood & Chamomile.",
        price: "420.000đ",
        image: "assets/images/img_5a251904.png",
        benefits: ["Ngủ ngon"],
        scent_group: "Hoa"
    },
    {
        id: 3,
        name: "Lemongrass - Sả Chanh",
        category: "ĐƠN HƯƠNG",
        description: "Khử khuẩn, đuổi côn trùng và làm sạch không khí.",
        price: "195.000đ",
        image: "assets/images/img_8af47aac.png",
        benefits: ["Giảm stress"],
        scent_group: "Cam chanh"
    },
    {
        id: 4,
        name: "Eucalyptus - Khuynh Diệp",
        category: "ĐƠN HƯƠNG",
        description: "Hỗ trợ hệ hô hấp và làm dịu cơn ho.",
        price: "250.000đ",
        image: "assets/images/img_77e924fd.png",
        benefits: ["Tập trung"],
        scent_group: "Thảo mộc"
    },
    {
        id: 5,
        name: "Zen Focus - Tập Trung",
        category: "HỖN HỢP",
        description: "Hỗn hợp Rosemary, Peppermint & Lemon.",
        price: "385.000đ",
        image: "assets/images/img_fc099990.png",
        benefits: ["Tập trung"],
        scent_group: "Thảo mộc"
    },
    {
        id: 6,
        name: "Rose Otto - Hoa Hồng",
        category: "ĐƠN HƯƠNG",
        description: "Nữ hoàng của các loại tinh dầu, dưỡng da chuyên sâu.",
        price: "1.250.000đ",
        image: "assets/images/img_0f67db34.png",
        benefits: ["Làm đẹp & Da"],
        scent_group: "Hoa"
    }
];

function initProducts() {
    const existing = localStorage.getItem('phamgia_products');
    if (!existing) {
        localStorage.setItem('phamgia_products', JSON.stringify(defaultProducts));
    } else {
        // Upgrade logic: if products exist but lack benefits/scent_group, merge them from defaults
        const currentProducts = JSON.parse(existing);
        const upgradedProducts = currentProducts.map(p => {
            const defaultP = defaultProducts.find(dp => dp.id === p.id);
            if (defaultP && (!p.benefits || !p.scent_group)) {
                return { ...p, benefits: defaultP.benefits, scent_group: defaultP.scent_group };
            }
            return p;
        });
        localStorage.setItem('phamgia_products', JSON.stringify(upgradedProducts));
    }
}

function getProducts() {
    initProducts();
    return JSON.parse(localStorage.getItem('phamgia_products'));
}

function saveProducts(products) {
    localStorage.setItem('phamgia_products', JSON.stringify(products));
}

function addProduct(product) {
    const products = getProducts();
    product.id = Date.now();
    products.push(product);
    saveProducts(products);
}

function updateProduct(updatedProduct) {
    let products = getProducts();
    products = products.map(p => p.id === updatedProduct.id ? updatedProduct : p);
    saveProducts(products);
}

function deleteProduct(id) {
    let products = getProducts();
    products = products.filter(p => p.id !== id);
    saveProducts(products);
}
