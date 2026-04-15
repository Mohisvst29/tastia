
export const staticCategories = [
    { _id: 'static-cat-1', name: 'السلطات', nameEn: 'Salads', color: '#B94A24', order: 1, status: 'active' },
    { _id: 'static-cat-2', name: 'الشوربات', nameEn: 'Soups', color: '#B94A24', order: 2, status: 'active' },
    { _id: 'static-cat-3', name: 'المقبلات', nameEn: 'Appetizers', color: '#B94A24', order: 3, status: 'active' },
    { _id: 'static-cat-4', name: 'أطباق رئيسية دجاج', nameEn: 'Chicken Main Dishes', color: '#B94A24', order: 4, status: 'active' },
    { _id: 'static-cat-5', name: 'الباستا', nameEn: 'Pasta', color: '#B94A24', order: 5, status: 'active' },
    { _id: 'static-cat-6', name: 'أطباق رئيسية لحم', nameEn: 'Meat Main Dishes', color: '#B94A24', order: 6, status: 'active' },
    { _id: 'static-cat-7', name: 'أطباق رئيسية أسماك', nameEn: 'Fish Main Dishes', color: '#B94A24', order: 7, status: 'active' },
    { _id: 'static-cat-8', name: 'الحلى', nameEn: 'Desserts', color: '#B94A24', order: 8, status: 'active' },
    { _id: 'static-cat-9', name: 'مشروبات غازية', nameEn: 'Soft Drinks', color: '#B94A24', order: 9, status: 'active' },
    { _id: 'static-cat-10', name: 'مياة', nameEn: 'Water', color: '#B94A24', order: 10, status: 'active' },
];

