import React, { useState } from 'react';
import { FaHeart, FaShoppingCart } from 'react-icons/fa';

const allProducts = [
    // ----------------- FASHION -----------------
    {
        name: 'Men Opaque Casual Shirt',
        brand: 'CLAOUTIS',
        price: '₹799',
        discount: '10%',
        category: 'FASHION',
        image: 'https://serviceapi.spicezgold.com/download/1742463096955_hbhb1.jpg',
    },
    {
        name: 'Comfort Cuban Collar Shirt',
        brand: 'Campus Sutra',
        price: '₹999',
        discount: '14%',
        category: 'FASHION',
        image: 'https://serviceapi.spicezgold.com/download/1742462909156_gdgd1.jpg',
    },
    {
        name: 'Cotton Stripe Shirt',
        brand: 'Allen Solly',
        price: '₹899',
        discount: '10%',
        category: 'FASHION',
        image: 'https://serviceapi.spicezgold.com/download/1742462729828_zoom_0-1673275594.webp',
    },
    {
        name: 'Embroidered Satin Saree',
        brand: 'All About You',
        price: '₹1199',
        discount: '13%',
        category: 'FASHION',
        image:
            'https://serviceapi.spicezgold.com/download/1742462552739_siril-georgette-pink-color-saree-with-blouse-piece-product-images-rvrk9p11sk-0-202308161432.webp',
    },
    {
        name: 'Floral Beads Saree',
        brand: 'Koskii',
        price: '₹1599',
        discount: '8%',
        category: 'FASHION',
        image:
            'https://serviceapi.spicezgold.com/download/1742462383488_siril-georgette-brown-color-saree-with-blouse-piece-product-images-rvegeptjtj-3-202308161432.webp',
    },
    {
        name: 'Women’s Pink Kurta Set',
        brand: 'Koskii',
        price: '₹1599',
        discount: '8%',
        category: 'FASHION',
        image:
            'https://serviceapi.spicezgold.com/download/1742451878625_gosriki-women-s-pink-ethnic-motifs-printed-kurta-with-trouser-dupatta-product-images-rvpkyh5qdr-4-202310141511.jpg',
    },

    // ----------------- ELECTRONICS -----------------
    {
        name: 'Smart LED TV',
        brand: 'Samsung',
        price: '₹25,999',
        discount: '22%',
        category: 'ELECTRONICS',
        image: 'data:image/jpeg;base64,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',
    },
    {
        name: 'Bluetooth Headphones',
        brand: 'Boat',
        price: '₹1,299',
        discount: '17%',
        category: 'ELECTRONICS',
        image: 'data:image/jpeg;base64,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',
    },
    {
        name: 'Laptop',
        brand: 'HP',
        price: '₹45,999',
        discount: '17%',
        category: 'ELECTRONICS',
        image: 'https://serviceapi.spicezgold.com/download/1749796696345_hp-15s-fr5012tu-standard-laptop-intel-core-i3-1215u-8-gb-512-gb-ssd-intel-uhd-graphics-windows-11-home-mso-fhd-39-6cm-15-6-inch-digital-o494421633-p609466420-0-202407041151.webp',
    },
    {
        name: 'IPhone 15',
        brand: 'Apple',
        price: '₹45,999',
        discount: '17%',
        category: 'ELECTRONICS',
        image: 'https://serviceapi.spicezgold.com/download/1742446875533_app3.jpeg',
    },
    {
        name: 'Jiobook 11',
        brand: 'JIO',
        price: '₹45,999',
        discount: '17%',
        category: 'ELECTRONICS',
        image: 'https://serviceapi.spicezgold.com/download/1742443661874_jiobook-11-2023-ultimate-learning-partner-nb1112mm-blu-4g-lte-mediatek-2-0-ghz-octa-core-4-gb-lpddr4-64-gb-emmc-jioos-expandable-256-gb-29-46-cm-11-6-inch-digital-o491894913-p609664147-0-202408281600.webp',
    },
    {
        name: 'Techno POP',
        brand: 'Techno Mobiles',
        price: '₹45,999',
        discount: '17%',
        category: 'ELECTRONICS',
        image: 'https://serviceapi.spicezgold.com/download/1742443577860_tecno-pop-8-64-gb-4-gb-ram-black-mobile-phone-digital-o494351909-p607019073-0-202405071920.webp',
    },

    // ----------------- BAGS -----------------
    {
        name: 'Leather Sling Bag',
        brand: 'Baggit',
        price: '₹899',
        discount: '12%',
        category: 'BAGS',
        image: 'https://serviceapi.spicezgold.com/download/1742447215242_blubags-waterproof-school-backpack-36-l-laptop-bag-college-backpack-school-bag-product-images-rvxyzquw2b-2-202312201359.webp',
    },
    {
        name: 'Leather Sling Bag',
        brand: 'Baggit',
        price: '₹899',
        discount: '12%',
        category: 'BAGS',
        image: 'https://serviceapi.spicezgold.com/download/1742447169245_blubags-40l-men-backpack-school-bag-college-bag-office-bag-laptop-bag-grey-product-images-rvamcbxklo-0-202303100916.webp',
    },
    {
        name: 'Leather Sling Bag',
        brand: 'Baggit',
        price: '₹899',
        discount: '12%',
        category: 'BAGS',
        image: 'https://serviceapi.spicezgold.com/download/1742446102500_fytona-medium-laptop-backpack-light-weight-for-school-collage-office-tuition-and-picnic-waterproof-backpack-grey-25-l-product-images-rvyoumccae-0-202402141853.jpg',
    },
    {
        name: 'Bag',
        brand: 'Baggit',
        price: '₹899',
        discount: '12%',
        category: 'BAGS',
        image: 'https://serviceapi.spicezgold.com/download/1742443970283_ksc-khatushyam-collection-black-pu-for-women-handheld-bag-product-images-rvkg3apiuk-0-202405282358.webp',
    },
    {
        name: 'Leather Sling Bag',
        brand: 'Baggit',
        price: '₹899',
        discount: '12%',
        category: 'BAGS',
        image: 'https://serviceapi.spicezgold.com/download/1742447011143_blubags-40l-polyester-men-fashion-school-college-laptop-bag-t-blue-product-images-rvwphzakkr-0-202303111245.webp',
    },
    {
        name: 'ladies bag',
        brand: 'Baggit',
        price: '₹899',
        discount: '12%',
        category: 'BAGS',
        image: 'https://serviceapi.spicezgold.com/download/1742443767997_ksc-khatushyam-collection-red-pu-for-women-handheld-bag-product-images-rvvxdnkjfy-0-202405290001.webp',
    },

    // ----------------- FOOTWEAR -----------------
{
  name: 'Air Max Sneakers',
  brand: 'Nike',
  price: '₹2,999',
  discount: '15%',
  category: 'FOOTWEAR',
  image: 'https://serviceapi.spicezgold.com/download/1742445116899_file_1734774478545_1017934b-ebb7-4394-ab4e-8033671295541721124227083ASTEROIDMenColourblockedSuedeSneakers1.jpg',
},
{
  name: 'Slliper',
  brand: 'Adidas',
  price: '₹3,499',
  discount: '20%',
  category: 'FOOTWEAR',
  image: 'https://serviceapi.spicezgold.com/download/1742444094460_aqualite-mens-black-grey-slider-product-images-rvlx7wvjex-0-202305251453.webp',
},
{
  name: 'Slip-on Canvas Shoes',
  brand: 'Puma',
  price: '₹1,899',
  discount: '10%',
  category: 'FOOTWEAR',
  image: 'https://serviceapi.spicezgold.com/download/1742444228137_birde-men-flesxible-soft-lightweight-comfortable-regular-wear-walking-outdoor-blue-sports-shoes-product-images-rvyf1bc9bl-0-202310121801.jpg',
},
{
  name: 'Paragon Slippers',
  brand: 'Red Tape',
  price: '₹2,199',
  discount: '18%',
  category: 'FOOTWEAR',
  image: 'https://serviceapi.spicezgold.com/download/1742445932012_paragon-puk7014l-women-sandals-casual-everyday-sandals-stylish-comfortable-durable-for-daily-occasion-wear-product-images-rvy1o3iatj-0-202309191612.jpg',
},
{
  name: 'Paragon slippers',
  brand: 'Reebok',
  price: '₹2,799',
  discount: '12%',
  category: 'FOOTWEAR',
  image: 'https://serviceapi.spicezgold.com/download/1742445615392_paragon-women-s-trendy-wedge-heel-sandals-with-cushioned-sole-and-sturdy-construction-for-everyday-use-product-images-rvbzu7qnum-0-202408051111.jpg',
},
{
  name: 'Aquitic trendy belly',
  brand: 'Campus',
  price: '₹1,599',
  discount: '25%',
  category: 'FOOTWEAR',
  image: 'https://serviceapi.spicezgold.com/download/1742444323229_denill-brown-bellies-for-women-product-images-rvrehaibat-0-202211050253.jpg',
},


    // ----------------- GROCERIES -----------------
    {
        name: 'Basmati Rice 5kg',
        brand: 'India Gate',
        price: '₹599',
        discount: '8%',
        category: 'GROCERIES',
        image: 'https://serviceapi.spicezgold.com/download/1742463224827_fortune-sunlite-refined-sunflower-oil-1-l-product-images-o490000052-p490000052-0-202203150155.webp',
    },
     {
        name: 'Basmati Rice 5kg',
        brand: 'India Gate',
        price: '₹599',
        discount: '8%',
        category: 'GROCERIES',
        image: 'https://serviceapi.spicezgold.com/download/1742453050999_zandu-chyavanprashad-with-no-added-sugar-900-gm-prod-o1096116-p608315853-1-202403020815.jpg',
    },
     {
        name: 'Basmati Rice 5kg',
        brand: 'India Gate',
        price: '₹599',
        discount: '8%',
        category: 'GROCERIES',
        image: 'https://serviceapi.spicezgold.com/download/1742452458052_gemini-refined-sunflower-oil-1-l-product-images-o490012719-p490012719-0-202308301722.webp',
    },
     {
        name: 'Basmati Rice 5kg',
        brand: 'India Gate',
        price: '₹599',
        discount: '8%',
        category: 'GROCERIES',
        image: 'https://serviceapi.spicezgold.com/download/1742452344944_file_1734788009997_lay-s-american-style-cream-onion-potato-chips-82-g-product-images-o491696354-p590121272-0-202410031824.webp',
    },
     {
        name: 'Basmati Rice 5kg',
        brand: 'India Gate',
        price: '₹599',
        discount: '8%',
        category: 'GROCERIES',
        image: 'https://serviceapi.spicezgold.com/download/1742452220122_saffola-gold-pro-healthy-lifestyle-ricebran-based-blended-oil-1-l-product-images-o490000057-p490000057-0-202403191806.webp',
    },
     {
        name: 'Basmati Rice 5kg',
        brand: 'India Gate',
        price: '₹599',
        discount: '8%',
        category: 'GROCERIES',
        image: 'https://serviceapi.spicezgold.com/download/1742452160120_wipro-safewash-matic-front-load-liquid-detergent-2-l-product-images-o491631729-p491631729-0-202210071628(1).webp',
    },
    // ----------------- BEAUTY -----------------
     {
        name: 'Hair brown',
        brand: 'Hair color',
        price: '₹599',
        discount: '10%',
        category: 'BEAUTY',
        image: 'https://serviceapi.spicezgold.com/download/1742452598430_nisha-creme-hair-color-3-5-chocolate-brown-60-gm-prod-o992688-p608316872-1-202403020848.jpg',
    },
     {
        name: 'GULABJAL',
        brand: 'Rose oil',
        price: '₹599',
        discount: '10%',
        category: 'BEAUTY',
        image: 'https://serviceapi.spicezgold.com/download/1742452693161_wow-skin-science-rose-water-for-face-made-with-pure-kannauj-rose-extracts-use-it-as-toner-skin-hyderator-makeup-primer-100-ml-product-images-orvsfyevzsf-p600863991-0-202304241416.webp',
    },
     {
        name: 'Navratan',
        brand: 'Oil',
        price: '₹599',
        discount: '15%',
        category: 'BEAUTY',
        image: 'https://serviceapi.spicezgold.com/download/1742452812476_navratna-ayurvedic-cool-oil-200-ml-prod-o412393-p608316522-0-202403020842.webp',
    },
     {
        name: 'vaceline',
        brand: 'vacaline',
        price: '₹599',
        discount: '8%',
        category: 'BEAUTY',
        image: 'https://serviceapi.spicezgold.com/download/1742452993178_vaseline-original-care-lip-therapy-17-g-product-images-o492367867-p590900289-0-202310140619.webp',
    },
    // ----------------- WELLNESS -----------------
     {
        name: 'vitamin',
        brand: 'Tablet',
        price: '₹440',
        discount: '18%',
        category: 'WELLNESS',
        image: 'https://serviceapi.spicezgold.com/download/1742463580362_cipzer-karela-capsule-60-s-prod-o1096493-p608316768-2-202403020846.jpg',
    },
     {
        name: 'Energy tab',
        brand: 'Tab',
        price: '₹600',
        discount: '10%',
        category: 'WELLNESS',
        image: 'https://serviceapi.spicezgold.com/download/1742463343586_file_1734530601190_inlife-super-reds-powder-200-g-prod-o1131152-p607840402-0-202402092238.jpg',
    },
     {
        name: 'Vitamin capsule',
        brand: 'Vitawin',
        price: '₹599',
        discount: '8%',
        category: 'WELLNESS',
        image: 'https://serviceapi.spicezgold.com/download/1742452875229_file_1734530615012_inlife-super-greens-powder-200-g-prod-o1131151-p607840398-0-202407201633.webp',
    },
    // ----------------- JEWELLARY -----------------
    {
        name: 'Necklace',
        brand: 'stone',
        price: '₹135',
        discount: '8%',
        category: 'JEWELLARY',
        image: 'https://serviceapi.spicezgold.com/download/1751861347253_shikha-store-gold-plated-alloy-earring-and-necklace-set-yellow-product-images-rvabwqrupy-0-202309131552.jpg',
    }
];

