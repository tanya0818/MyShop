import React from 'react';

export default function CategoryIcons() {
  const categories = [
    {
      name: 'Fashion',
      icon: 'https://serviceapi.spicezgold.com/download/1752711374918_1000013786.png',
    },
    {
      name: 'Electronics',
      icon: 'https://serviceapi.spicezgold.com/download/1741660988059_ele.png',
    },
    {
      name: 'Bags',
      icon: 'https://serviceapi.spicezgold.com/download/1741661045887_bag.png',
    },
    {
      name: 'Footwear',
      icon: 'https://serviceapi.spicezgold.com/download/1741661061379_foot.png',
    },
    {
      name: 'Groceries',
      icon: 'https://serviceapi.spicezgold.com/download/1741661077633_gro.png',
    },
    {
      name: 'Beauty',
      icon: 'https://serviceapi.spicezgold.com/download/1741661092792_beauty.png',
    },
    {
      name: 'Wellness',
      icon: 'https://serviceapi.spicezgold.com/download/1741661105893_well.png',
    },
    {
      name: 'Jewellery',
      icon: 'https://serviceapi.spicezgold.com/download/1749273446706_jw.png',
    },
  ];

  return (
    <div className="container py-2">
      <div className="row g-3">
        {categories.map((cat, index) => (
          <div key={index} className="col-6 col-md-3 col-2 text-center">
            <div className="border rounded p-3 h-100 hover-shadow transition">
              <img src={cat.icon} alt={cat.name} style={{ width: '50px', height: '50px' }} />
              <div className="mt-2 fw-medium">{cat.name}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