export const staticItems = [
    // السلطات (Salads)
    {
        _id: 'i1', name: 'سلطة سيزر', nameEn: 'Caesar Salad', price: 25, calories: 320, preparationTime: 10, status: 'active', categoryId: 'static-cat-1', order: 1,
        description: 'سلطة طازجة مع صوص سيزر الكلاسيكي وجبن البارميزان'
    },
    {
        _id: 'i2', name: 'سلطة يونانية', nameEn: 'Greek Salad', price: 28, calories: 280, preparationTime: 12, status: 'active', categoryId: 'static-cat-1', order: 2,
        description: 'سلطة يونانية تقليدية مع الجبن الفيتا والزيتون'
    },
    {
        _id: 'i3', name: 'سلطة خضار مشكلة', nameEn: 'Mixed Vegetable Salad', price: 22, calories: 150, preparationTime: 8, status: 'active', categoryId: 'static-cat-1', order: 3,
        description: 'خليط من الخضار الطازجة مع صوص خاص'
    },

    // الشوربات (Soups)
    {
        _id: 'i4', name: 'شوربة العدس', nameEn: 'Lentil Soup', price: 18, calories: 180, preparationTime: 15, status: 'active', categoryId: 'static-cat-2', order: 1,
        description: 'شوربة العدس التقليدية الساخنة'
    },
    {
        _id: 'i5', name: 'شوربة الدجاج', nameEn: 'Chicken Soup', price: 20, calories: 200, preparationTime: 20, status: 'active', categoryId: 'static-cat-2', order: 2,
        description: 'شوربة دجاج دافئة ومغذية'
    },

    // المقبلات (Appetizers)
    {
        _id: 'i6', name: 'حمص', nameEn: 'Hummus', price: 15, calories: 250, preparationTime: 5, status: 'active', categoryId: 'static-cat-3', order: 1,
        description: 'حمص كريمي مع زيت الزيتون'
    },
    {
        _id: 'i7', name: 'فلافل', nameEn: 'Falafel', price: 18, calories: 300, preparationTime: 10, status: 'active', categoryId: 'static-cat-3', order: 2,
        description: 'فلافل مقرمش مع طحينة'
    },
    {
        _id: 'i8', name: 'متبل', nameEn: 'Mutabal', price: 16, calories: 180, preparationTime: 8, status: 'active', categoryId: 'static-cat-3', order: 3,
        description: 'متبل الباذنجان المشوي'
    },

    // أطباق رئيسية دجاج (Chicken)
    {
        _id: 'i9', name: 'دجاج مشوي', nameEn: 'Grilled Chicken', price: 45, calories: 450, preparationTime: 25, status: 'active', categoryId: 'static-cat-4', order: 1,
        description: 'دجاج مشوي طازج مع أرز وخضار'
    },
    {
        _id: 'i10', name: 'شاورما دجاج', nameEn: 'Chicken Shawarma', price: 35, calories: 380, preparationTime: 15, status: 'active', categoryId: 'static-cat-4', order: 2,
        description: 'شاورما دجاج مع خبز وثومية'
    },

    // الباستا (Pasta)
    {
        _id: 'i11', name: 'باستا كاربونارا', nameEn: 'Carbonara Pasta', price: 42, calories: 520, preparationTime: 20, status: 'active', categoryId: 'static-cat-5', order: 1,
        description: 'باستا كاربونارا إيطالية مع لحم مقدد'
    },
    {
        _id: 'i12', name: 'باستا بولونيز', nameEn: 'Bolognese Pasta', price: 40, calories: 480, preparationTime: 18, status: 'active', categoryId: 'static-cat-5', order: 2,
        description: 'باستا مع صلصة البولونيز'
    },

    // أطباق رئيسية لحم (Meat)
    {
        _id: 'i13', name: 'لحم مشوي', nameEn: 'Grilled Beef', price: 65, calories: 550, preparationTime: 30, status: 'active', categoryId: 'static-cat-6', order: 1,
        description: 'لحم مشوي طازج مع بطاطس وخضار'
    },
    {
        _id: 'i14', name: 'كبة', nameEn: 'Kibbeh', price: 38, calories: 420, preparationTime: 25, status: 'active', categoryId: 'static-cat-6', order: 2,
        description: 'كبة لبنانية تقليدية'
    },
    {
        _id: 'i15', name: 'كباب', nameEn: 'Kebab', price: 48, calories: 500, preparationTime: 20, status: 'active', categoryId: 'static-cat-6', order: 3,
        description: 'كباب مشوي مع أرز وطماطم'
    },

    // أطباق رئيسية أسماك (Fish)
    {
        _id: 'i16', name: 'سمك مشوي', nameEn: 'Grilled Fish', price: 55, calories: 380, preparationTime: 25, status: 'active', categoryId: 'static-cat-7', order: 1,
        description: 'سمك طازج مشوي مع أرز وخضار'
    },
    {
        _id: 'i17', name: 'سمك مقلي', nameEn: 'Fried Fish', price: 50, calories: 450, preparationTime: 20, status: 'active', categoryId: 'static-cat-7', order: 2,
        description: 'سمك مقلي مقرمش مع بطاطس'
    },

    // الحلى (Desserts)
    {
        _id: 'i18', name: 'بقلاوة', nameEn: 'Baklava', price: 25, calories: 350, preparationTime: 5, status: 'active', categoryId: 'static-cat-8', order: 1,
        description: 'بقلاوة عسل مع فستق'
    },
    {
        _id: 'i19', name: 'كنافة', nameEn: 'Kunafa', price: 28, calories: 420, preparationTime: 8, status: 'active', categoryId: 'static-cat-8', order: 2,
        description: 'كنافة نابلسية مع قشطة'
    },
    {
        _id: 'i20', name: 'آيس كريم', nameEn: 'Ice Cream', price: 20, calories: 280, preparationTime: 3, status: 'active', categoryId: 'static-cat-8', order: 3,
        description: 'آيس كريم بثلاث نكهات'
    },

    // مشروبات غازية (Drinks)
    {
        _id: 'i21', name: 'كولا', nameEn: 'Cola', price: 8, calories: 140, preparationTime: 1, status: 'active', categoryId: 'static-cat-9', order: 1,
        description: 'مشروب غازي كولا'
    },
    {
        _id: 'i22', name: 'سبرايت', nameEn: 'Sprite', price: 8, calories: 130, preparationTime: 1, status: 'active', categoryId: 'static-cat-9', order: 2,
        description: 'مشروب غازي سبرايت'
    },
    {
        _id: 'i23', name: 'عصير برتقال', nameEn: 'Orange Juice', price: 12, calories: 110, preparationTime: 3, status: 'active', categoryId: 'static-cat-9', order: 3,
        description: 'عصير برتقال طبيعي'
    },

    // مياة (Water)
    {
        _id: 'i24', name: 'مياه معدنية', nameEn: 'Mineral Water', price: 5, calories: 0, preparationTime: 1, status: 'active', categoryId: 'static-cat-10', order: 1,
        description: 'مياه معدنية طبيعية'
    },
    {
        _id: 'i25', name: 'مياه غازية', nameEn: 'Sparkling Water', price: 6, calories: 0, preparationTime: 1, status: 'active', categoryId: 'static-cat-10', order: 2,
        description: 'مياه معدنية غازية'
    },
];