export default function PopularProductSection() {
    const [hoveredIndex, setHoveredIndex] = useState(null);
    const [activeTab, setActiveTab] = useState('FASHION');

    const categories = ['FASHION', 'ELECTRONICS', 'BAGS', 'FOOTWEAR', 'GROCERIES', 'BEAUTY', 'WELLNESS', 'JEWELLARY'];
    const filteredProducts = allProducts.filter(p => p.category === activeTab);

    return (
        <div className="container py-4">
            <h5 className="fw-bold">Popular Products</h5>
            <p className="text-muted">Do not miss the current offers until the end of March.</p>

            {/* Tabs */}
            <ul className="nav nav-tabs mb-3">
                {categories.map((cat, idx) => (
                    <li className="nav-item" key={idx}>
                        <button
                            className={`nav-link ${activeTab === cat ? 'active' : ''}`}
                            onClick={() => setActiveTab(cat)}
                        >
                            {cat}
                        </button>
                    </li>
                ))}
            </ul>

            {/* Horizontal Scrollable Product Cards */}
            <div
                className="d-flex gap-3 overflow-auto pb-2"
                style={{
                    scrollSnapType: 'x mandatory',
                    WebkitOverflowScrolling: 'touch',
                }}
            >
                {filteredProducts.map((product, index) => (
                    <div
                        className="card border-0 shadow-sm position-relative"
                        style={{
                            minWidth: '160px',
                            maxWidth: '160px',
                            scrollSnapAlign: 'start',
                            borderRadius: '10px',
                            transition: 'transform 0.3s ease',
                            cursor: 'pointer',
                        }}
                        key={index}
                        onMouseEnter={() => setHoveredIndex(index)}
                        onMouseLeave={() => setHoveredIndex(null)}
                    >
                        {/* Product Image */}
                        <div className="position-relative">
                            <img
                                src={product.image}
                                className="card-img-top"
                                alt={product.name}
                                style={{
                                    borderTopLeftRadius: '10px',
                                    borderTopRightRadius: '10px',
                                    height: '200px',
                                    objectFit: 'cover',
                                }}
                            />
                            <span className="badge bg-danger position-absolute top-0 start-0 m-2">
                                {product.discount}
                            </span>

                            {/* Hover Icons */}
                            {hoveredIndex === index && (
                                <div
                                    className="position-absolute top-0 end-0 m-2 d-flex flex-column gap-2"
                                    style={{ zIndex: 10 }}
                                >
                                    <button
                                        className="btn btn-light p-2 shadow-sm border rounded-circle"
                                        title="Add to Wishlist"
                                    >
                                        <FaHeart className="text-danger" />
                                    </button>
                                    <button
                                        className="btn btn-light p-2 shadow-sm border rounded-circle"
                                        title="Add to Cart"
                                    >
                                        <FaShoppingCart className="text-dark" />
                                    </button>
                                </div>
                            )}
                        </div>

                        {/* Details */}
                        <div className="card-body p-2">
                            <h6 className="card-title mb-1" style={{ fontSize: '0.9rem' }}>
                                {product.brand}
                            </h6>
                            <p className="card-text text-muted" style={{ fontSize: '0.75rem' }}>
                                {product.name}
                            </p>
                            <div className="text-warning" style={{ fontSize: '0.75rem' }}>
                                ★★★★★
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
